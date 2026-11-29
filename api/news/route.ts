// /api/news/route.ts
import { NextResponse } from "next/server";
import { clientIp, rateLimit, rateLimitHeaders } from "../_lib/rateLimit";

const RATE_LIMIT_MAX = 60; // requisições
const RATE_LIMIT_WINDOW_MS = 60_000; // por minuto, por IP

interface NewsItem {
  title: string;
  summary: string;
  url: string;
}

/**
 * Curadoria manual: lista fixa de notícias exibidas no widget do site.
 * Não usa chamada à IA (nem chave de API), portanto não expõe nenhum segredo.
 */
const CURATED_NEWS: NewsItem[] = [
  {
    title: "Por que contratar um Perito Médico?",
    summary:
      "Descubra o papel fundamental do assistente técnico em processos judiciais e como a expertise médica contribui para decisões assertivas e justas.",
    url: "https://www.jpaservicosmedicos.com.br/porque-contratar-um-perito",
  },
  {
    title: "Ecocardiograma Fetal: Quando e por que fazer?",
    summary:
      "Entenda a importância deste exame fundamental na avaliação da saúde do bebê ainda durante a gestação e quando ele é indicado.",
    url: "https://hospitalsanmichele.com.br/2025/02/21/ecocardiograma-fetal-quando-e-por-que-fazer-a-importancia-do-exame-na-avaliacao-da-saude-do-bebe/",
  },
  {
    title: "Tudo sobre Espirometria",
    summary:
      "Resumo completo sobre definição, indicações, técnica e análise dos resultados deste exame de função pulmonar.",
    url: "https://sanarmed.com/resumo-de-espirometria-definicao-indicacoes-tecnica-e-analise-do-resultados/",
  },
  {
    title: "Entenda a Translucência Nucal",
    summary:
      "Saiba a importância da medição da nuca do feto no primeiro trimestre para o rastreamento de condições genéticas.",
    url: "https://eigierdiagnosticos.com.br/blog/o-que-e-translucencia-nucal/",
  },
  {
    title: "Tudo sobre o Ultrassom de Abdome Total",
    summary:
      "Saiba como é feito e para que serve o ultrassom de abdome total, um dos exames mais solicitados para avaliação de órgãos internos.",
    url: "https://nav.dasa.com.br/blog/ultrassom-de-abdome-total",
  },
  {
    title: "Como o ultrassom de abdome ajuda no diagnóstico",
    summary:
      "A prevenção é o melhor remédio. Descubra como a ultrassonografia abdominal auxilia no diagnóstico precoce de diversas condições.",
    url: "https://clinicalucidioportella.com.br/voce-sabia-que-o-ultrassom-abdominal-pode-salvar-vidas/",
  },
];

export async function GET(request: Request): Promise<Response> {
  const limit = rateLimit(
    `news:${clientIp(request)}`,
    RATE_LIMIT_MAX,
    RATE_LIMIT_WINDOW_MS,
  );
  const headers = {
    ...rateLimitHeaders(limit),
    "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
  };

  if (!limit.allowed) {
    return NextResponse.json(
      { error: "Muitas requisições. Aguarde um instante e tente novamente." },
      { status: 429, headers },
    );
  }

  return NextResponse.json(CURATED_NEWS, { headers });
}
