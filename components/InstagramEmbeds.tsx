import React from 'react';

export interface InstagramItem {
  url: string; // link do Reel ou post, terminando em "/" e sem parametros de rastreio
  caption: string;
}

// Videos/posts do Instagram da clinica via iframe "/embed" (sem o embed.js
// externo, que pode travar o pre-render). Sem autoplay, com loading lazy.
const InstagramEmbeds: React.FC<{ items: InstagramItem[]; dark?: boolean }> = ({ items, dark }) => {
  const cols = items.length >= 3 ? 'sm:grid-cols-2 lg:grid-cols-3' : 'sm:grid-cols-2';
  return (
    <div className={`grid grid-cols-1 ${cols} gap-6`}>
      {items.map((item) => (
        <figure key={item.url} className="space-y-2">
          <div className="relative w-full overflow-hidden rounded-lg border border-gray-200 bg-white" style={{ aspectRatio: '9 / 16' }}>
            <iframe
              src={`${item.url}embed`}
              title={item.caption}
              loading="lazy"
              className="absolute inset-0 w-full h-full"
              allow="encrypted-media; picture-in-picture"
            />
          </div>
          <figcaption className={`text-xs leading-relaxed ${dark ? 'text-white/70' : 'text-gray-500'}`}>
            {item.caption} ·{' '}
            <a
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`font-bold ${dark ? 'text-brand-pale hover:text-white' : 'text-brand hover:text-brand-hover'}`}
            >
              Ver no Instagram
            </a>
          </figcaption>
        </figure>
      ))}
    </div>
  );
};

export default InstagramEmbeds;
