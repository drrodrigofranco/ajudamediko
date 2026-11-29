// /api/generate/route.ts
import { GoogleGenAI } from "@google/genai";
import { NextResponse } from "next/server";
import { checkApiKey } from "../_lib/auth";
import { clientIp, rateLimit, rateLimitHeaders } from "../_lib/rateLimit";

// Limites da rota (ajuste conforme necessário).
const RATE_LIMIT_MAX = 15; // requisições
const RATE_LIMIT_WINDOW_MS = 60_000; // por minuto, por IP
const MAX_PROMPT_CHARS = 3_000;
const MAX_BODY_BYTES = 16 * 1024;

interface Source {
  uri: string;
  title: string;
}

interface ChatMessage {
  role: "user" | "model";
  text: string;
  sources?: Source[];
}

const SYSTEM_INSTRUCTION =
  "You are AJUDAMEDIKO, a specialist AI assistant for medical professionals. " +
  "Your answers must be in Brazilian Portuguese. Provide clear, concise, and " +
  "evidence-based information, structured using markdown for readability " +
  "(headings, lists, bold text). When discussing diseases, include suggestions " +
  "for clinical conduct in both hospital and outpatient settings. Always cite " +
  "your sources from the provided search results.";

function jsonError(
  status: number,
  error: string,
  headers: Record<string, string>,
): Response {
  return NextResponse.json({ error }, { status, headers });
}

export async function POST(request: Request): Promise<Response> {
  const ip = clientIp(request);
  const limit = rateLimit(
    `generate:${ip}`,
    RATE_LIMIT_MAX,
    RATE_LIMIT_WINDOW_MS,
  );
  const headers = rateLimitHeaders(limit);

  // 1) Rate limiting por IP.
  if (!limit.allowed) {
    return jsonError(
      429,
      "Muitas requisições. Aguarde um instante e tente novamente.",
      headers,
    );
  }

  // 2) Autenticação: somente quem conhece CHAT_API_KEY consegue chamar.
  const authError = checkApiKey(request);
  if (authError) {
    return jsonError(authError.status, authError.error, headers);
  }

  // 3) A chave do Gemini nunca sai do servidor.
  if (!process.env.API_KEY) {
    return jsonError(
      500,
      "Chave de API do Gemini não configurada no servidor.",
      headers,
    );
  }

  // 4) Validação do corpo da requisição.
  const contentLength = request.headers.get("content-length");
  if (contentLength && Number(contentLength) > MAX_BODY_BYTES) {
    return jsonError(413, "Corpo da requisição muito grande.", headers);
  }

  let rawBody: string;
  try {
    rawBody = await request.text();
  } catch {
    return jsonError(
      400,
      "Não foi possível ler o corpo da requisição.",
      headers,
    );
  }

  if (rawBody.length > MAX_BODY_BYTES) {
    return jsonError(413, "Corpo da requisição muito grande.", headers);
  }

  let body: unknown;
  try {
    body = JSON.parse(rawBody);
  } catch {
    return jsonError(
      400,
      "Corpo da requisição inválido (JSON esperado).",
      headers,
    );
  }

  const prompt =
    body && typeof body === "object" && "prompt" in body
      ? (body as { prompt?: unknown }).prompt
      : undefined;

  if (typeof prompt !== "string" || prompt.trim().length === 0) {
    return jsonError(400, "O prompt é obrigatório.", headers);
  }

  if (prompt.length > MAX_PROMPT_CHARS) {
    return jsonError(
      413,
      `O prompt excede ${MAX_PROMPT_CHARS} caracteres.`,
      headers,
    );
  }

  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const model = "gemini-2.5-flash";

    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }],
        systemInstruction: SYSTEM_INSTRUCTION,
      },
    });

    const text = response.text ?? "";
    const sources: Source[] = [];
    const groundingChunks =
      response.candidates?.[0]?.groundingMetadata?.groundingChunks ?? [];

    for (const chunk of groundingChunks) {
      const uri = chunk.web?.uri;
      const title = chunk.web?.title;
      if (uri && title) {
        const already = sources.some((s) => s.uri === uri);
        if (!already) sources.push({ uri, title });
      }
    }

    const chatResponse: ChatMessage = { role: "model", text, sources };
    return NextResponse.json(chatResponse, { headers });
  } catch (error: any) {
    // Logue o erro completo no servidor, mas nunca devolva stack traces
    // nem detalhes internos ao cliente.
    console.error("Error in API route /api/generate:", error);

    const message = String(error?.message ?? "").toLowerCase();
    let detailed =
      "Desculpe, ocorreu um erro no servidor ao processar sua solicitação.";

    if (
      message.includes("api key not valid") ||
      message.includes("api_key_invalid") ||
      message.includes("permission denied")
    ) {
      detailed =
        "A chave de API configurada no servidor não é válida, expirou ou não " +
        "tem as permissões necessárias.";
    } else if (message.includes("429") || message.includes("quota")) {
      detailed = "A cota da API foi excedida. Tente novamente mais tarde.";
    } else if (message.includes("candidate was blocked due to safety")) {
      detailed =
        "A resposta foi bloqueada por motivos de segurança. " +
        "Ajuste sua pergunta e tente novamente.";
    }

    return NextResponse.json({ error: detailed }, { status: 500, headers });
  }
}
