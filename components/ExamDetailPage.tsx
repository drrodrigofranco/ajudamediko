import React from 'react';
import LogoMark from './LogoMark';
import * as Icons from 'lucide-react';
import {
  Activity,
  Aperture,
  Baby,
  Clock,
  Dumbbell,
  HeartPulse,
  ScanLine,
  User,
  Waves,
  Wind,
  HelpCircle,
} from 'lucide-react';
import { examsData, ExamData } from '../examsData';
import { articlesData } from '../articlesData';
import AppMulherCard, { APP_CARD_EXAM_IDS } from './AppMulherCard';
import { curatedNews } from '../curatedNewsData';
import { useSEO } from '../hooks/useSEO';
import { useJsonLd } from '../hooks/useJsonLd';
import { renderBodyWithLinks } from './renderBodyWithLinks';
import InstagramEmbeds from './InstagramEmbeds';

interface ExamDetailPageProps {
  examId: string;
  navigateTo: (path: string, e: React.MouseEvent) => void;
}

// Mapa estatico dos icones usados em examsData.ts (iconName). Acesso computado
// (Icons[variavel]) sobre `import * as Icons` impede o Rollup de fazer tree-shaking
// e forca a biblioteca lucide-react inteira no bundle - por isso um objeto fixo aqui.
const EXAM_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  Activity,
  Aperture,
  Baby,
  Clock,
  Dumbbell,
  HeartPulse,
  ScanLine,
  User,
  Waves,
  Wind,
};

// Grupos de exames afins, usados no bloco "Veja também" da lateral.
const EXAM_GROUPS: string[][] = [
  ['morfologico1', 'morfologico2', 'morfologico3', 'ecofetal', 'obstetrico_doppler', 'obstetrico_sem_doppler'],
  ['abdometotal', 'pelvico', 'transvaginal', 'prostata'],
  ['tireoide', 'mama', 'carotidas', 'vascular'],
  ['articulacao_ombro', 'articulacao_cotovelo', 'articulacao_punho', 'articulacao_joelho', 'articulacao_tornozelo'],
  ['holter', 'mapa', 'eletrocardiograma', 'espirometria'],
];

// Texto de "Onde fazer": mesmas informacoes (endereco, horario, WhatsApp e cidades),
// com redacao alternada para as paginas de exame nao ficarem iguais entre si.
const CITIES = 'Batayporã, Bataguassu, Taquarussu, Ivinhema, Anaurilândia, Deodápolis, Angélica e Rosana (SP)';
const ADDRESS = 'Rua Melvin Jones, 1243 - Centro (antigo Hospital Santa Helena, sala 3)';
const WHATS = '(67) 99844-6674';
const whereToDo = (exam: ExamData): string[] => {
  const name = exam.searchName;
  const Name = name.charAt(0).toUpperCase() + name.slice(1);
  const variants: string[][] = [
    [
      `Na Clínica Franco, na ${ADDRESS}, em Nova Andradina - MS. Atendimento de segunda a sábado, das 06h às 22h, com agendamento pelo WhatsApp ${WHATS}.`,
      `Recebemos pacientes de Nova Andradina e da região: ${CITIES}.`,
    ],
    [
      `Para fazer ${name}, venha à Clínica Franco: ${ADDRESS}, Nova Andradina - MS.`,
      `O horário é das 06h às 22h, de segunda a sábado. Marque pelo WhatsApp ${WHATS}. Também atendemos quem vem de ${CITIES}.`,
    ],
    [
      `${Name} é uma das opções da Clínica Franco em Nova Andradina - MS. O endereço é ${ADDRESS}.`,
      `Se você mora em ${CITIES}, pode agendar pelo WhatsApp ${WHATS} antes de viajar. Funcionamos de segunda a sábado, das 06h às 22h.`,
    ],
    [
      `Agende ${name} pelo WhatsApp ${WHATS}. A Clínica Franco fica na ${ADDRESS}, em Nova Andradina - MS.`,
      `De segunda a sábado, das 06h às 22h, atendemos moradores da cidade e também de ${CITIES}.`,
    ],
  ];
  return variants[examsData.findIndex(e => e.id === exam.id) % variants.length];
};

const ExamDetailPage: React.FC<ExamDetailPageProps> = ({ examId, navigateTo }) => {
  const exam = examsData.find(e => e.id === examId);

  const relatedReading = [
    ...articlesData.filter(a => a.relatedExamId === examId),
    ...curatedNews.filter(n => n.relatedExamId === examId),
  ]
    .sort((a, b) => b.publishedOn.localeCompare(a.publishedOn))
    .map(({ id, title }) => ({ id, title }));

  // Titulos acima de ~65 caracteres sao cortados com "..." no Google. Para nomes
  // longos de exame, tira o " - MS" e, se ainda passar, a marca (o Google ja
  // mostra o nome do site acima do titulo no resultado).
  const examTitle = (() => {
    if (!exam) return 'Exame não encontrado | Clínica Franco';
    const candidates = [
      `${exam.name} em Nova Andradina - MS | Clínica Franco`,
      `${exam.name} em Nova Andradina | Clínica Franco`,
      `${exam.name} em Nova Andradina - MS`,
      `${exam.name} em Nova Andradina`,
    ];
    return candidates.find(t => t.length <= 60) ?? candidates[candidates.length - 1];
  })();

  // "Veja também": exames do mesmo grupo. Antes a lateral linkava sempre os
  // mesmos 3 exames obstetricos, e os outros 18 exames ficavam com so 2 links
  // internos cada (home e /servicos).
  const relatedExams = (() => {
    const group = EXAM_GROUPS.find(g => g.includes(examId)) ?? [];
    const sameGroup = group.filter(id => id !== examId);
    const fallback = ['morfologico2', 'obstetrico_doppler', 'abdometotal', 'tireoide'].filter(id => id !== examId && !sameGroup.includes(id));
    return [...sameGroup, ...fallback]
      .slice(0, 5)
      .map(id => examsData.find(e => e.id === id))
      .filter((e): e is ExamData => Boolean(e));
  })();

  useSEO({
    title: examTitle,
    description: exam
      ? (() => {
          const tail = ` Agende seu ${exam.name} em Nova Andradina - MS com a Clínica Franco.`;
          const room = 160 - tail.length;
          // Corta a descricao curta (nao a parte com a cidade), para o local nunca sumir.
          const head = exam.shortDesc.length <= room
            ? exam.shortDesc
            : exam.shortDesc.slice(0, Math.max(0, room - 1)).replace(/\s+\S*$/, '') + '…';
          return room > 20 ? head + tail : `${exam.name} em Nova Andradina - MS. Agende com a Clínica Franco.`;
        })()
      : 'Exame não encontrado. Veja todos os exames disponíveis na Clínica Franco em Nova Andradina - MS.',
    path: `/exame/${examId}`,
    image: exam ? `https://ajudamediko.com.br${exam.imageUrl}` : undefined,
  });

  useJsonLd('exam-jsonld', exam ? {
    '@context': 'https://schema.org',
    '@type': 'MedicalWebPage',
    '@id': `https://ajudamediko.com.br/exame/${examId}#webpage`,
    url: `https://ajudamediko.com.br/exame/${examId}`,
    name: examTitle,
    inLanguage: 'pt-BR',
    isPartOf: { '@id': 'https://ajudamediko.com.br/#website' },
    image: `https://ajudamediko.com.br${exam.imageUrl}`,
    about: {
      '@type': 'MedicalTest',
      name: exam.name,
      description: [
        exam.longDesc,
        ...(exam.extraSections ?? [])
          .filter(s => s.items?.length)
          .map(s => `${s.heading} ${s.items!.join(', ')}.`),
      ].join(' '),
      usedToDiagnose: exam.purpose,
    },
    provider: { '@id': 'https://ajudamediko.com.br/#medicalbusiness' },
    ...(exam.reviewedOn
      ? {
          reviewedBy: { '@id': 'https://ajudamediko.com.br/medico/rodrigo-franco#physician' },
          lastReviewed: exam.reviewedOn,
        }
      : {}),
  } : null);

  useJsonLd('faq-jsonld', exam ? {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: exam.faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: { '@type': 'Answer', text: faq.answer },
    })),
  } : null);

  useJsonLd('exam-breadcrumb-jsonld', exam ? {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://ajudamediko.com.br/' },
      { '@type': 'ListItem', position: 2, name: 'Exames', item: 'https://ajudamediko.com.br/servicos' },
      { '@type': 'ListItem', position: 3, name: exam.name, item: `https://ajudamediko.com.br/exame/${examId}` },
    ],
  } : null);

  if (!exam) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4">
        <h2 className="text-2xl font-serif font-semibold text-ink mb-4">Exame não encontrado</h2>
        <a 
          href="/" 
          onClick={(e) => navigateTo('/', e)}
          className="text-brand hover:underline font-bold"
        >
          Voltar para a página inicial
        </a>
      </div>
    );
  }

  // Dynamically resolve icon from name
  const IconComponent = EXAM_ICONS[exam.iconName] || HelpCircle;
  const whatsappUrl = `https://wa.me/5567998446674?text=${encodeURIComponent(`Olá! Gostaria de solicitar um agendamento para o exame: *${exam.name}* pelo site.`)}`;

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
            <a href="/#faq" onClick={(e) => navigateTo('/', e)} className="hover:text-brand transition-colors">DÚVIDAS</a>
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
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-semibold leading-tight mb-8">
            {exam.name}{' '}
            <span className="block text-2xl sm:text-3xl lg:text-4xl text-teal-50/80 mt-3">em Nova Andradina - MS</span>
          </h1>
          <p className="text-lg text-teal-50/80 leading-relaxed max-w-2xl mx-auto">
            {exam.shortDesc}
          </p>
        </div>
      </section>

      {/* Main Details Section */}
      <section className="py-16 lg:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex-grow">
        <div className="flex flex-col lg:flex-row gap-12 items-start">
          
          {/* Left Column (Main description + FAQs) */}
          <div className="w-full lg:w-2/3 space-y-12">
            
            {/* Image banner */}
            <div className="relative rounded-lg overflow-hidden max-h-96">
              <img src={exam.imageUrl} alt={`Ilustração do exame ${exam.name} - Clínica Franco, Nova Andradina - MS`} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
              <p className="absolute bottom-2 right-3 text-[11px] text-white/90 font-medium">Imagem ilustrativa.</p>
            </div>

            {exam.reviewedOn && (
              <p className="text-xs text-gray-500 -mt-6">
                Conteúdo revisado por{' '}
                <a
                  href="/medico/rodrigo-franco"
                  onClick={(e) => navigateTo('/medico/rodrigo-franco', e)}
                  className="font-bold text-brand hover:text-brand-hover underline underline-offset-2"
                >
                  Dr. Rodrigo Franco
                </a>{' '}
                (CRM-MS 10087) · Revisado em {exam.reviewedOn.split('-').reverse().join('/')}
              </p>
            )}

            {/* Description Card */}
            <div className="space-y-10">
              <div className="space-y-3">
                <h2 className="text-lg font-serif font-semibold text-ink flex items-center gap-2">
                  <Icons.Info className="text-brand w-5 h-5 flex-shrink-0" />
                  O que é {exam.searchName}?
                </h2>
                <p className="text-gray-600 text-sm leading-relaxed">{exam.longDesc}</p>
              </div>

              <hr className="border-gray-200" />

              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <h2 className="text-lg font-serif font-semibold text-ink flex items-center gap-2">
                    <Icons.Stethoscope className="text-brand w-5 h-5 flex-shrink-0" />
                    Como é {exam.searchName.startsWith('a ') ? 'feita' : 'feito'} {exam.searchName}?
                  </h2>
                  <p className="text-gray-600 text-sm leading-relaxed">{exam.howItIsDone}</p>
                </div>

                <div className="space-y-3">
                  <h2 className="text-lg font-serif font-semibold text-ink flex items-center gap-2">
                    <Icons.Target className="text-brand w-5 h-5 flex-shrink-0" />
                    Para que serve {exam.searchName}?
                  </h2>
                  <p className="text-gray-600 text-sm leading-relaxed">{exam.purpose}</p>
                </div>
              </div>

              {exam.whenItIsDone && (
                <>
                  <hr className="border-gray-200" />
                  <div className="space-y-3">
                    <h2 className="text-lg font-serif font-semibold text-ink flex items-center gap-2">
                      <Icons.Calendar className="text-brand w-5 h-5 flex-shrink-0" />
                      Quando fazer {exam.searchName}?
                    </h2>
                    <p className="text-gray-600 text-sm leading-relaxed">{exam.whenItIsDone}</p>
                  </div>
                </>
              )}

              {exam.extraSections?.map((section) => (
                <React.Fragment key={section.heading}>
                  <hr className="border-gray-200" />
                  <div className="space-y-3">
                    <h2 className="text-lg font-serif font-semibold text-ink flex items-center gap-2">
                      <Icons.Info className="text-brand w-5 h-5 flex-shrink-0" />
                      {section.heading}
                    </h2>
                    {section.paragraphs?.map((p, i) => (
                      <p key={i} className="text-gray-600 text-sm leading-relaxed">{renderBodyWithLinks(p, navigateTo)}</p>
                    ))}
                    {section.items && (
                      <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-2">
                        {section.items.map((item) => (
                          <li key={item} className="flex items-start text-sm text-gray-600">
                            <Icons.Check className="w-4 h-4 text-teal-500 mr-2 flex-shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </React.Fragment>
              ))}
            </div>

            {/* Videos do Instagram da clinica (iframe /embed, sem o embed.js externo) */}
            {exam.instagramReels && exam.instagramReels.length > 0 && (
              <div className="space-y-4 border-t border-gray-200 pt-10">
                <h2 className="text-2xl font-serif font-semibold text-ink text-left">Vídeos da Clínica Franco</h2>
                <InstagramEmbeds items={exam.instagramReels} />
              </div>
            )}

            {/* Onde fazer: endereco, horario e cidades atendidas, visivel em todo exame */}
            <div className="space-y-4 border-t border-gray-200 pt-10">
              <h2 className="text-2xl font-serif font-semibold text-ink text-left">
                Onde fazer {exam.searchName} em Nova Andradina
              </h2>
              {whereToDo(exam).map((paragraph) => (
                <p key={paragraph} className="text-gray-600 text-sm leading-relaxed">{paragraph}</p>
              ))}
              <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-bold">
                <a href="https://maps.app.goo.gl/aMkRNzPYtTe6jwQJ8" target="_blank" rel="noopener noreferrer" className="text-brand hover:text-brand-hover inline-flex items-center gap-1.5 transition-colors">
                  <Icons.MapPin className="w-4 h-4" />
                  Ver no Google Maps
                </a>
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="text-brand hover:text-brand-hover inline-flex items-center gap-1.5 transition-colors">
                  <Icons.MessageCircle className="w-4 h-4" />
                  Agendar pelo WhatsApp
                </a>
              </div>
            </div>

            {/* FAQs Accordion */}
            <div className="space-y-6">
              <h2 className="text-2xl font-serif font-semibold text-ink text-left">Dúvidas frequentes sobre {exam.searchName}</h2>
              <div className="space-y-4">
                {exam.faqs.map((faq, i) => (
                  <details key={i} className="group border-b border-gray-300 py-5 [&_summary::-webkit-details-marker]:hidden cursor-pointer">
                    <summary className="flex justify-between items-center text-sm font-bold text-ink">
                      <span>{faq.question}</span>
                      <span className="transition group-open:rotate-180 text-brand">
                        <Icons.ChevronDown className="w-5 h-5" />
                      </span>
                    </summary>
                    <p className="mt-4 text-xs leading-relaxed text-gray-500">
                      {faq.answer}
                    </p>
                  </details>
                ))}
              </div>
            </div>

            {/* Leia também: artigos e matérias que citam este exame */}
            {relatedReading.length > 0 && (
              <div className="space-y-4">
                <h2 className="text-2xl font-serif font-semibold text-ink text-left">Leia também</h2>
                <ul className="space-y-3">
                  {relatedReading.map((item) => (
                    <li key={item.id}>
                      <a
                        href={`/blog/${item.id}`}
                        onClick={(e) => navigateTo(`/blog/${item.id}`, e)}
                        className="flex items-center justify-between gap-4 bg-white rounded-lg border border-gray-200 p-5 hover:border-brand/30 transition-all text-sm font-bold text-ink"
                      >
                        <span>{item.title}</span>
                        <Icons.ChevronRight className="w-4 h-4 text-brand flex-shrink-0" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}

          </div>

          {/* Right Column (Info + Preparation checklist) */}
          <div className="w-full lg:w-1/3 lg:sticky lg:top-24 space-y-8">
            
            {/* Quick stats box */}
            <div className="bg-ink text-white p-8 rounded-lg border border-teal-500/10 relative overflow-hidden">
              <div className="relative z-10 space-y-6">
                <div className="flex items-center gap-4">
                  <div className="bg-teal-500/20 p-3 rounded-lg text-brand-light">
                    <IconComponent className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-xs tracking-wide text-teal-300 font-bold">Categoria</h4>
                    <p className="font-bold text-sm">Ultrassonografia / Exames</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="bg-teal-500/20 p-3 rounded-lg text-brand-light">
                    <Icons.Clock className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-xs tracking-wide text-teal-300 font-bold">Duração Média</h4>
                    <p className="font-bold text-sm">{exam.duration}</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="bg-teal-500/20 p-3 rounded-lg text-brand-light">
                    <Icons.CreditCard className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-xs tracking-wide text-teal-300 font-bold">Valor</h4>
                    <p className="font-bold text-sm">Preços acessíveis <span className="text-[10px] text-teal-100 font-normal">- fale conosco</span></p>
                  </div>
                </div>

                <a 
                  href={whatsappUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full bg-brand hover:bg-brand-hover text-white py-4 rounded-lg font-bold hover:-translate-y-0.5 transition-all text-sm"
                >
                  <Icons.MessageSquare className="w-5 h-5" />
                  Agendar pelo WhatsApp
                </a>
              </div>
            </div>

            {/* Preparation checklist box */}
            <div className="border-t border-gray-300 pt-6">
              <h3 className="text-base font-bold text-ink mb-6 flex items-center gap-2">
                <Icons.ClipboardList className="text-brand w-5 h-5" />
                Como se Preparar
              </h3>
              <ul className="space-y-4">
                {exam.preparation.map((prep, index) => (
                  <li key={index} className="flex items-start text-xs text-gray-500 leading-relaxed">
                    <Icons.Check className="w-4 h-4 text-teal-500 mr-3 flex-shrink-0 mt-0.5" />
                    <span>{prep}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Convenios aceitos */}
            <div className="border-t border-gray-300 pt-6">
              <h3 className="text-base font-bold text-ink mb-4 flex items-center gap-2">
                <Icons.ShieldCheck className="text-brand w-5 h-5" />
                Convênios Aceitos
              </h3>
              <p className="text-xs text-gray-500 leading-relaxed mb-3">
                Atendemos particular e os seguintes convênios/planos:
              </p>
              <div className="flex flex-wrap gap-2">
                {['Prover Saúde', 'Oeste Saúde', 'MaterDei', 'PAX', 'AMENA'].map((nome) => (
                  <span key={nome} className="text-[11px] font-bold text-ink bg-teal-50 px-3 py-1.5 rounded-full">
                    {nome}
                  </span>
                ))}
              </div>
            </div>

            {APP_CARD_EXAM_IDS.includes(examId) && <AppMulherCard />}

            {/* Other exams navigation */}
            <div className="border-t border-gray-300 pt-6">
              <h3 className="text-base font-bold text-ink mb-4">Veja também</h3>
              <div className="space-y-2 text-xs text-brand font-bold">
                {relatedExams.map((related, index) => (
                  <a
                    key={related.id}
                    href={`/exame/${related.id}`}
                    onClick={(e) => navigateTo(`/exame/${related.id}`, e)}
                    className={`block py-2 hover:underline flex justify-between items-center${index > 0 ? ' border-t border-gray-50' : ''}`}
                  >
                    <span>{related.name}</span>
                    <Icons.ChevronRight className="w-4 h-4 text-gray-300" />
                  </a>
                ))}
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* Footer */}
      <footer className="bg-ink text-white pt-16 pb-12 border-t border-teal-500/10 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-3 gap-12 text-left mb-12">
          <div>
            <h3 className="font-serif font-semibold text-xl mb-6">Clínica Franco</h3>
            <p className="text-teal-50/70 text-xs leading-relaxed max-w-xs mb-4">
              Rua Melvin Jones, 1243 (Antigo Hospital Santa Helena, Sala 3)<br />Nova Andradina - MS
            </p>
            <a href="https://maps.app.goo.gl/aMkRNzPYtTe6jwQJ8" target="_blank" rel="noopener noreferrer" className="text-teal-300 hover:text-teal-400 font-semibold text-xs inline-flex items-center gap-1.5 transition-colors">
              Ver no Google Maps
              <Icons.ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
          <div>
            <h3 className="font-bold text-sm tracking-wide mb-6">Principais Exames</h3>
            <ul className="space-y-3.5 text-xs text-teal-50/70">
              <li><a href="/exame/obstetrico_doppler" onClick={(e) => navigateTo('/exame/obstetrico_doppler', e)} className="hover:text-brand transition-colors">Obstétrico com Doppler</a></li>
              <li><a href="/exame/ecofetal" onClick={(e) => navigateTo('/exame/ecofetal', e)} className="hover:text-brand transition-colors">Ecocardiograma Fetal</a></li>
              <li><a href="/exame/morfologico1" onClick={(e) => navigateTo('/exame/morfologico1', e)} className="hover:text-brand transition-colors">Morfológico de 1º Trimestre</a></li>
              <li><a href="/exame/morfologico2" onClick={(e) => navigateTo('/exame/morfologico2', e)} className="hover:text-brand transition-colors">Morfológico de 2º Trimestre</a></li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold text-sm tracking-wide mb-6">Canais de Contato</h3>
            <p className="text-brand-light font-extrabold text-lg mb-2">
              <a href="https://wa.me/5567998446674" target="_blank" rel="noopener noreferrer" className="hover:text-teal-300 transition-colors">
                +55 67 99844-6674
              </a>
            </p>
            <p className="text-teal-50/50 text-[10px] leading-relaxed">
              Atendimento de Segunda a Sábado, 06:00 às 22:00
            </p>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-teal-500/10 pt-8 text-center text-[10px] text-teal-50/40">
          <p>&copy; 2026 Clínica Franco. Todos os direitos reservados. Clínica inscrita no CRM-MS sob o nº 2570 (PJ). Diretor técnico: Dr. Rodrigo Duarte Franco — CRM-MS 10087 — MÉDICO.</p>
        </div>
      </footer>
    </div>
  );
};

export default ExamDetailPage;
