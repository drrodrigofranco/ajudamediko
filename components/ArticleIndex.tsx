import React from 'react';

export interface IndexItem { id: string; label: string }

export const headingId = (text: string) =>
  text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

// Indice "Neste artigo": marca a secao que esta sendo lida.
const ArticleIndex: React.FC<{ items: IndexItem[] }> = ({ items }) => {
  const [active, setActive] = React.useState(0);

  React.useEffect(() => {
    const onScroll = () => {
      let current = 0;
      items.forEach((item, i) => {
        const el = document.getElementById(item.id);
        if (el && el.getBoundingClientRect().top <= 160) current = i;
      });
      setActive(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [items]);

  const goTo = (id: string, e: React.MouseEvent) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <nav aria-label="Neste artigo">
      <p className="text-base font-bold text-ink mb-4">Neste artigo</p>
      <ol>
        {items.map((item, i) => (
          <li key={item.id} className="relative pb-5 last:pb-0">
            {i < items.length - 1 && (
              <span aria-hidden="true" className="absolute left-[17px] top-9 bottom-0 border-l-2 border-dashed border-gray-200" />
            )}
            <a href={`#${item.id}`} onClick={(e) => goTo(item.id, e)} className="flex items-start gap-4 group">
              <span
                className={`flex-shrink-0 w-9 h-9 rounded-full border-2 flex items-center justify-center text-xs font-bold ${
                  i === active ? 'bg-ink border-ink text-white' : 'bg-white border-gray-200 text-brand-hover'
                }`}
              >
                {i + 1}
              </span>
              <span
                className={`text-[15px] lg:text-base leading-snug pt-1.5 group-hover:text-brand ${
                  i === active ? 'text-ink font-semibold' : 'text-brand-hover'
                }`}
              >
                {item.label}
              </span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
};

export default ArticleIndex;
