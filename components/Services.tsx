
import React, { useState } from 'react';
import MorfologicoGuide from './MorfologicoGuide';
import AppMulherCard from './AppMulherCard';
import { Baby, FileText, Scale, Search, LucideIcon, Stethoscope, HeartPulse, ChevronRight } from 'lucide-react';

// Navegacao real (nao so o modal de busca do catalogo abaixo) para os exames com
// menos presenca nas buscas locais "<exame> Nova Andradina" - texto-ancora
// descritivo, com o nome completo do exame, em vez de so o nome curto do card.
const lowVisibilityExamLinks: { id: string; label: string }[] = [
  { id: 'prostata', label: 'Ultrassom de Próstata' },
  { id: 'carotidas', label: 'Doppler de Carótidas' },
  { id: 'articulacao_joelho', label: 'Ultrassom de Joelho' },
  { id: 'articulacao_tornozelo', label: 'Ultrassom de Tornozelo' },
  { id: 'mapa', label: 'MAPA 24h' },
  { id: 'eletrocardiograma', label: 'Eletrocardiograma (ECG)' },
];

const goTo = (path: string, e: React.MouseEvent) => {
  e.preventDefault();
  window.history.pushState({}, '', path);
  window.dispatchEvent(new PopStateEvent('popstate'));
  window.scrollTo({ top: 0, behavior: 'smooth' });
};

const navigateToExam = (id: string, e: React.MouseEvent) => goTo(`/exame/${id}`, e);

interface Exam {
  id?: string;
  name: string;
  Icon: LucideIcon;
  desc: string;
}

interface ServicesProps {
  ultrasoundExams: Exam[];
}

const Services: React.FC<ServicesProps> = ({ ultrasoundExams }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const handleExamClick = (id?: string) => {
    if (id) {
      window.dispatchEvent(new CustomEvent('openExamsDrawer', { detail: { examId: id } }));
    }
  };

  const filteredExams = ultrasoundExams.filter(exam => 
    exam.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    exam.desc.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <section id="servicos" className="py-20 lg:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-24">
      <div className="mb-14 max-w-3xl">
        <h2 className="text-3xl md:text-4xl font-serif font-semibold text-ink mb-4">Ultrassom e Atendimento Médico em Nova Andradina - MS</h2>
        <p className="text-gray-600 text-sm leading-relaxed mb-5">
          A ultrassonografia é uma ferramenta essencial na medicina moderna, permitindo a visualização não invasiva de estruturas internas do corpo em tempo real. Na Clínica Franco, realizamos exames de ultrassom obstétrico, morfológico, com Doppler, de abdome, tireoide, mamas e articulações, entre outros.
        </p>
        <a
          href="/servicos"
          onClick={(e) => {
            e.preventDefault();
            window.history.pushState({}, '', '/servicos');
            window.dispatchEvent(new PopStateEvent('popstate'));
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="inline-flex items-center gap-1.5 text-brand-hover hover:text-brand-hover font-bold text-sm transition-colors"
        >
          Ver catálogo completo de serviços
          <ChevronRight className="w-4 h-4" />
        </a>
      </div>

      <div className="grid md:grid-cols-2 gap-x-16 gap-y-12 mb-24">
        <div className="border-t border-gray-300 pt-7 pb-2 flex flex-col items-start text-left group">
          <div className="text-brand mb-4">
            <Stethoscope className="w-7 h-7" />
          </div>
          <h3 className="text-xl font-semibold text-ink mb-3">Consulta Médica (Clínica Geral)</h3>
          <p className="text-gray-600 text-sm mb-6 leading-relaxed">
            Atendimento de clínica geral com cuidado integral e humanizado. A consulta serve para diagnóstico, acompanhamento de condições crônicas e prevenção em todas as fases da vida. Também realizamos pequenos procedimentos ambulatoriais, como biópsias de pequenas lesões de pele e retirada de verrugas.
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href="/medico/guilherme-zandona"
              onClick={(e) => goTo('/medico/guilherme-zandona', e)}
              className="flex items-center text-brand-hover border border-gray-300 text-xs font-semibold px-4 py-2 rounded-md hover:bg-brand hover:text-white hover:border-brand transition-colors"
            >
              Conhecer o Dr. Guilherme Zandoná
            </a>
            <a
              href="/medico/giovanna-silva"
              onClick={(e) => goTo('/medico/giovanna-silva', e)}
              className="flex items-center text-brand-hover border border-gray-300 text-xs font-semibold px-4 py-2 rounded-md hover:bg-brand hover:text-white hover:border-brand transition-colors"
            >
              Conhecer a Dra. Giovanna Silva e Silva
            </a>
          </div>
        </div>

        <div className="border-t border-gray-300 pt-7 pb-2 flex flex-col items-start text-left group">
          <div className="text-brand mb-4">
            <HeartPulse className="w-7 h-7" />
          </div>
          <h3 className="text-xl font-semibold text-ink mb-3">Consulta clínica para adultos e idosos</h3>
          <p className="text-gray-600 text-sm mb-6 leading-relaxed">
            Atendimento clínico de adultos e idosos, com check-up, acompanhamento de condições crônicas, revisão dos medicamentos em uso e orientação para a autonomia e a qualidade de vida.
          </p>
          <a
            href="/medico/lucas-franco"
            onClick={(e) => goTo('/medico/lucas-franco', e)}
            className="flex items-center text-brand-hover border border-gray-300 text-xs font-semibold px-4 py-2 rounded-md hover:bg-brand hover:text-white hover:border-brand transition-colors"
          >
            Conhecer o Dr. Lucas Franco
          </a>
        </div>

        <div className="border-t border-gray-300 pt-7 pb-2 flex flex-col items-start text-left group">
          <div className="text-brand mb-4">
            <Baby className="w-7 h-7" />
          </div>
          <h3 className="text-xl font-semibold text-ink mb-3">Consulta clínica para crianças e adolescentes</h3>
          <p className="text-gray-600 text-sm mb-6 leading-relaxed">
            Atendimento médico de recém-nascidos, lactentes, crianças e adolescentes: acompanhamento do crescimento e desenvolvimento, orientação sobre vacinação e alimentação e consultas por queixas comuns da infância.
          </p>
          <a
            href="/medico/tiago-wizenfad"
            onClick={(e) => goTo('/medico/tiago-wizenfad', e)}
            className="flex items-center text-brand-hover border border-gray-300 text-xs font-semibold px-4 py-2 rounded-md hover:bg-brand hover:text-white hover:border-brand transition-colors"
          >
            Conhecer o Dr. Tiago Wizenfad
          </a>
        </div>

        <div className="border-t border-gray-300 pt-7 pb-2 flex flex-col items-start text-left group">
          <div className="text-brand mb-4">
            <Baby className="w-7 h-7" />
          </div>
          <h3 className="text-xl font-semibold text-ink mb-3">Ecocardiograma Fetal</h3>
          <p className="text-gray-600 text-sm mb-6 leading-relaxed">
            Exame de ultrassom detalhado do coração do bebê ainda no útero. Ajuda a identificar cardiopatias congênitas e a planejar o acompanhamento da gestação e o atendimento do bebê ao nascer.
          </p>
          <div className="flex flex-wrap gap-3">
            <a href="https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2023/lei/L14598.htm" target="_blank" rel="noopener noreferrer" className="flex items-center text-brand-hover text-[10px] font-bold border border-brand-soft px-4 py-2 rounded-lg hover:bg-brand hover:text-white transition-all">
              <Scale size={14} className="mr-2" /> Lei do Ecocardiograma Fetal
            </a>
            <a
              href="/exame/ecofetal"
              onClick={(e) => goTo('/exame/ecofetal', e)}
              className="flex items-center text-white bg-brand text-xs font-semibold px-4 py-2 rounded-md hover:bg-brand-hover transition-colors"
            >
              Ver Guia e Preparação
            </a>
            <a
              href="/medico/rodrigo-franco"
              onClick={(e) => goTo('/medico/rodrigo-franco', e)}
              className="flex items-center text-brand-hover border border-gray-300 text-xs font-semibold px-4 py-2 rounded-md hover:bg-brand hover:text-white hover:border-brand transition-colors"
            >
              Conhecer o Dr. Rodrigo Franco
            </a>
          </div>
        </div>

        <div className="border-t border-gray-300 pt-7 pb-2 flex flex-col items-start text-left group">
          <div className="text-brand mb-4">
            <FileText className="w-7 h-7" />
          </div>
          <h3 className="text-xl font-semibold text-ink mb-3">Perícia Médica</h3>
          <p className="text-gray-600 text-sm mb-6 leading-relaxed">
            Perícia Médica para fins judiciais e trabalhistas, com ética e atualização científica. Assistência técnica qualificada para advogados e empresas que buscam laudos imparciais e fundamentados.
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href="/pericia-medica"
              onClick={(e) => goTo('/pericia-medica', e)}
              className="flex items-center text-white bg-brand text-xs font-semibold px-4 py-2 rounded-md hover:bg-brand-hover transition-colors"
            >
              Saiba Mais
            </a>
            <a
              href="/medico/rodrigo-franco"
              onClick={(e) => goTo('/medico/rodrigo-franco', e)}
              className="flex items-center text-brand-hover border border-gray-300 text-xs font-semibold px-4 py-2 rounded-md hover:bg-brand hover:text-white hover:border-brand transition-colors"
            >
              Conhecer o Dr. Rodrigo Franco
            </a>
          </div>
        </div>

        <div className="border-t border-gray-300 pt-7 pb-2 flex flex-col items-start text-left group">
          <div className="text-brand mb-4">
            <HeartPulse className="w-7 h-7" />
          </div>
          <h3 className="text-xl font-semibold text-ink mb-3">Holter, MAPA, Espirometria e ECG</h3>
          <p className="text-gray-600 text-sm mb-6 leading-relaxed">
            Realização de exames cardiorrespiratórios: Holter 24h, MAPA 24h, Espirometria e Eletrocardiograma (ECG), com manuais de preparação detalhados para cada exame.
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href="/exames-cardiorespiratorios"
              onClick={(e) => {
                e.preventDefault();
                window.history.pushState({}, '', '/exames-cardiorespiratorios');
                window.dispatchEvent(new PopStateEvent('popstate'));
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="flex items-center text-white bg-brand text-xs font-semibold px-4 py-2 rounded-md hover:bg-brand-hover transition-colors"
            >
              Holter, MAPA e Espirometria
            </a>
            <a
              href="/exame/eletrocardiograma"
              onClick={(e) => {
                e.preventDefault();
                window.history.pushState({}, '', '/exame/eletrocardiograma');
                window.dispatchEvent(new PopStateEvent('popstate'));
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="flex items-center text-brand-hover border border-gray-300 text-xs font-semibold px-4 py-2 rounded-md hover:bg-brand hover:text-white hover:border-brand transition-colors"
            >
              Ver Eletrocardiograma (ECG)
            </a>
          </div>
        </div>
      </div>

      <div id="morfologicos" className="mb-20 scroll-mt-24">
        <MorfologicoGuide navigateTo={goTo} />
        <div className="mt-4">
          <AppMulherCard />
        </div>
      </div>

      <div className="text-center mb-12">
        <h2 className="text-3xl font-serif font-semibold text-ink mb-4">Catálogo de Exames de Ultrassom em Nova Andradina</h2>
        <p className="text-gray-500 text-sm max-w-2xl mx-auto mb-8">
          Confira abaixo a lista completa de procedimentos realizados em nossa clínica. Para exames específicos não listados, entre em contato para verificar disponibilidade.
        </p>
        
        {/* Barra de Busca de Exames */}
        <div className="max-w-md mx-auto relative mb-12">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input 
            type="text" 
            placeholder="Buscar exame (ex: Abdome, Doppler...)" 
            className="w-full pl-12 pr-4 py-4 bg-white border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-brand/20 transition-all text-sm"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-20">
        {filteredExams.length > 0 ? (
          filteredExams.map((ex, i) => (
            <a
              key={i}
              href={`/exame/${ex.id}`}
              onClick={(e) => {
                e.preventDefault();
                handleExamClick(ex.id);
              }}
              className="bg-white p-4 sm:p-6 rounded-lg border border-gray-200 flex flex-col items-center text-center hover:border-brand transition-colors group cursor-pointer"
            >
              <div className="text-brand mb-3"><ex.Icon size={28} /></div>
              <h3 className="font-bold text-gray-800 text-sm mb-1">{ex.name}</h3>
              <p className="text-[10px] text-gray-500 font-medium mb-3">{ex.desc}</p>
              <span className="text-[11px] font-semibold text-brand opacity-0 group-hover:opacity-100 transition-opacity">Saiba Mais</span>
            </a>
          ))
        ) : (
          <div className="col-span-full py-12 text-center text-gray-400">
            Nenhum exame encontrado para "{searchTerm}"
          </div>
        )}
      </div>

      <p className="text-gray-500 text-sm text-center max-w-3xl mx-auto leading-relaxed mb-20">
        Também realizamos, em Nova Andradina - MS:{' '}
        {lowVisibilityExamLinks.map((exam, i) => (
          <React.Fragment key={exam.id}>
            <a
              href={`/exame/${exam.id}`}
              onClick={(e) => navigateToExam(exam.id, e)}
              className="text-brand-hover font-bold underline underline-offset-2 hover:text-brand-hover"
            >
              {exam.label}
            </a>
            {i < lowVisibilityExamLinks.length - 1 ? ', ' : '.'}
          </React.Fragment>
        ))}{' '}
        Confira o preparo e as indicações de cada exame na página específica.
      </p>
    </section>
  );
};

export default Services;
