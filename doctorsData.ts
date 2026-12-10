// Dados centralizados dos medicos, espelhando o que ja existe em components/Curriculum.tsx.
// Usado tanto pelos cards da home quanto pelas paginas individuais /medico/:id.
//
// CFM (Res. 2.336/2023) - confirmado pelo Rodrigo em 28/11/2026: NENHUM medico da
// clinica tem RQE. Por isso, todo texto VISIVEL (specialtyLabel, shortBio, longBio,
// education, experience, focusAreas, seoTitle, seoDescription) nao usa nome de
// especialidade como atuacao nem anuncia tratamento de orgao/doenca; pos-graduacao
// aparece com "NÃO ESPECIALISTA". Os dados so para robos (medicalSpecialty e
// jsonLdDescription) ficam como estavam, por decisao do Rodrigo.

export interface DoctorEducationItem {
  title: string;
  year?: string;
  institution?: string;
  description?: string;
}

export interface DoctorExperienceGroup {
  label: string;
  items: string[];
}

export interface DoctorData {
  id: string;
  name: string;
  crm: string;
  photo: string;
  photoWidth: number;
  photoHeight: number;
  // Ancoragem do object-cover para fotos com pouca folga acima da cabeça no
  // enquadramento original. Sem o campo, o crop fica centralizado (padrão).
  photoObjectPosition?: 'center' | 'top';
  // Foto em tamanho maior (retrato) na página do médico e cartão em destaque,
  // ocupando a largura toda, em /equipe. Pedido do Dr. Rodrigo para o perfil dele.
  featuredPhoto?: boolean;
  iconName: 'HeartPulse' | 'Stethoscope' | 'Brain' | 'Baby' | 'Sparkles';
  shortBio: string;
  longBio: string[];
  specialtyLabel: string;
  // Texto livre curto mostrado logo depois do tipo de atendimento (specialtyLabel), ex.:
  // "atendimento a crianças e adolescentes". Opcional. Como ninguém na clínica tem RQE (CFM),
  // descreva o público/tipo de atendimento e não use nome de especialidade como atuação.
  areaAtuacao?: string;
  // Texto livre sobre o médico, mostrado na página dele (/medico/:id). Opcional.
  observacao?: string;
  education: DoctorEducationItem[];
  experience: DoctorExperienceGroup[];
  procedures?: string[];
  focusAreas: string[];
  lattesUrl?: string;
  // Overrides opcionais de title/description da pagina (ver hooks/useSEO). Sem eles,
  // DoctorDetailPage usa um template generico com nome + CRM + shortBio.
  seoTitle?: string;
  seoDescription?: string;
  // Campo `medicalSpecialty` do JSON-LD (schema.org Physician) - dado
  // estruturado, nao aparece em nenhum texto visivel da pagina. Mantido por
  // decisao do Rodrigo (28/11/2026). Aceita string unica ou array.
  medicalSpecialty?: string | string[];
  // Override do `description` do JSON-LD Physician - por padrao esse campo usa
  // `specialtyLabel`, que TAMBEM aparece na pagina. Aqui fica o rotulo antigo,
  // so no dado estruturado, sem aparecer para o publico.
  jsonLdDescription?: string;
}

// Palavra exigida pelo CFM ao lado do CRM (sem RQE, nenhuma especialidade é citada).
export const doctorTitle = (doctor: DoctorData): string =>
  doctor.name.startsWith('Dra.') ? 'MÉDICA' : 'MÉDICO';

// Linha de identificação do diretor técnico, usada no rodapé de todas as páginas.
export const TECHNICAL_DIRECTOR_LINE = 'Clínica inscrita no CRM-MS sob o nº 2570 (PJ). Diretor técnico: Dr. Rodrigo Duarte Franco — CRM-MS 10087 — MÉDICO';

export const doctorsData: DoctorData[] = [
  {
    id: 'rodrigo-franco',
    name: 'Dr. Rodrigo Franco',
    crm: 'CRM-MS 10087',
    photo: '/images/dr-rodrigo-franco.jpg',
    photoWidth: 450,
    photoHeight: 599,
    photoObjectPosition: 'top',
    featuredPhoto: true,
    iconName: 'HeartPulse',
    specialtyLabel: 'Exames de ultrassonografia (ultrassom), clínica geral e perícias médicas judiciais',
    areaAtuacao: 'ultrassom para gestantes, adultos, idosos e crianças',
    medicalSpecialty: ['Ultrassonografia', 'Perícia Médica'],
    jsonLdDescription: 'Ultrassonografia Diagnóstica e Perícia Médica',
    shortBio: 'Atendimento em ultrassonografia diagnóstica, consultas de clínica geral e perícias médicas judiciais, com dedicação a um cuidado humanizado para toda a família.',
    seoTitle: 'Dr. Rodrigo Franco - Ultrassom e Perícia em Nova Andradina',
    seoDescription: 'Ultrassom em Nova Andradina - MS: morfológico, 3D/4D e Doppler de carótidas, além de perícias médicas judiciais com o Dr. Rodrigo Franco (CRM-MS 10087).',
    longBio: [
      'Médico com experiência em exames de ultrassonografia, atuando em Nova Andradina - MS e região desde 2018. Realiza exames de ultrassonografia obstétrica, morfológica, vascular e musculoesquelética, além de atuar como perito judicial nomeado pelo fórum de Batayporã. Formado em Medicina pela UNEMAT, com outras graduações em Fisioterapia e Educação Física.',
      'Entre os exames de ultrassom realizados em Nova Andradina - MS estão o ultrassom morfológico (1º e 2º trimestre), ultrassom obstétrico com Doppler e 3D/4D, Doppler de carótidas e vascular, tireoide, abdome e musculoesquelético, sempre com atenção individualizada a cada paciente.',
    ],
    education: [
      // Rodrigo pediu (28/11/2026) para não citar os cursos da FATESA.
      {
        title: 'Graduação em Medicina',
        year: '2018',
        institution: 'UNEMAT - Universidade Estadual do Mato Grosso - Cáceres - MT',
      },
      // Rodrigo pediu (28/11/2026): cada graduação separada, no mesmo formato da Medicina.
      {
        title: 'Graduação em Fisioterapia',
        year: '2004',
        institution: 'UNOESTE - Universidade do Oeste Paulista - Presidente Prudente - SP',
      },
      {
        title: 'Graduação em Educação Física',
        year: '2002',
        institution: 'FIFASUL - Faculdades Integradas de Fátima do Sul - Fátima do Sul - MS',
      },
      // Rodrigo pediu (28/11/2026) para tirar o "NÃO ESPECIALISTA" desta linha.
      { title: '5 pós-graduações' },
    ],
    experience: [
      {
        label: 'Experiência Atual (Nova Andradina e Região):',
        items: [
          'Médico ESF Prefeitura Municipal Nova Andradina - MS - concursado (desde 2018);',
          'Diretor clínico e técnico - Médico plantonista no Hospital Municipal de Taquarussu (2020);',
          'Médico plantonista no UPA de Batayporã;',
          'Perito judicial do fórum de Batayporã nomeado desde 2021.',
        ],
      },
      {
        label: 'Experiência Prévia:',
        items: [
          'Professor de Educação Física contratado da SEDUC - MS - Anaurilândia - MS (2 anos);',
          'Fisioterapeuta concursado da secretaria de saúde do Município de Canarana - MT (8 anos);',
          'Professor universitário na Faculdade do Pantanal - FAPAN - Cáceres - MT (4,5 anos);',
          'Médico plantonista no Hospital Cassems de Nova Andradina (5 anos);',
          'Médico plantonista no Hospital Regional de Nova Andradina - MS (5 anos).',
        ],
      },
    ],
    focusAreas: ['Ultrassom Morfológico e 3D/4D', 'Doppler Vascular e de Carótidas', 'Clínica Geral', 'Perícia Médica Judicial'],
    lattesUrl: 'http://lattes.cnpq.br/2901086695714310',
  },
  {
    id: 'lucas-franco',
    name: 'Dr. Lucas Duarte Franco',
    crm: 'CRM-MS 7462',
    photo: '/images/dr-lucas-franco.jpg',
    photoWidth: 554,
    photoHeight: 675,
    photoObjectPosition: 'top',
    iconName: 'Stethoscope',
    specialtyLabel: 'Clínica geral: adultos e idosos, pequenos procedimentos',
    medicalSpecialty: 'Geriatria',
    jsonLdDescription: 'Atendimento Clínico ao Adulto e Geriatria',
    shortBio: 'Médico formado pela Faculdade de Medicina de Presidente Prudente (FAMEPP) em 2013, com mais de uma década de atuação em atendimento clínico, urgência e emergência, UTI e atenção primária à saúde, atendendo adultos e idosos em Nova Andradina - MS.',
    seoTitle: 'Dr. Lucas Franco - Clínico geral em Nova Andradina',
    seoDescription: 'Consulta de clínica geral para adultos e idosos em Nova Andradina - MS: check-up, acompanhamento clínico e pequenos procedimentos com o Dr. Lucas Duarte Franco (CRM-MS 7462).',
    longBio: [
      'Atuo há mais de uma década na assistência médica, com experiência em atendimento clínico, urgência e emergência, Unidade de Terapia Intensiva (UTI) e atenção primária à saúde. Desde 2019, exerço minhas atividades na Estratégia Saúde da Família, acompanhando pacientes de forma contínua, com foco na prevenção, diagnóstico e tratamento das principais condições de saúde.',
      'Em consultório, realizo atendimento clínico de adultos e idosos, oferecendo acompanhamento clínico de condições agudas e crônicas, check-up clínico e orientação preventiva.',
      'Meu compromisso é oferecer um atendimento ético, humanizado e baseado em evidências científicas, valorizando a escuta, a prevenção, o diagnóstico precoce e o acompanhamento individualizado de cada paciente.',
    ],
    education: [
      {
        title: 'Graduação em Medicina',
        year: '2013',
        institution: 'Faculdade de Medicina de Presidente Prudente (FAMEPP)',
      },
    ],
    experience: [
      {
        label: 'Experiência Profissional:',
        items: [
          'Atendimento clínico, urgência e emergência, UTI e atenção primária à saúde (mais de uma década de atuação);',
          'Estratégia Saúde da Família (ESF) - Prefeitura Municipal de Nova Andradina - MS (desde 2019).',
        ],
      },
    ],
    procedures: [
      'Remoção de verrugas;',
      'Remoção de cistos cutâneos (cistos sebáceos e outras lesões benignas da pele);',
      'Tratamento cirúrgico de unha encravada (cantoplastia);',
      'Biópsias de pequenas lesões de pele.',
    ],
    focusAreas: [
      'Clínica geral',
      'Atendimento a adultos e idosos',
      'Check-up clínico',
      'Acompanhamento de condições crônicas',
      'Pequenos procedimentos ambulatoriais',
    ],
  },
  {
    id: 'guilherme-zandona',
    name: 'Dr. Guilherme Henrique Zandoná',
    crm: 'CRM-MS 6347',
    photo: '/images/dr-guilherme-zandona.jpg',
    photoWidth: 450,
    photoHeight: 600,
    iconName: 'Brain',
    specialtyLabel: 'Clínica geral e urgência',
    seoTitle: 'Dr. Guilherme Zandoná - Clínico geral em Nova Andradina',
    seoDescription: 'Consulta de clínica geral em Nova Andradina - MS com o Dr. Guilherme Henrique Zandoná (CRM-MS 6347), médico com experiência em urgência e emergência.',
    medicalSpecialty: 'Neurologia',
    jsonLdDescription: 'Clínica Médica e Neurologia',
    shortBio: 'Médico com atuação em clínica geral e experiência em urgência e emergência em Nova Andradina e região.',
    longBio: [
      'Médico formado pela Universidade do Oeste Paulista (UNOESTE). Atuou no Departamento de Clínica Médica do Hospital Regional de Nova Andradina entre 2018 e 2024, e atende atualmente no Pronto Socorro do Hospital Cassems, além da Policlínica Amena.',
    ],
    education: [
      {
        title: 'Graduação em Medicina',
        institution: 'Universidade do Oeste Paulista (UNOESTE) - Presidente Prudente - SP',
      },
      {
        title: 'MÉDICO com pós-graduação em Neurologia — NÃO ESPECIALISTA',
      },
    ],
    experience: [
      {
        label: 'Experiência Profissional:',
        items: [
          'Departamento de Clínica Médica - Hospital Regional de Nova Andradina (2018 - 2024);',
          'Médico de Pronto Socorro (Urgência) - Hospital Cassems de Nova Andradina;',
          'Atendimento clínico - Hospital Cassems de Nova Andradina;',
          'Policlínica Amena.',
        ],
      },
    ],
    focusAreas: ['Clínica geral', 'Urgência e emergência'],
  },
  {
    id: 'tiago-wizenfad',
    name: 'Dr. Tiago Dantas Wizenfad',
    crm: 'CRM-MS 16149',
    photo: '/images/dr-tiago-wizenfad.jpg',
    photoWidth: 900,
    photoHeight: 1600,
    photoObjectPosition: 'top',
    iconName: 'Baby',
    specialtyLabel: 'Clínica geral: atendimento a crianças e adolescentes',
    areaAtuacao: 'de recém-nascidos a adolescentes',
    medicalSpecialty: 'Pediatria',
    jsonLdDescription: 'Pediatria Clínica',
    shortBio: 'Atendimento médico a crianças e adolescentes com cuidado, acompanhamento e atenção em cada fase do desenvolvimento - de recém-nascidos a adolescentes.',
    seoTitle: 'Dr. Tiago Wizenfad - Médico em Nova Andradina - MS',
    seoDescription: 'Consulta médica para crianças e adolescentes em Nova Andradina - MS: acompanhamento do crescimento e desenvolvimento e orientação sobre vacinação com o Dr. Tiago Dantas Wizenfad (CRM-MS 16149).',
    longBio: [
      'Dr. Tiago Dantas Wizenfad realiza atendimento médico de recém-nascidos, lactentes, crianças e adolescentes, com uma abordagem acolhedora, individualizada e voltada às necessidades específicas de cada etapa da infância.',
      'Seu trabalho é direcionado à promoção da saúde infantil, à prevenção, ao acompanhamento do crescimento e desenvolvimento e à avaliação clínica de crianças e adolescentes.',
      'Na Clínica Franco, o acompanhamento valoriza não apenas a avaliação clínica da criança, mas também a orientação clara e próxima aos pais e responsáveis, contribuindo para decisões seguras e para a continuidade do cuidado.',
      'Entre os principais atendimentos estão o acompanhamento do crescimento e desenvolvimento, a avaliação de recém-nascidos, lactentes, crianças e adolescentes, orientações sobre alimentação e introdução alimentar, acompanhamento vacinal e consultas por queixas comuns da infância, além da solicitação e interpretação de exames quando clinicamente indicados.',
    ],
    education: [
      { title: 'MÉDICO com pós-graduação em Pediatria Clínica — NÃO ESPECIALISTA' },
    ],
    experience: [
      {
        label: 'Atuação Atual:',
        items: [
          'Atendimento a crianças e adolescentes na Clínica Franco - Nova Andradina - MS.',
        ],
      },
    ],
    focusAreas: [
      'Consultas de crianças e adolescentes',
      'Acompanhamento do crescimento e desenvolvimento',
      'Orientação sobre vacinação',
      'Orientação aos pais e responsáveis',
    ],
  },
  {
    id: 'giovanna-silva',
    name: 'Dra. Giovanna Cristina Silva e Silva',
    crm: 'CRM-MS 14686',
    photo: '/images/dr-giovanna-silva.jpg',
    photoWidth: 669,
    photoHeight: 1115,
    photoObjectPosition: 'top',
    iconName: 'Sparkles',
    specialtyLabel: 'Clínica geral e pequenos procedimentos',
    jsonLdDescription: 'Atendimento Clínico à Saúde da Pele, Cabelos e Unhas',
    shortBio: 'Atendimento clínico individualizado, com foco em prevenção, diagnóstico e acompanhamento, e realização de pequenos procedimentos ambulatoriais.',
    seoTitle: 'Dra. Giovanna Silva - Médica em Nova Andradina - MS',
    seoDescription: 'Consulta de clínica geral e pequenos procedimentos ambulatoriais em Nova Andradina - MS com a Dra. Giovanna Silva e Silva (CRM-MS 14686).',
    longBio: [
      'Atendimento clínico individualizado, com foco na prevenção, no diagnóstico e no acompanhamento. A abordagem é cuidadosa e personalizada, buscando compreender as necessidades de cada paciente.',
      'Atuação com experiência no atendimento clínico e cirúrgico, sempre com acompanhamento individualizado dos pacientes. Também possui atuação na Estratégia Saúde da Família, experiência que contribui para uma visão integral do paciente e para uma abordagem médica baseada em prevenção, diagnóstico e acompanhamento.',
      'O atendimento é realizado de forma individualizada, com avaliação clínica detalhada, definição diagnóstica e planejamento terapêutico personalizado, incluindo consultas particulares e por convênios em Nova Andradina - MS.',
    ],
    education: [
      {
        title: 'Graduação em Medicina',
        year: '2021',
        institution: 'Universidade Brasil',
      },
      {
        title: 'MÉDICA com pós-graduação em Dermatologia Clínica — NÃO ESPECIALISTA',
        institution: 'IPEMED - AFYA',
      },
    ],
    experience: [
      {
        label: 'Experiência Profissional:',
        items: [
          'Atendimento clínico e pequenos procedimentos ambulatoriais, com acompanhamento individualizado de pacientes;',
          'Estratégia Saúde da Família (ESF), com atuação voltada à prevenção, diagnóstico e acompanhamento clínico.',
        ],
      },
    ],
    procedures: [
      'Biópsias de lesões suspeitas da pele;',
      'Exérese de verrugas.',
    ],
    focusAreas: [
      'Clínica geral',
      'Pequenos procedimentos ambulatoriais',
    ],
  },
];
