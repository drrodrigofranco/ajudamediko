import React from 'react';
import { Baby, ChevronRight } from 'lucide-react';

// Bloco "Os 3 ultrassons morfológicos da gestação": liga cada pagina de exame ao
// seu artigo "quando agendar". Usado na home (Services.tsx) e no /blog
// (pedido do Rodrigo, 03/12/2026, para organizar os morfologicos no site).
const ITEMS = [
  { exam: 'morfologico1', article: 'morfologico-1-trimestre-quando-agendar-nova-andradina', title: 'Morfológico do 1º Trimestre', window: '11 semanas a 13 semanas e 6 dias', desc: 'Translucência nucal, osso nasal, ducto venoso e triagem de riscos cromossômicos.' },
  { exam: 'morfologico2', article: 'morfologico-2-trimestre-quando-agendar-nova-andradina', title: 'Morfológico do 2º Trimestre', window: '20ª a 24ª semana', desc: 'Avaliação detalhada dos órgãos do bebê, cordão umbilical, placenta e colo do útero.' },
  { exam: 'morfologico3', article: 'morfologico-3-trimestre-quando-agendar-nova-andradina', title: 'Morfológico do 3º Trimestre', window: '28ª a 36ª semana', desc: 'Anatomia, crescimento e peso estimado, líquido amniótico, placenta e Doppler.' },
];

const MorfologicoGuide: React.FC<{ navigateTo: (path: string, e: React.MouseEvent) => void }> = ({ navigateTo }) => (
  <div>
    <h2 className="text-2xl md:text-3xl font-serif font-semibold text-ink mb-2">Os 3 ultrassons morfológicos da gestação</h2>
    <p className="text-gray-600 text-sm leading-relaxed mb-6 max-w-3xl">
      Quando fazer cada um, o que avaliam e como agendar em Nova Andradina - MS. Na Clínica Franco não é preciso pedido médico, e o laudo é entregue ao final do exame.
    </p>
    <div className="grid md:grid-cols-3 gap-4">
      {ITEMS.map((item) => (
        <div key={item.exam} className="bg-white rounded-lg border border-gray-200 p-6 flex flex-col text-left">
          <div className="text-brand mb-3"><Baby className="w-6 h-6" /></div>
          <h3 className="text-lg font-semibold text-ink mb-1">{item.title}</h3>
          <p className="text-xs font-bold text-brand-hover mb-3">{item.window}</p>
          <p className="text-gray-600 text-sm leading-relaxed mb-5">{item.desc}</p>
          <div className="mt-auto flex flex-col gap-2 text-sm font-semibold">
            <a href={`/exame/${item.exam}`} onClick={(e) => navigateTo(`/exame/${item.exam}`, e)} className="inline-flex items-center text-brand hover:text-brand-hover">
              Ver exame e preparo <ChevronRight className="w-4 h-4 ml-1" />
            </a>
            <a href={`/blog/${item.article}`} onClick={(e) => navigateTo(`/blog/${item.article}`, e)} className="inline-flex items-center text-brand hover:text-brand-hover">
              Quando agendar <ChevronRight className="w-4 h-4 ml-1" />
            </a>
          </div>
        </div>
      ))}
    </div>
  </div>
);

export default MorfologicoGuide;
