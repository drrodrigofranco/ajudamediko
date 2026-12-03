/**
 * Autenticação das rotas /api/*.
 *
 * A chave do Gemini (API_KEY) fica SOMENTE no servidor. Os clientes que podem
 * chamar a rota se identificam com uma chave separada (CHAT_API_KEY), enviada
 * no cabeçalho `X-API-Key` ou como `Authorization: Bearer <chave>`.
 *
 * A rota falha fechada: se CHAT_API_KEY não estiver definida no ambiente, a
 * requisição recebe 500 em vez de ficar aberta para qualquer um.
 */

export interface ApiKeyError {
  status: number;
  error: string;
}

export function checkApiKey(request: Request): ApiKeyError | null {
  const expected = process.env.CHAT_API_KEY?.trim();

  if (!expected) {
    return {
      status: 500,
      error:
        "Servidor não configurado: defina CHAT_API_KEY nas variáveis de ambiente.",
    };
  }

  const headerKey = request.headers.get("x-api-key")?.trim();
  const bearer = request.headers
    .get("authorization")
    ?.replace(/^Bearer\s+/i, "")
    .trim();
  const provided = headerKey || bearer;

  if (!provided || provided !== expected) {
    return {
      status: 401,
      error:
        "Não autorizado. Envie o cabeçalho X-API-Key com uma chave válida.",
    };
  }

  return null;
}
