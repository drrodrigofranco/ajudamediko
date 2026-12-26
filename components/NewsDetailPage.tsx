import { TECHNICAL_DIRECTOR_LINE } from '../doctorsData';
import React from 'react';
import LogoMark from './LogoMark';
import ArticleIndex, { headingId } from './ArticleIndex';
import * as Icons from 'lucide-react';
import { curatedNews, CuratedNewsItem } from '../curatedNewsData';
import { examsData } from '../examsData';
import { useSEO } from '../hooks/useSEO';
import { useJsonLd } from '../hooks/useJsonLd';
import { truncateAtWord } from '../textUtils';

interface NewsDetailPageProps {
  newsId: string;
  navigateTo: (path: string, e: React.MouseEvent) => void;
}

// Uma unica imagem ilustrativa (foto + legenda com credito, quando a licenca exige).
const NewsImage: React.FC<{ image: NonNullable<CuratedNewsItem['images']>[number] }> = ({ image }) => (
  <figure className="mb-8">
    <img
      src={image.src}
      alt={image.alt}
      className="w-full h-auto rounded-lg border border-gray-200"
      loading="lazy"
    />
    {image.credit && (
      <figcaption className="text-sm text-gray-500 mt-2 text-center">
        Imagem ilustrativa. Crédito:{' '}
        {image.creditUrl ? (
          <a href={image.creditUrl} target="_blank" rel="noopener noreferrer" className="underline hover:text-gray-500">
            {image.credit}
          </a>
        ) : image.credit}
      </figcaption>
    )}
  </figure>
);

const NewsDetailPage: React.FC<NewsDetailPageProps> = ({ newsId, navigateTo }) => {
  const news = curatedNews.find(n => n.id === newsId);
  const relatedExam = news?.relatedExamId ? examsData.find(e => e.id === news.relatedExamId) : undefined;
  const paragraphs = news ? news.summary.split('\n\n') : [];
  const heroImages = news?.images?.filter(img => img.afterParagraph === undefined) ?? [];
  const inlineImages = new Map((news?.images ?? []).filter(img => img.afterParagraph !== undefined).map(img => [img.afterParagraph!, img]));

  // Indice lateral (so no computador), quando a materia tem subtitulos.
  const indexItems = React.useMemo(
    () => (news?.summary.split('\n\n') ?? [])
      .map((_, i) => news?.sectionHeadings?.[i])
      .filter((h): h is string => Boolean(h))
      .map(h => ({ id: headingId(h), label: h })),
    [news],
  );
  const hasIndex = indexItems.length > 1;

  useSEO({
    title: news
      ? news.seoTitle || `${news.title} | Clínica Franco`
      : 'Matéria não encontrada | Clínica Franco',
    description: news
      ? truncateAtWord(paragraphs[0])
      : 'Matéria não encontrada. Veja outras notícias e artigos de saúde da Clínica Franco.',
    path: `/blog/${newsId}`,
    image: news?.images?.[0] ? `https://ajudamediko.com.br${news.images[0].src}` : undefined,
  });

  useJsonLd('news-jsonld', news ? {
    '@context': 'https://schema.org',
    '@type': 'MedicalWebPage',
    headline: news.title,
    author: {
      '@type': 'Person',
      name: 'Dr. Rodrigo Franco',
      identifier: 'CRM-MS 10087',
    },
    datePublished: news.publishedOn,
    publisher: {
      '@type': 'MedicalClinic',
      name: 'Clínica Franco',
    },
    url: `https://ajudamediko.com.br/blog/${newsId}`,
    ...(news.images?.[0] ? { image: `https://ajudamediko.com.br${news.images[0].src}` } : {}),
  } : null);

  useJsonLd('news-breadcrumb-jsonld', news ? {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://ajudamediko.com.br/' },
      { '@type': 'ListItem', position: 2, name: 'Blog de Saúde', item: 'https://ajudamediko.com.br/blog' },
      { '@type': 'ListItem', position: 3, name: news.title, item: `https://ajudamediko.com.br/blog/${newsId}` },
    ],
  } : null);

  if (!news) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4">
        <h2 className="text-2xl font-serif font-semibold text-ink mb-4">Matéria não encontrada</h2>
        <a
          href="/blog"
          onClick={(e) => navigateTo('/blog', e)}
          className="text-brand hover:underline font-bold"
        >
          Voltar para o Blog
        </a>
      </div>
    );
  }

  const whatsappUrl = "https://wa.me/5567998446674?text=Ol%C3%A1%21+Li+uma+mat%C3%A9ria+no+site+e+gostaria+de+agendar+uma+consulta.";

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
            <a href="/blog" onClick={(e) => navigateTo('/blog', e)} className="hover:text-brand transition-colors">BLOG</a>
            <a href="/servicos" onClick={(e) => navigateTo('/servicos', e)} className="hover:text-brand transition-colors">SERVIÇOS</a>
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
            href="/blog"
            onClick={(e) => navigateTo('/blog', e)}
            className="inline-flex items-center text-teal-300 text-xs font-bold tracking-wide mb-6 hover:text-teal-400 transition-colors"
          >
            <Icons.ArrowLeft className="w-4 h-4 mr-2" />
            Voltar para o Blog
          </a>
          <h1 className="text-4xl lg:text-[58px] font-serif font-semibold leading-[1.05] mb-6">
            {news.title}
          </h1>
          <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-ink-3 text-brand-pale text-xs font-bold tracking-wide">
            <Icons.BookOpen className="w-4 h-4 text-teal-300" />
            {news.sourceName}
          </div>
          <p className="text-teal-50/50 text-[11px] mt-4">
            Publicado em {new Date(news.publishedOn + 'T00:00:00').toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric' })}
          </p>
        </div>
      </section>

      {/* Corpo da materia */}
      <div className={`py-16 mx-auto px-4 sm:px-6 lg:px-8 flex-grow w-full ${hasIndex ? 'max-w-6xl lg:grid lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-12 lg:items-start' : 'max-w-3xl'}`}>
        {hasIndex && (
          <aside className="hidden lg:block lg:order-2 lg:sticky lg:top-28 lg:max-h-[calc(100vh-8rem)] lg:overflow-y-auto">
            <ArticleIndex items={indexItems} />
          </aside>
        )}
        <section className="min-w-0">
        {heroImages.map((image, i) => <NewsImage key={i} image={image} />)}

        <article className="bg-white p-8 sm:p-10 rounded-lg border border-gray-200 space-y-5">
          {paragraphs.map((paragraph, i) => (
            <React.Fragment key={i}>
              {news.sectionHeadings?.[i] && (
                <h2 id={headingId(news.sectionHeadings[i]!)} className="scroll-mt-28 text-[26px] lg:text-[32px] leading-[1.15] font-serif font-bold text-ink pt-4">
                  {news.sectionHeadings[i]}
                </h2>
              )}
              <p className="text-gray-700 text-lg lg:text-xl leading-[1.625]">
                {paragraph}
              </p>
              {inlineImages.has(i) && <NewsImage image={inlineImages.get(i)!} />}
            </React.Fragment>
          ))}
        </article>

        {relatedExam && (
          <div className="mt-8 bg-ink text-white rounded-lg p-8 flex flex-col sm:flex-row items-center gap-6">
            <div className="bg-brand p-4 rounded-lg text-white flex-shrink-0">
              <Icons.Stethoscope className="w-8 h-8" />
            </div>
            <div className="flex-1 text-center sm:text-left">
              <h2 className="font-serif font-semibold text-lg">Exame relacionado: {relatedExam.name}</h2>
              <p className="text-xs text-teal-50/70 mt-1">{relatedExam.shortDesc}</p>
            </div>
            <a
              href={`/exame/${relatedExam.id}`}
              onClick={(e) => navigateTo(`/exame/${relatedExam.id}`, e)}
              className="flex-shrink-0 bg-brand hover:bg-brand-hover text-white text-xs font-bold px-6 py-3 rounded-full transition-all whitespace-nowrap"
            >
              Ver detalhes do exame
            </a>
          </div>
        )}

        {/* Curadoria e revisao medica */}
        <div className="mt-8 bg-white p-6 rounded-lg border border-gray-200 flex items-center gap-4">
          <img
            src="/images/dr-rodrigo-franco-byline.jpg"
            alt="Dr. Rodrigo Franco"
            className="w-14 h-14 rounded-full object-cover flex-shrink-0"
            width={56}
            height={56}
            loading="lazy"
          />
          <div>
            <h2 className="text-xs text-gray-400 tracking-wide font-bold mb-0.5">Curadoria e revisão médica</h2>
            <p className="text-sm font-bold text-ink">Dr. Rodrigo Franco · CRM-MS 10087</p>
          </div>
        </div>

        <a
          href={news.sourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-sm font-bold text-brand hover:text-brand-hover transition-colors mt-8"
        >
          Ler a matéria completa em {news.sourceName}
          <Icons.ExternalLink className="w-3.5 h-3.5" />
        </a>

        {news.references && news.references.length > 0 && (
          <div className="mt-6 pt-6 border-t border-gray-200">
            <h2 className="text-base font-bold text-gray-500 mb-3">Referências Bibliográficas</h2>
            <ol className="space-y-2">
              {news.references.map((ref, i) => (
                <li key={i} className="text-sm text-gray-600 leading-relaxed">
                  {i + 1}.{' '}
                  <a
                    href={ref.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-brand-hover hover:text-brand underline underline-offset-2"
                  >
                    {ref.label}
                  </a>
                </li>
              ))}
            </ol>
          </div>
        )}
        </section>
      </div>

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

export default NewsDetailPage;
