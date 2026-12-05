import React from 'react';

// Suporte leve a link interno dentro do corpo do artigo: um paragrafo pode
// conter "[texto](/caminho)" e isso vira um <a> de verdade (navegacao real +
// texto-ancora rastreavel pelo Google), em vez de citar o exame so em texto puro.
export const renderBodyWithLinks = (text: string, navigateTo: (path: string, e: React.MouseEvent) => void): React.ReactNode[] => {
  const regex = /\[([^\]]+)\]\(([^)]+)\)/g;
  const nodes: React.ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let key = 0;
  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) nodes.push(text.slice(lastIndex, match.index));
    const [, label, href] = match;
    nodes.push(
      <a
        key={key++}
        href={href}
        // /mulher-mae e HTML estatico fora do React: deixa o navegador abrir.
        onClick={href.startsWith('/mulher-mae') ? undefined : (e) => navigateTo(href, e)}
        className="text-brand-hover font-bold underline underline-offset-2 hover:text-brand-hover"
      >
        {label}
      </a>
    );
    lastIndex = regex.lastIndex;
  }
  if (lastIndex < text.length) nodes.push(text.slice(lastIndex));
  return nodes;
};
