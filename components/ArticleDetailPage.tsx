import { TECHNICAL_DIRECTOR_LINE } from '../doctorsData';
import React from 'react';
import LogoMark from './LogoMark';
import * as Icons from 'lucide-react';
import { articlesData } from '../articlesData';
import ArticleIndex, { headingId } from './ArticleIndex';
import { renderBodyWithLinks } from './renderBodyWithLinks';
import AppMulherCard, { APP_CARD_EXAM_IDS } from './AppMulherCard';
import { examsData } from '../examsData';
import { useSEO } from '../hooks/useSEO';
import { useJsonLd } from '../hooks/useJsonLd';
import { truncateAtWord } from '../textUtils';

interface ArticleDetailPageProps {
  articleId: string;
  navigateTo: (path: string, e: React.MouseEvent) => void;
}


const ArticleDetailPage: React.FC<ArticleDetailPageProps> = ({ articleId, navigateTo }) => {
  const article = articlesData.find(a => a.id === articleId);
  const indexItems = React.useMemo(
    () => (article?.sectionHeadings ?? []).flatMap(h => (h ? [{ id: headingId(h), label: h }] : [])),
    [article],
  );
  const hasIndex = indexItems.length > 1;
  const relatedExam = article?.relatedExamId ? examsData.find(e => e.id === article.relatedExamId) : undefined;

  // Artigos do aplicativo sao nacionais: tira os metadados de local (cidade/coordenadas)
  // que o index.html poe em todas as paginas, e devolve ao sair da pagina.
  React.useEffect(() => {
    if (!articleId.startsWith('aplicativo-')) return;
    const removed = Array.from(document.head.querySelectorAll('meta[name^="geo."], meta[name="ICBM"]'));
    removed.forEach(m => m.remove());
    return () => { removed.forEach(m => document.head.appendChild(m)); };
  }, [articleId]);

  useSEO({
    title: article
      ? article.seoTitle || `${article.title} | Clínica Franco`
      : 'Artigo não encontrado | Clínica Franco',
    description: article
      ? article.seoDescription || truncateAtWord(article.body[0])
      : 'Artigo não encontrado. Veja outros artigos e notícias de saúde da Clínica Franco.',
    path: `/blog/${articleId}`,
  });

  useJsonLd('article-jsonld', article ? {
    '@context': 'https://schema.org',
    '@type': 'MedicalWebPage',
    headline: article.title,
    author: {
      '@type': 'Person',
      name: article.authorName,
      identifier: article.authorCrm,
    },
    datePublished: article.publishedOn,
    dateModified: article.publishedOn,
    inLanguage: 'pt-BR',
    publisher: {
      '@type': 'MedicalClinic',
      name: 'Clínica Franco',
    },
    url: `https://ajudamediko.com.br/blog/${articleId}`,
    mainEntityOfPage: `https://ajudamediko.com.br/blog/${articleId}`,
    ...(article.references && article.references.length > 0
      ? { citation: article.references.map(ref => ({ '@type': 'CreativeWork', name: ref.label, url: ref.url })) }
      : {}),
  } : null);

  useJsonLd('article-breadcrumb-jsonld', article ? {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://ajudamediko.com.br/' },
      { '@type': 'ListItem', position: 2, name: 'Blog de Saúde', item: 'https://ajudamediko.com.br/blog' },
      { '@type': 'ListItem', position: 3, name: article.title, item: `https://ajudamediko.com.br/blog/${articleId}` },
    ],
  } : null);

  if (!article) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4">
        <h2 className="text-2xl font-serif font-semibold text-ink mb-4">Artigo não encontrado</h2>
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

  const whatsappUrl = "https://wa.me/5567998446674?text=Ol%C3%A1%21+Li+um+artigo+no+site+e+gostaria+de+agendar+uma+consulta.";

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
            {article.title}
          </h1>
          <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-ink-3 text-brand-pale text-xs font-bold tracking-wide">
            <Icons.Stethoscope className="w-4 h-4 text-teal-300" />
            {article.authorName} · {article.authorCrm}
          </div>
          <p className="text-teal-50/50 text-[11px] mt-4">
            Publicado em {new Date(article.publishedOn + 'T00:00:00').toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric' })}
          </p>
        </div>
      </section>

      {/* Corpo do artigo */}
      <div className={`py-16 mx-auto px-4 sm:px-6 lg:px-8 flex-grow w-full ${hasIndex ? 'max-w-6xl lg:grid lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-12 lg:items-start' : 'max-w-3xl'}`}>
        {hasIndex && (
          <aside className="hidden lg:block lg:order-2 lg:sticky lg:top-28 lg:max-h-[calc(100vh-8rem)] lg:overflow-y-auto">
            <ArticleIndex items={indexItems} />
          </aside>
        )}
        <section className="min-w-0">
        <article className="bg-white p-8 sm:p-10 rounded-lg border border-gray-200 space-y-5">
          {article.body.map((paragraph, i) => (
            <React.Fragment key={i}>
              {article.sectionHeadings?.[i] && (
                <h2 id={headingId(article.sectionHeadings[i]!)} className="scroll-mt-28 text-[26px] lg:text-[32px] leading-[1.15] font-serif font-bold text-ink pt-4">
                  {article.sectionHeadings[i]}
                </h2>
              )}
              <p className="text-gray-700 text-lg lg:text-xl leading-[1.625]">
                {renderBodyWithLinks(paragraph, navigateTo)}
              </p>
              {article.table?.after === i && (
                <figure>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm lg:text-base text-gray-700">
                      <thead>
                        <tr className="border-b-2 border-gray-200">
                          {article.table.headers.map((h) => (
                            <th key={h} scope="col" className="py-2 pr-3 font-semibold text-ink align-bottom">{h}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {article.table.rows.map((row) => (
                          <tr key={row[0]} className="border-b border-gray-100">
                            {row.map((cell, c) => (
                              <td key={c} className="py-2 pr-3 align-top">{cell}</td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  {article.table.note && (
                    <figcaption className="text-sm text-gray-500 mt-2">{article.table.note}</figcaption>
                  )}
                </figure>
              )}
            </React.Fragment>
          ))}
        </article>

        {article.references && article.references.length > 0 && (
          <div className="mt-6 pt-6 border-t border-gray-200">
            <h2 className="text-base font-bold text-gray-500 mb-3">Referências Bibliográficas</h2>
            <ol className="space-y-2">
              {article.references.map((ref, i) => (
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

        <p className="text-sm text-gray-500 italic mt-6 leading-relaxed">
          {article.disclaimer}
        </p>

        {article.relatedExamId && APP_CARD_EXAM_IDS.includes(article.relatedExamId) && (
          <div className="mt-10">
            <AppMulherCard />
          </div>
        )}

        {relatedExam && (
          <div className="mt-10 bg-ink text-white rounded-lg p-8 flex flex-col sm:flex-row items-center gap-6">
            <div className="bg-brand p-4 rounded-lg text-white flex-shrink-0">
              <Icons.Stethoscope className="w-8 h-8" />
            </div>
            <div className="flex-1 text-center sm:text-left">
              <h4 className="font-serif font-semibold text-lg">Exame relacionado: {relatedExam.name}</h4>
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

export default ArticleDetailPage;
