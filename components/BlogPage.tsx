import { TECHNICAL_DIRECTOR_LINE } from '../doctorsData';
import React from 'react';
import LogoMark from './LogoMark';
import * as Icons from 'lucide-react';
import { useSEO } from '../hooks/useSEO';
import { useJsonLd } from '../hooks/useJsonLd';
import { curatedNews } from '../curatedNewsData';
import { articlesData } from '../articlesData';
import MorfologicoGuide from './MorfologicoGuide';

interface BlogPageProps {
  navigateTo: (path: string, e: React.MouseEvent) => void;
}

const BlogPage: React.FC<BlogPageProps> = ({ navigateTo }) => {
  useSEO({
    title: 'Blog de Saúde | Clínica Franco - Nova Andradina - MS',
    description: 'Artigos dos médicos e notícias de saúde de fontes confiáveis (Fiocruz, Ministério da Saúde, OMS), com curadoria da Clínica Franco em Nova Andradina - MS.',
    path: '/blog',
  });

  useJsonLd('blog-breadcrumb-jsonld', {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://ajudamediko.com.br/' },
      { '@type': 'ListItem', position: 2, name: 'Blog de Saúde', item: 'https://ajudamediko.com.br/blog' },
    ],
  });

  const whatsappUrl = "https://wa.me/5567998446674?text=Ol%C3%A1%21+Vim+do+blog+de+sa%C3%BAde+e+gostaria+de+agendar+uma+consulta.";

  // Artigos originais (articlesData.ts) e curadoria de noticias (curatedNewsData.ts)
  // sao dois arrays separados, mas viram um unico feed aqui - do contrario, ordenar
  // cada array por dentro nao adianta: as duas secoes ficavam sempre na mesma ordem
  // fixa (artigos primeiro, curadoria depois), entao uma materia de curadoria mais
  // recente aparecia visualmente abaixo de um artigo mais antigo.
  const feed = [
    ...articlesData.map((article) => ({
      id: article.id,
      title: article.title,
      publishedOn: article.publishedOn,
      byline: article.authorName,
      excerpt: article.body[0],
      linkLabel: 'Ler artigo completo',
    })),
    ...curatedNews.map((news) => ({
      id: news.id,
      title: news.title,
      publishedOn: news.publishedOn,
      byline: news.sourceName,
      excerpt: news.summary.split('\n\n')[0],
      linkLabel: 'Ler matéria completa',
    })),
  ].sort((a, b) => b.publishedOn.localeCompare(a.publishedOn));

  return (
    <div className="flex flex-col min-h-screen bg-gray-50 font-sans text-gray-800 antialiased">
      {/* Header Nav */}
      <header className="bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <a href="/" onClick={(e) => navigateTo('/', e)} className="flex items-center gap-2 group">
            <LogoMark className="h-9 w-auto text-ink transition-colors group-hover:text-brand" />
            <span className="font-serif font-semibold text-xl text-ink tracking-tight">Clínica Franco</span>
          </a>
          <nav className="hidden md:flex items-center gap-8 text-base font-semibold tracking-wide text-ink/80">
            <a href="/" onClick={(e) => navigateTo('/', e)} className="hover:text-brand transition-colors">HOME</a>
            <a href="/servicos" onClick={(e) => navigateTo('/servicos', e)} className="hover:text-brand transition-colors">SERVIÇOS</a>
            <a href="/equipe" onClick={(e) => navigateTo('/equipe', e)} className="hover:text-brand transition-colors">SOBRE NÓS</a>
          </nav>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-brand hover:bg-brand-hover text-white text-xs font-bold px-6 py-3 rounded-full transition-all"
          >
            AGENDAR AGORA
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-ink text-white py-20 lg:py-28 relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <a
            href="/"
            onClick={(e) => navigateTo('/', e)}
            className="inline-flex items-center text-teal-300 text-xs font-bold tracking-wide mb-6 hover:text-teal-400 transition-colors"
          >
            <Icons.ArrowLeft className="w-4 h-4 mr-2" />
            Voltar para a Home
          </a>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-semibold leading-tight mb-6">
            Blog de Saúde
          </h1>
          <p className="text-lg text-teal-50/80 mb-4 leading-relaxed max-w-2xl mx-auto">
            Resumos curados de notícias e materiais de fontes confiáveis de saúde — Fiocruz, Ministério da Saúde, OMS e veículos científicos — atualizados periodicamente pela equipe da Clínica Franco.
          </p>
          <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-ink-3 text-brand-pale text-xs font-bold tracking-wide">
            <Icons.BookOpen className="w-4 h-4 text-teal-300" />
            Curadoria de Saúde
          </div>
        </div>
      </section>

      {/* Destaque: os 3 morfologicos (pedido do Rodrigo, 03/12/2026) */}
      <section className="pt-16 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <MorfologicoGuide navigateTo={navigateTo} />
      </section>

      {/* Feed unico: artigos originais + curadoria de noticias, do mais recente pro mais antigo */}
      <section className="py-16 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 flex-grow w-full">
        <div className="flex items-center gap-3 mb-8">
          <Icons.BookOpen className="w-5 h-5 text-brand" />
          <h2 className="text-[26px] lg:text-[32px] font-serif font-bold text-ink">Últimas Publicações</h2>
        </div>
        {feed.length === 0 ? (
          <p className="text-center text-gray-500">Nenhuma matéria publicada ainda. Volte em breve.</p>
        ) : (
          <div className="space-y-4">
            {feed.map((entry) => (
              <a
                key={entry.id}
                href={`/blog/${entry.id}`}
                onClick={(e) => navigateTo(`/blog/${entry.id}`, e)}
                className="block bg-white p-8 rounded-lg border border-gray-200 hover:border-brand/20 transition-all group"
              >
                <div className="flex flex-wrap items-center gap-3 text-sm lg:text-base text-gray-500 mb-3">
                  <Icons.Calendar className="w-3.5 h-3.5" />
                  <time dateTime={entry.publishedOn}>
                    {new Date(entry.publishedOn + 'T00:00:00').toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric' })}
                  </time>
                  <span>·</span>
                  <span className="font-semibold text-brand">{entry.byline}</span>
                </div>
                <h3 className="text-2xl lg:text-[28px] leading-[1.2] font-serif font-semibold text-ink mb-2 group-hover:text-brand transition-colors">{entry.title}</h3>
                <p className="text-gray-700 text-lg leading-[1.625] line-clamp-3 mb-4">{entry.excerpt}</p>
                <span className="inline-flex items-center gap-1.5 text-base font-bold text-brand">
                  {entry.linkLabel}
                  <Icons.ChevronRight className="w-3.5 h-3.5" />
                </span>
              </a>
            ))}
          </div>
        )}
      </section>

      {/* Footer */}
      <footer className="bg-ink text-white pt-16 pb-12 border-t border-teal-500/10 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-teal-500/10 pt-8 text-center text-[10px] text-teal-50/40">
          <p>&copy; {new Date().getFullYear()} Clínica Franco. Todos os direitos reservados. Este conteúdo é educativo e não substitui consulta médica.</p>
          <p className="mt-1">{TECHNICAL_DIRECTOR_LINE}</p>
        </div>
      </footer>
    </div>
  );
};

export default BlogPage;
