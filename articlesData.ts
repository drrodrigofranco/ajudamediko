// Artigos originais assinados pelos médicos da clínica (substituem, na home, a antiga
// "curadoria de notícias" que só linkava para fontes externas). Cada publicação passou
// pela revisão/aprovação do médico autor antes de entrar aqui - ver
// content-rascunhos-blog-2026-07-25.md para o histórico de rascunhos e revisão.

export interface OriginalArticle {
  id: string;
  title: string;
  authorName: string;
  authorCrm: string;
  publishedOn: string; // YYYY-MM-DD
  relatedExamId?: string; // referencia a examsData.ts, se aplicavel
  body: string[]; // paragrafos
  // Subtitulos opcionais, alinhados por indice com `body` - o item i vira um
  // <h2> logo antes do paragrafo i (null/undefined = paragrafo continua sem
  // subtitulo novo, sob o heading anterior). Mesmo padrao ja usado em
  // curatedNewsData.ts/NewsDetailPage.tsx - aplicado aqui pra corrigir a
  // ausencia total de H2 nos 5 artigos originais (achado da auditoria).
  sectionHeadings?: (string | null)[];
  // Bibliografia opcional - cada item vira um link clicavel no rodape. So incluir
  // estudos reais e verificados (ex: conferidos no PubMed), nunca inventados.
  references?: { label: string; url: string }[];
  // Opcionais: sobrescrevem title/meta description gerados automaticamente (que
  // truncam o titulo/1o paragrafo). Titulo final <= ~60 chars, descricao <= 155.
  seoTitle?: string;
  seoDescription?: string;
  disclaimer: string;
}

export const articlesData: OriginalArticle[] = [
  {
    // Criado em 03/12/2026, AGUARDANDO revisao do Rodrigo (publishedOn provisorio:
    // trocar pela data da aprovacao antes do merge).
    id: 'obstetrico-doppler-quando-fazer-nova-andradina',
    title: 'Ultrassom obstétrico com Doppler: quando fazer em Nova Andradina',
    authorName: 'Dr. Rodrigo Franco',
    authorCrm: 'CRM-MS 10087',
    publishedOn: '2026-12-03',
    relatedExamId: 'obstetrico_doppler',
    seoTitle: 'Ultrassom com Doppler na gestação: quando fazer',
    seoDescription: 'Quando fazer o ultrassom obstétrico com Doppler, o que ele avalia e o que levar no dia. Atendimento na Clínica Franco, em Nova Andradina - MS.',
    body: [
      'Em geral, o ultrassom obstétrico com Doppler é solicitado a partir da 28ª semana de gestação, já no terceiro trimestre. Ele também pode ser feito antes, quando o médico do pré-natal vê uma indicação específica. Se você está chegando a essa fase, vale conversar na próxima consulta sobre o momento do seu exame e já deixar o horário reservado. Para saber em que semana você está, a data do primeiro ultrassom da gestação costuma ser a referência mais confiável.',
      'Ele é recomendado principalmente quando a gestação tem fatores de risco, como pressão alta, diabetes ou restrição de crescimento do bebê. Também é usado para acompanhar de perto a vitalidade do bebê no final da gravidez. Isso não quer dizer que quem recebe o pedido do exame tenha um problema: muitas vezes o objetivo é justamente confirmar que está tudo caminhando bem.',
      'A palavra Doppler se refere à forma como o aparelho mostra o sangue em movimento. Na tela aparecem imagens coloridas, e o aparelho também converte o fluxo em sinais sonoros. Com isso, o médico observa a velocidade e a resistência da circulação no cordão umbilical, nas artérias uterinas da mãe e nas artérias cerebrais do bebê.',
      'Juntas, essas informações ajudam a entender se o bebê está recebendo oxigênio e nutrientes de forma adequada e se a placenta está funcionando bem. O exame também ajuda a identificar cedo o sofrimento fetal ou a restrição de crescimento, para que o médico do pré-natal decida os próximos passos. A interpretação depende do histórico de cada gestante, por isso o resultado deve ser sempre levado à consulta.',
      'Não é preciso jejum. Pode comer normalmente antes de sair de casa, porque o açúcar da alimentação costuma deixar o bebê mais ativo, o que ajuda na avaliação. Tomar água antes também é recomendado: no início da gravidez, a bexiga confortavelmente cheia melhora as imagens.',
      'Na bolsa, leve a carteira de pré-natal e os ultrassons anteriores. Eles permitem comparar o crescimento do bebê e conferir a idade gestacional. Reserve cerca de 45 minutos para o exame, que é feito pela barriga, com gel e o transdutor deslizando sobre a pele.',
      'A Clínica Franco fica na Rua Melvin Jones, 1243 - Centro, em Nova Andradina, e atende de segunda a sábado, das 06h às 22h. Não é preciso pedido médico: o agendamento é feito direto pelo WhatsApp (67) 99844-6674, e o laudo é entregue ao final do exame. Veja os detalhes na página do [Ultrassom Obstétrico com Doppler](/exame/obstetrico_doppler). Se o seu pedido for de anatomia completa na reta final, confira também o [Ultrassom Morfológico do 3º Trimestre](/exame/morfologico3).',
    ],
    sectionHeadings: [
      'Quando fazer',
      'Para quem costuma ser pedido',
      'Como o exame funciona',
      'O que o resultado ajuda a entender',
      'Como se preparar',
      'O que levar no dia',
      'Onde fazer',
    ],
    disclaimer: 'Este conteúdo é informativo e não substitui uma consulta médica. O momento dos exames de cada gestante deve ser definido com o profissional que acompanha o pré-natal.',
  },
  {
    // Criado em 03/12/2026. Pedido medico (nao precisa) e laudo (sai na hora)
    // confirmados pelo Rodrigo em 03/12/2026. publishedOn = data da aprovacao.
    id: 'morfologico-1-trimestre-quando-agendar-nova-andradina',
    title: 'Morfológico do 1º trimestre: quando agendar em Nova Andradina',
    authorName: 'Dr. Rodrigo Franco',
    authorCrm: 'CRM-MS 10087',
    publishedOn: '2026-12-03',
    relatedExamId: 'morfologico1',
    seoTitle: 'Morfológico do 1º trimestre: quando agendar',
    seoDescription: 'Quando marcar o ultrassom morfológico do 1º trimestre, o que ele avalia e como se preparar. Exame em Nova Andradina - MS, sem pedido médico.',
    body: [
      'A resposta curta: o morfológico do 1º trimestre deve ser feito entre 11 semanas e 13 semanas e 6 dias de gestação. É uma janela de menos de três semanas. Por isso, o melhor é agendar assim que você estiver chegando na 11ª semana, para ter folga caso a agenda tenha alguns dias de espera.',
      'Para saber em que semana você está, use a data do primeiro ultrassom da gestação, que costuma ser mais confiável do que a data da última menstruação. Se o primeiro ultrassom foi feito com 7 semanas, por exemplo, a 11ª semana começa quatro semanas depois daquele exame.',
      'Nesse período a medida da translucência nucal — um pequeno espaço com líquido na nuca do bebê — tem valor para o rastreamento. Fora da janela, essa medida perde parte do seu valor. Se você já passou de 13 semanas e 6 dias, converse com o médico do seu pré-natal sobre o melhor exame para o momento.',
      'Além da translucência nucal, o médico avalia o osso nasal, o fluxo de sangue no ducto venoso e procura malformações físicas que já podem ser vistas nessa fase. Com essas informações é feita uma triagem estatística dos riscos de alterações cromossômicas, como a síndrome de Down. É um exame de rastreamento: ele aponta quem precisa de mais investigação, e não substitui o morfológico do 2º trimestre, que avalia os órgãos do bebê em detalhe mais adiante.',
      'O exame não exige jejum. Beber de 2 a 3 copos de água cerca de 30 minutos antes ajuda, porque a bexiga cheia facilita a visualização pelo abdome. Em alguns casos o exame é complementado pela via transvaginal para ver detalhes com mais nitidez. Traga os exames anteriores da gestação.',
      'Na Clínica Franco, em Nova Andradina, não é preciso pedido médico para fazer o morfológico: você agenda direto pelo WhatsApp (67) 99844-6674. O exame dura em média 45 minutos, o laudo é entregue ao final, e as imagens são explicadas na própria sala. Veja os detalhes na página do [Ultrassom Morfológico do 1º Trimestre](/exame/morfologico1).',
      'Recebemos gestantes de Nova Andradina e da região — Batayporã, Ivinhema, Anaurilândia, Deodápolis, Angélica e Rosana (SP). Atendemos de segunda a sábado, das 06h às 22h, na Rua Melvin Jones, 1243 - Centro.',
    ],
    sectionHeadings: [
      'Quando agendar',
      'Como contar as semanas',
      'Por que a janela é tão curta',
      'O que o exame olha',
      'Como se preparar',
      'O morfológico na Clínica Franco',
      null,
    ],
    disclaimer: 'Este conteúdo é informativo e não substitui uma consulta médica. O momento dos exames de cada gestante deve ser definido com o profissional que acompanha o pré-natal.',
  },
  {
    // Criado em 03/12/2026. Janela, Doppler, duracao, preparo, pedido e laudo
    // confirmados pelo Rodrigo em 03/12/2026. publishedOn = data da aprovacao.
    id: 'morfologico-3-trimestre-quando-agendar-nova-andradina',
    title: 'Morfológico do 3º trimestre: quando agendar em Nova Andradina',
    authorName: 'Dr. Rodrigo Franco',
    authorCrm: 'CRM-MS 10087',
    publishedOn: '2026-12-03',
    relatedExamId: 'morfologico3',
    seoTitle: 'Morfológico do 3º trimestre: quando agendar',
    seoDescription: 'Quando marcar o ultrassom morfológico do 3º trimestre, com Doppler, o que ele avalia e o que levar. Exame em Nova Andradina - MS, sem pedido médico.',
    body: [
      'A resposta curta: o morfológico do 3º trimestre é feito entre a 28ª e a 36ª semana de gestação. É uma janela mais larga que a dos outros morfológicos, e o momento exato dentro dela pode ser combinado com o médico que acompanha o seu pré-natal.',
      'Na reta final da gestação, as perguntas mudam. A formação dos órgãos já foi avaliada nos morfológicos anteriores; agora interessa também saber se o bebê está crescendo bem, se a quantidade de líquido amniótico está adequada e se o sangue está circulando bem entre a mãe e o bebê.',
      'Durante cerca de uma hora, o médico revê a anatomia do bebê, faz as medidas para calcular o peso estimado, avalia o líquido amniótico e a placenta. Com o Doppler, estuda o fluxo de sangue no cordão umbilical, nas artérias uterinas da mãe e na artéria cerebral média do bebê.',
      'Os dois exames usam o Doppler para avaliar o crescimento e a circulação. A diferença é que, no morfológico, a anatomia do bebê também é revista em detalhe. Ele complementa — e não substitui — o morfológico do 1º trimestre (11 semanas a 13 semanas e 6 dias) e o do 2º trimestre (20ª a 24ª semana).',
      'O exame não exige jejum. Comer algo doce cerca de 20 minutos antes costuma deixar o bebê mais ativo, o que ajuda a ver diferentes ângulos. Traga todos os ultrassons anteriores, principalmente os morfológicos de 1º e 2º trimestre, e a carteira de pré-natal.',
      'Na Clínica Franco, em Nova Andradina, não é preciso pedido médico: você agenda direto pelo WhatsApp (67) 99844-6674. O exame dura em média 60 minutos, o laudo é entregue ao final, e as imagens são explicadas na própria sala. Acompanhantes são bem-vindos. Veja os detalhes na página do [Ultrassom Morfológico do 3º Trimestre](/exame/morfologico3).',
      'Recebemos gestantes de Nova Andradina e da região — Batayporã, Ivinhema, Anaurilândia, Deodápolis, Angélica e Rosana (SP). Atendemos de segunda a sábado, das 06h às 22h, na Rua Melvin Jones, 1243 - Centro.',
    ],
    sectionHeadings: [
      'Quando agendar',
      'O que muda no fim da gestação',
      'O que o exame olha',
      'Diferença para o obstétrico com Doppler',
      'O que levar no dia',
      'O morfológico na Clínica Franco',
      null,
    ],
    disclaimer: 'Este conteúdo é informativo e não substitui uma consulta médica. O momento dos exames de cada gestante deve ser definido com o profissional que acompanha o pré-natal.',
  },
  {
    // Criado em 03/12/2026. Pedido medico (nao precisa) e laudo (sai na hora)
    // confirmados pelo Rodrigo em 03/12/2026. publishedOn = data da aprovacao.
    id: 'morfologico-2-trimestre-quando-agendar-nova-andradina',
    title: 'Morfológico do 2º trimestre: quando agendar em Nova Andradina',
    authorName: 'Dr. Rodrigo Franco',
    authorCrm: 'CRM-MS 10087',
    publishedOn: '2026-12-03',
    relatedExamId: 'morfologico2',
    seoTitle: 'Morfológico do 2º trimestre: quando agendar',
    seoDescription: 'Quando marcar o ultrassom morfológico do 2º trimestre, o que ele avalia e o que levar no dia. Exame em Nova Andradina - MS, sem pedido médico.',
    body: [
      'A resposta curta: o morfológico do 2º trimestre deve ser feito entre a 20ª e a 24ª semana de gestação. Na prática, o melhor é agendar quando você estiver chegando na 19ª ou 20ª semana. Assim, mesmo que a agenda tenha alguns dias de espera, o exame ainda cai dentro da janela.',
      'Para saber em que semana você está, use a data do primeiro ultrassom da gestação, que é mais confiável do que a data da última menstruação. Um exemplo: se no ultrassom de 8 semanas a data provável do parto ficou para 20 de abril, a 20ª semana começa por volta de 1º de dezembro, e a 24ª semana, no fim de dezembro. Quem descobriu a gravidez mais tarde e já está perto da 22ª ou 23ª semana deve marcar logo, sem esperar a próxima consulta do pré-natal.',
      'Nessa fase o bebê já tem os órgãos formados e um tamanho que permite ver cada estrutura com detalhe, e ainda há bastante líquido e espaço para ele se mexer. Se você já passou da janela, converse com o médico do seu pré-natal sobre o melhor exame para o momento.',
      'Durante cerca de uma hora, o médico percorre o corpo do bebê com calma: o cérebro, o rosto, a coluna, o coração, os rins, o estômago, a bexiga, os braços, as pernas e os dedos. Também olha onde o cordão umbilical se liga ao bebê, onde a placenta está e mede o colo do útero, o que ajuda a avaliar o risco de parto prematuro. Ele é diferente do morfológico do 1º trimestre, feito entre 11 semanas e 13 semanas e 6 dias, que tem outro foco, como a translucência nucal. Os dois se complementam, e um não substitui o outro.',
      'O exame não exige jejum. Comer algo doce cerca de 20 minutos antes costuma deixar o bebê mais ativo, o que ajuda a ver diferentes ângulos. Traga todos os ultrassons anteriores, principalmente o morfológico do 1º trimestre, e a carteira de pré-natal. Se o bebê estiver de costas ou dormindo, o exame pode demorar um pouco mais.',
      'Na Clínica Franco, em Nova Andradina, não é preciso pedido médico para fazer o morfológico: você agenda direto pelo WhatsApp (67) 99844-6674. O laudo é entregue ao final do exame, e as imagens são explicadas na própria sala. Acompanhantes são bem-vindos. Veja os detalhes e o preparo na página do [Ultrassom Morfológico do 2º Trimestre](/exame/morfologico2).',
      'Recebemos gestantes de Nova Andradina e da região — Batayporã, Ivinhema, Anaurilândia, Deodápolis, Angélica e Rosana (SP). Atendemos de segunda a sábado, das 06h às 22h, na Rua Melvin Jones, 1243 - Centro.',
    ],
    sectionHeadings: [
      'Quando agendar',
      'Como contar as semanas',
      'Por que essa janela',
      'O que o exame olha',
      'O que levar no dia',
      'O morfológico na Clínica Franco',
      null,
    ],
    disclaimer: 'Este conteúdo é informativo e não substitui uma consulta médica. O momento dos exames de cada gestante deve ser definido com o profissional que acompanha o pré-natal.',
  },
  {
    id: 'quantos-ultrassons-gestante-tem-direito-sus',
    title: 'Quantos ultrassons a gestante tem direito pelo SUS? O que diz a lei',
    authorName: 'Dr. Rodrigo Franco',
    authorCrm: 'CRM-MS 10087',
    publishedOn: '2026-10-08',
    relatedExamId: 'morfologico1',
    seoTitle: 'Quantos ultrassons a gestante tem direito pelo SUS?',
    seoDescription: 'Lei 14.598/2023, projeto do morfológico, Rede Alyne e OMS: o que o SUS garante em ultrassom no pré-natal e como fazer os exames em Nova Andradina.',
    body: [
      'É uma das perguntas que mais ouço das gestantes. Hoje, a lei federal garante na rede pública pelo menos dois ultrassons transvaginais nos primeiros quatro meses de gestação e o ecocardiograma fetal no pré-natal. Isso está na Lei nº 14.598, de 2023. O ultrassom morfológico, porém, ainda não é obrigatório por lei: existe um projeto para isso em andamento no Congresso. Na prática, quantos e quais exames cada gestante faz é decidido pela equipe que acompanha o pré-natal, de acordo com o risco da gestação.',
      'A Lei nº 14.598 foi sancionada em 14 de junho de 2023, a partir de um projeto apresentado em 2018 pelo então deputado Weverton (PLC 130/2018). Ela determina que a rede pública de saúde inclua no protocolo de assistência à gestante a realização de ecocardiograma fetal durante o pré-natal e de, no mínimo, dois exames de ultrassonografia transvaginal ao longo do primeiro quadrimestre da gestação. A lei também diz que, se for encontrada alguma alteração que coloque a gestação em risco, o médico deve encaminhar a gestante ao tratamento adequado. Há uma ressalva importante no próprio texto: a oferta deve respeitar a disponibilidade orçamentária e a regulamentação. Por isso, a forma como esses exames chegam à gestante pode variar de município para município.',
      'O morfológico — o exame que avalia em detalhe a formação do bebê, feito no primeiro e no segundo trimestre — ainda não está garantido por lei federal no SUS. Em 25 de setembro de 2025, a Comissão de Defesa dos Direitos da Mulher da Câmara dos Deputados aprovou o Projeto de Lei nº 4.674/2024, do deputado Beto Preto, na forma de um substitutivo da deputada Ana Paula Leão. O texto inclui na própria Lei 14.598 a oferta de pelo menos dois ultrassons morfológicos durante o pré-natal. Para virar lei, o projeto ainda precisa passar por outras comissões da Câmara (Previdência e Família, Saúde, Finanças e Tributação, e Constituição e Justiça) e pelo Senado. Na última movimentação que conferimos, ele seguia em tramitação.',
      'Em setembro de 2024, o Ministério da Saúde reestruturou a antiga Rede Cegonha e criou a Rede Alyne (Portaria GM/MS nº 5.350/2024). Ela organiza o pré-natal a partir da Unidade Básica de Saúde, com captação da gestante até a 12ª semana, no mínimo sete consultas intercaladas entre médicos e enfermeiros, e realização dos exames do pré-natal de risco habitual e de alto risco com acesso aos resultados em tempo oportuno. A portaria não fixa um número de ultrassons: isso fica a cargo dos protocolos clínicos e da equipe que acompanha cada gestante.',
      'A Organização Mundial da Saúde recomenda, desde 2016, que toda gestante faça pelo menos um ultrassom antes da 24ª semana. Esse exame ajuda a estimar a idade gestacional com precisão, identificar gestações múltiplas e detectar malformações. A orientação foi reafirmada em 2022. Na prática clínica no Brasil, o calendário costuma ir além desse mínimo. Expliquei os exames, semana a semana, no artigo [Ultrassons na Gestação: quais são, quando fazer e o que avaliam](/blog/ultrassons-na-gestacao-quais-e-quando-fazer).',
      'O caminho começa pelo pré-natal na Unidade Básica de Saúde mais perto da sua casa. É o médico ou o enfermeiro que acompanha a gestação quem solicita os exames, e o agendamento passa pela regulação do município. Se tiver dificuldade para conseguir um exame indicado, procure a Secretaria Municipal de Saúde ou a Ouvidoria do SUS, pelo Disque Saúde 136.',
      'Aqui na Clínica Franco, em Nova Andradina, o atendimento é particular e por convênios (Prover Saúde, Oeste Saúde, MaterDei, PAX e AMENA). Não somos credenciados ao SUS. Realizamos os ultrassons do pré-natal, com laudo e conversa sobre os achados: [Ultrassom Obstétrico](/exame/obstetrico_sem_doppler), [Ultrassom Obstétrico com Doppler](/exame/obstetrico_doppler), [Ultrassom Transvaginal](/exame/transvaginal), [Ultrassom Morfológico do 1º Trimestre](/exame/morfologico1), [Ultrassom Morfológico do 2º Trimestre](/exame/morfologico2) e [Ecocardiograma Fetal](/exame/ecofetal).',
      'Recebemos gestantes de Nova Andradina e da região — Batayporã, Ivinhema, Anaurilândia, Deodápolis, Angélica e Rosana (SP). O agendamento é feito pelo WhatsApp (67) 99844-6674.',
    ],
    sectionHeadings: [
      'A resposta curta',
      'O que a Lei 14.598/2023 garante',
      'E o ultrassom morfológico?',
      'A Rede Alyne e o pré-natal no SUS',
      'O que recomenda a Organização Mundial da Saúde',
      'Como pedir o seu ultrassom pelo SUS',
      'Os ultrassons da gestação na Clínica Franco',
      null,
    ],
    references: [
      { label: 'Lei nº 14.598, de 14 de junho de 2023 — Câmara dos Deputados (Legislação)', url: 'https://www2.camara.leg.br/legin/fed/lei/2023/lei-14598-14-junho-2023-794300-publicacaooriginal-168074-pl.html' },
      { label: 'Sancionada lei que garante mais exames para gestantes no SUS — Agência Senado, 15/06/2023', url: 'https://www12.senado.leg.br/noticias/materias/2023/06/15/sancionada-lei-que-garante-mais-exames-para-gestantes-no-sus' },
      { label: 'Comissão aprova inclusão de ultrassonografia morfológica no pré-natal do SUS — Agência Câmara, 25/09/2025', url: 'https://www.camara.leg.br/noticias/1204551-comissao-aprova-inclusao-de-ultrassonografia-morfologica-no-pre-natal-do-sus/' },
      { label: 'Portaria GM/MS nº 5.350, de 12 de setembro de 2024 (Rede Alyne) — Biblioteca Virtual em Saúde/MS', url: 'https://bvsms.saude.gov.br/bvs/saudelegis/gm/2024/prt5350_13_09_2024.html' },
      { label: 'OMS — Imaging ultrasound before 24 weeks of pregnancy: 2022 update to the WHO antenatal care recommendations', url: 'https://www.who.int/publications/i/item/9789240051461' },
    ],
    disclaimer: 'Este conteúdo é informativo e não substitui uma consulta médica. As normas citadas foram conferidas na data de publicação e podem mudar. O número e o momento dos exames de cada gestante devem ser definidos pelo profissional que acompanha o pré-natal.',
  },
  {
    id: 'ecocardiograma-fetal-diagnostico-antes-do-nascimento-estudos',
    title: 'Ecocardiograma fetal: o que cinco estudos mostram sobre descobrir uma cardiopatia antes do nascimento',
    authorName: 'Dr. Rodrigo Franco',
    authorCrm: 'CRM-MS 10087',
    publishedOn: '2026-10-02',
    relatedExamId: 'ecofetal',
    seoTitle: 'Ecocardiograma fetal: o que dizem 5 estudos | Clínica Franco',
    seoDescription: 'Cinco estudos reais, com link, mostram o que muda quando uma cardiopatia congênita é descoberta antes do nascimento. Clínica Franco, Nova Andradina.',
    body: [
      'Uma pergunta orienta a pesquisa em cardiologia fetal há mais de duas décadas: saber, ainda durante a gestação, que o bebê tem uma cardiopatia congênita muda o desfecho dele depois do nascimento? Para responder, reunimos aqui cinco publicações científicas reais, todas indexadas no PubMed, com o link para você ler cada uma na íntegra. Resumimos o que elas encontraram, e também o que elas não conseguem provar.',
      'O ecocardiograma fetal é um ultrassom dedicado ao coração do bebê. A declaração científica da American Heart Association (AHA), publicada em 2014 na revista Circulation, descreve em detalhe os componentes do exame — avaliação da anatomia cardíaca, da função do coração e do ritmo —, as indicações e o momento de encaminhamento, a experiência recomendada de quem realiza e interpreta o exame e as estratégias de planejamento do parto quando há cardiopatia. O documento também revisa os estudos que avaliam o benefício do diagnóstico pré-natal para os bebês com cardiopatia congênita, e é a base para vários dos trabalhos citados a seguir.',
      'Um dos estudos mais citados sobre o tema foi publicado em 1999, também na Circulation, por uma equipe do Hospital Necker, em Paris. Os pesquisadores compararam 68 recém-nascidos com transposição das grandes artérias diagnosticada antes do nascimento com 250 que tiveram o diagnóstico só depois, ao longo de dez anos. O grupo diagnosticado na gestação chegou à unidade de cardiologia pediátrica em média 2 horas após o nascimento, contra 73 horas no outro grupo, e chegou em melhores condições clínicas, com menos acidose metabólica e falência de múltiplos órgãos. Nenhum dos 68 bebês morreu antes da cirurgia, contra 15 dos 250 (6%) no grupo diagnosticado depois do parto, e não houve mortes após a cirurgia no primeiro grupo (0 de 68), contra 20 de 235 no segundo. Os autores concluíram que o diagnóstico pré-natal reduz mortalidade e morbidade nesse tipo de cardiopatia.',
      'Resultado parecido apareceu em um estudo de 2001, publicado na Circulation por uma equipe da Universidade da Califórnia em São Francisco, com a síndrome do coração esquerdo hipoplásico, uma das cardiopatias mais graves. Entre os 52 bebês que chegaram a ser operados, todos os que tinham diagnóstico pré-natal sobreviveram, contra 25 de 38 entre os diagnosticados depois do nascimento. Os bebês diagnosticados antes do parto também chegaram à cirurgia com menos acidose, menos insuficiência da valva tricúspide e menos disfunção do ventrículo. Vale a ressalva dos próprios dados: foi uma revisão retrospectiva de um único centro, e no grupo diagnosticado na gestação houve interrupções de gravidez e famílias que optaram por não tratar, o que dificulta comparações diretas.',
      'Para reduzir o peso de estudos isolados, uma meta-análise publicada em 2015 na revista Ultrasound in Obstetrics & Gynecology reuniu oito estudos que comparavam bebês com cardiopatia congênita crítica diagnosticada antes e depois do nascimento. Nos casos de anatomia comparável, risco padrão e famílias que desejavam o tratamento, o diagnóstico pré-natal foi associado a uma chance significativamente menor de morte antes da cirurgia programada (razão de chances de 0,26, com intervalo de confiança de 95% entre 0,08 e 0,84). Note que o intervalo de confiança é amplo e que o resultado vale para esse grupo específico de bebês, não para todas as cardiopatias.',
      'Há, porém, um ponto que atrapalha tudo isso: muitas cardiopatias ainda passam despercebidas. Um estudo de 2009 na revista The Journal of Pediatrics acompanhou, durante um ano, bebês com cardiopatia congênita maior em três centros de referência do norte da Califórnia. Dos 309 bebês, 98 tiveram diagnóstico pré-natal (36%, contando 27 interrupções de gestação). Entre as 185 famílias que responderam a um questionário, 99% fizeram ultrassom no pré-natal, mas apenas 28% receberam o diagnóstico antes do parto. A detecção foi menor em doenças como a transposição das grandes artérias (19%) e as lesões obstrutivas do coração esquerdo (23%), e maior na heterotaxia (82%), no ventrículo único (64%) e no coração esquerdo hipoplásico (61%). Os bebês diagnosticados antes do nascimento precisaram menos de ventilação mecânica e de prostaglandina.',
      'Na nossa leitura, esses estudos apontam na mesma direção, com cautela: saber antes permite planejar onde e como o bebê vai nascer, e há evidências de que isso pode reduzir complicações antes da cirurgia em casos bem selecionados. Mas são, em sua maioria, estudos observacionais, e nenhum deles afirma que o ecocardiograma fetal deva ser feito em toda gestante ou que ele detecte todas as cardiopatias. A decisão de realizar o exame cabe ao obstetra, com base nos fatores de risco de cada gestação, e o resultado depende também de quem realiza e interpreta o exame.',
      'Aqui na Clínica Franco, em Nova Andradina, realizamos o [ecocardiograma fetal](/exame/ecofetal), com avaliação detalhada da anatomia cardíaca do bebê e conversa sobre os achados com o médico responsável. As cinco publicações citadas nesta matéria estão nas referências abaixo, com links diretos para os originais.',
    ],
    sectionHeadings: [
      'A pergunta que a ciência tenta responder',
      'O que o ecocardiograma fetal avalia, segundo a AHA',
      'Transposição das grandes artérias: o estudo francês',
      'Síndrome do coração esquerdo hipoplásico: o estudo norte-americano',
      'O que diz a meta-análise',
      'O limite: muitas cardiopatias ainda passam despercebidas',
      'Nossa leitura',
      'Na Clínica Franco',
    ],
    references: [
      {
        label: 'Donofrio MT, Moon-Grady AJ, Hornberger LK, Copel JA, Sklansky MS, Abuhamad A, et al. Diagnosis and treatment of fetal cardiac disease: a scientific statement from the American Heart Association. Circulation. 2014;129(21):2183-2242.',
        url: 'https://doi.org/10.1161/01.cir.0000437597.44550.5d',
      },
      {
        label: 'Bonnet D, Coltri A, Butera G, Fermont L, Le Bidois J, Kachaner J, Sidi D. Detection of transposition of the great arteries in fetuses reduces neonatal morbidity and mortality. Circulation. 1999;99(7):916-918.',
        url: 'https://doi.org/10.1161/01.cir.99.7.916',
      },
      {
        label: 'Tworetzky W, McElhinney DB, Reddy VM, Brook MM, Hanley FL, Silverman NH. Improved surgical outcome after fetal diagnosis of hypoplastic left heart syndrome. Circulation. 2001;103(9):1269-1273.',
        url: 'https://doi.org/10.1161/01.cir.103.9.1269',
      },
      {
        label: 'Holland BJ, Myers JA, Woods CR. Prenatal diagnosis of critical congenital heart disease reduces risk of death from cardiovascular compromise prior to planned neonatal cardiac surgery: a meta-analysis. Ultrasound Obstet Gynecol. 2015;45(6):631-638.',
        url: 'https://doi.org/10.1002/uog.14882',
      },
      {
        label: 'Friedberg MK, Silverman NH, Moon-Grady AJ, Tong E, Nourse J, Sorenson B, Lee J, Hornberger LK. Prenatal detection of congenital heart disease. J Pediatr. 2009;155(1):26-31.',
        url: 'https://doi.org/10.1016/j.jpeds.2009.01.050',
      },
    ],
    disclaimer: 'Este conteúdo é educativo e não substitui uma consulta médica. A indicação do ecocardiograma fetal deve ser avaliada pelo seu obstetra, de acordo com os fatores de risco de cada gestação.',
  },
  {
    id: 'ecocardiograma-fetal-quando-fazer',
    seoTitle: 'Ecocardiograma Fetal: quando e por que fazer',
    title: 'Ecocardiograma Fetal: quando e por que fazer',
    authorName: 'Dr. Rodrigo Franco',
    authorCrm: 'CRM-MS 10087',
    publishedOn: '2026-07-25',
    relatedExamId: 'ecofetal',
    body: [
      'O ecocardiograma fetal é um exame de ultrassom dedicado a avaliar em detalhe a estrutura e o funcionamento do coração do bebê ainda durante a gestação. Diferente do ultrassom obstétrico de rotina, que já observa o coração de forma geral, o ecocardiograma fetal aprofunda essa avaliação, analisando câmaras, válvulas e o fluxo sanguíneo com o auxílio do Doppler.',
      'O exame observa o coração do bebê em vários planos: o tamanho e a posição do coração, as quatro câmaras, a saída dos grandes vasos (aorta e artéria pulmonar), as válvulas, o ritmo e a frequência dos batimentos. O Doppler colorido mostra o sentido do fluxo de sangue dentro do coração, o que ajuda a perceber se alguma válvula deixa o sangue passar de forma inadequada. O objetivo é identificar, ainda na gestação, alterações do coração que muitas vezes não dão sinal algum para a mãe.',
      'Costuma ser indicado entre a 24ª e a 28ª semana de gestação, período em que o coração fetal já está suficientemente desenvolvido para uma análise detalhada. Algumas situações aumentam a recomendação do exame: histórico familiar de cardiopatia congênita, diabetes materno, alterações identificadas em exames anteriores, ou uso de determinados medicamentos durante a gravidez — mas também pode ser solicitado por tranquilidade, mesmo sem fator de risco específico.',
      'Entre as situações em que o exame costuma ser indicado estão também gravidez obtida por técnicas de reprodução assistida, doenças da mãe como lúpus, infecções na gestação, translucência nucal aumentada ou outra alteração encontrada no morfológico, gestação de gêmeos e ritmo cardíaco do bebê diferente do esperado. Desde 2023, a Lei 14.598 prevê o ecocardiograma fetal no protocolo de assistência à gestante. Para entender o que a lei diz, veja [nossa reportagem sobre a lei e os estudos](/blog/ecocardiograma-fetal-lei-14598-estudos-2026).',
      'O exame é indolor e semelhante a um ultrassom obstétrico comum, feito por via abdominal. Na Clínica Franco, ele é realizado com foco exclusivo na anatomia e função cardíaca do bebê. A gestante fica deitada, com gel na barriga, e o bebê precisa estar em posição que permita ver o coração; se não estiver, pode ser necessário aguardar um pouco ou reagendar. Para ver o que a pesquisa científica mostra sobre descobrir uma cardiopatia antes do nascimento, leia [nossa reportagem com cinco estudos](/blog/ecocardiograma-fetal-diagnostico-antes-do-nascimento-estudos).',
      'O ecocardiograma fetal substitui o morfológico? Não. O morfológico avalia o corpo todo do bebê; o ecocardiograma fetal aprofunda só o coração. Os dois se complementam — veja o [Ultrassom Morfológico do 2º Trimestre](/exame/morfologico2).',
      'Um resultado normal garante que o coração está perfeito? Nenhum exame de imagem é infalível, e algumas alterações só aparecem mais tarde na gestação ou depois do nascimento. Por isso o acompanhamento com o obstetra continua. Para agendar, veja a [página do Ecocardiograma Fetal](/exame/ecofetal).',
    ],
    sectionHeadings: [
      'O que é o ecocardiograma fetal',
      'O que o exame avalia',
      'Quando fazer e quem deve priorizar o exame',
      null,
      'Como é feito na Clínica Franco',
      'Perguntas frequentes',
      null,
    ],
    disclaimer: 'Este conteúdo é educativo e não substitui uma consulta médica. Converse com seu obstetra sobre a necessidade e o momento ideal do exame no seu caso.',
  },
  {
    id: 'translucencia-nucal-o-que-e',
    seoTitle: 'Translucência Nucal: o que é e quando fazer | Clínica Franco',
    title: 'Translucência Nucal: o que é e por que é medida no 1º trimestre',
    authorName: 'Dr. Rodrigo Franco',
    authorCrm: 'CRM-MS 10087',
    publishedOn: '2026-07-25',
    relatedExamId: 'morfologico1',
    body: [
      'A translucência nucal é a medida de uma pequena região de líquido na parte posterior do pescoço do feto, avaliada por ultrassom entre 11 semanas e 13 semanas e 6 dias de gestação — janela que faz parte do Ultrassom Morfológico de 1º Trimestre. Todo feto tem essa camada de líquido; o que se avalia é a espessura dela.',
      'O médico mede, com o bebê em posição de perfil, o espaço com líquido sob a pele da nuca. A medida é feita junto com o comprimento do bebê, da cabeça ao bumbum, que confirma que a gestação está na janela correta para o exame.',
      'Medidas dentro da faixa esperada para a idade gestacional são um bom sinal. Medidas aumentadas não significam um diagnóstico fechado, mas indicam a necessidade de investigação complementar — por isso a translucência nucal é sempre interpretada em conjunto com outros marcadores (idade materna, exames de sangue, outras medidas ultrassonográficas), nunca isoladamente.',
      'O resultado não é um "sim ou não". O médico combina a medida com a idade da mãe, a idade gestacional e, quando solicitados pelo obstetra, exames de sangue do 1º trimestre, e chega a uma estimativa de risco. Risco baixo não elimina a possibilidade de alteração, e risco aumentado não confirma doença: indica que vale investigar mais.',
      'A medida aumentada pode estar associada a alterações cromossômicas, a alguns problemas do coração e a outras síndromes, mas também ocorre em bebês saudáveis. O caminho costuma ser conversar com o obstetra sobre exames complementares e, se indicado, um [ecocardiograma fetal](/exame/ecofetal).',
      'Esse é um dos motivos pelos quais o momento do exame importa tanto: a janela vai da 11ª semana à 13ª semana e 6 dias, e fora dela a medida perde parte do seu valor de rastreamento. Veja a [diretriz da AMB para o 1º trimestre](/diretriz-primeiro-trimestre) e o [Ultrassom Morfológico do 1º Trimestre](/exame/morfologico1).',
      'A translucência nucal substitui o morfológico do 2º trimestre? Não. Cada exame tem sua janela e sua finalidade. Veja [quais ultrassons fazer na gestação e quando](/blog/ultrassons-na-gestacao-quais-e-quando-fazer).',
    ],
    sectionHeadings: [
      'O que é a translucência nucal',
      'Como a medida é feita',
      'Como interpretar o resultado',
      null,
      'O que acontece se a medida estiver aumentada',
      'Por que o momento do exame importa',
      'Perguntas frequentes',
    ],
    disclaimer: 'Este conteúdo é educativo e não substitui uma consulta médica. O resultado da translucência nucal deve sempre ser interpretado pelo seu médico, junto com o restante do pré-natal.',
  },
  {
    id: 'espirometria-para-que-serve',
    seoTitle: 'Espirometria: para que serve e quem deve fazer',
    title: 'Espirometria: para que serve e quem deve fazer',
    authorName: 'Dr. Rodrigo Franco',
    authorCrm: 'CRM-MS 10087',
    publishedOn: '2026-07-25',
    relatedExamId: 'espirometria',
    body: [
      'A espirometria é o exame de referência para avaliar a função pulmonar. Durante o teste, o paciente respira em um bocal conectado a um aparelho que mede volumes e velocidades de ar inspirado e expirado, permitindo identificar padrões obstrutivos (como na asma e na DPOC) ou restritivos de funcionamento dos pulmões.',
      'O paciente fica sentado, com um clipe no nariz, e respira por um bocal. Depois de respirar normalmente, é orientado a puxar o ar até encher o pulmão e soprar com força e pelo maior tempo possível. O teste é repetido algumas vezes para que o resultado seja confiável, e depende da colaboração de quem faz.',
      'O laudo traz, entre outros dados, a quantidade total de ar que a pessoa consegue soprar (capacidade vital forçada) e quanto desse ar sai no primeiro segundo (VEF1), comparados com valores esperados para idade, sexo e altura. O padrão obstrutivo aparece em doenças como asma e DPOC; o restritivo sugere que os pulmões não se expandem como deveriam e precisa de investigação complementar. Em alguns casos, o exame é repetido após um broncodilatador, para ver se a obstrução melhora.',
      'É um exame simples, não invasivo, e costuma ser indicado em situações como: falta de ar persistente, tosse crônica, chiado no peito, histórico de tabagismo, acompanhamento de doenças respiratórias já diagnosticadas, ou avaliação pré-operatória.',
      'Alguns cuidados simples antes do exame ajudam no resultado: evitar refeições pesadas e uso de broncodilatador nas horas anteriores (conforme orientação recebida no agendamento), e usar roupas confortáveis que não restrinjam a respiração. Informe ao médico cirurgias ou problemas de saúde recentes, pois isso pode influenciar a realização do exame.',
      'A espirometria dói? Não, mas exige esforço e pode causar tontura passageira ao soprar. Veja também [Holter, MAPA e Espirometria](/exames-cardiorespiratorios) e a [página do exame](/exame/espirometria).',
    ],
    sectionHeadings: [
      'O que é e como funciona a espirometria',
      'Como é o exame, passo a passo',
      'O que os resultados mostram',
      'Quando o exame é indicado',
      'Cuidados antes do exame',
      'Perguntas frequentes',
    ],
    disclaimer: 'Este conteúdo é educativo e não substitui uma consulta médica. A indicação e a interpretação da espirometria devem ser feitas por um médico.',
  },
  {
    id: 'ultrassons-na-gestacao-quais-e-quando-fazer',
    seoTitle: 'Ultrassons na Gestação: quais fazer e quando',
    title: 'Ultrassons na Gestação: quais são, quando fazer e o que avaliam',
    authorName: 'Dr. Rodrigo Franco',
    authorCrm: 'CRM-MS 10087',
    publishedOn: '2026-08-23',
    relatedExamId: 'obstetrico_doppler',
    body: [
      'Veja quais ultrassons são feitos durante a gestação, quando fazer cada um e o que avaliam — do exame inicial ao Doppler do terceiro trimestre. Cada exame tem uma janela ideal, e fazer no momento certo é o que garante seu valor diagnóstico. Veja abaixo o calendário na ordem em que costuma acontecer.',
      'O primeiro é o Ultrassom Inicial (Datador), feito por via transvaginal entre a 6ª e a 9ª semana. Ele confirma que a gravidez está implantada no útero, verifica os batimentos cardíacos fetais e data com a maior precisão possível a idade gestacional — referência usada para todo o resto do pré-natal.',
      'Entre a 11ª e a 13ª semana e 6 dias vem o [Ultrassom Morfológico de 1º Trimestre](/exame/morfologico1), um dos mais importantes da gestação. Ele mede a translucência nucal, avalia a presença do osso nasal e o fluxo do ducto venoso, permitindo o rastreamento precoce de síndromes genéticas (como a Síndrome de Down) e de malformações.',
      'Da 20ª à 24ª semana é feito o [Ultrassom Morfológico de 2º Trimestre](/exame/morfologico2), que mapeia detalhadamente a anatomia do bebê — órgãos, membros, placenta e quantidade de líquido amniótico — em busca de alterações estruturais.',
      'A partir da 24ª semana pode ser indicado o [Ecocardiograma Fetal](/exame/ecofetal), uma avaliação especializada da estrutura e do funcionamento do coração do bebê, mais aprofundada do que a observação cardíaca já feita nos ultrassons de rotina.',
      'Já a partir da 28ª semana, o acompanhamento do terceiro trimestre costuma incluir o [Ultrassom Obstétrico com Doppler](/exame/obstetrico_doppler), que avalia crescimento e peso estimado do bebê, quantidade de líquido amniótico e o fluxo sanguíneo entre a placenta e o bebê — indicando se a oxigenação e a nutrição estão adequadas.',
    ],
    sectionHeadings: [
      'O calendário de ultrassons na gestação',
      'Ultrassom Inicial (Datador) — 6ª a 9ª semana',
      'Morfológico de 1º Trimestre — 11 semanas a 13 semanas e 6 dias',
      'Morfológico de 2º Trimestre — 20ª a 24ª semana',
      'Ecocardiograma Fetal — a partir da 24ª semana',
      'Ultrassom Obstétrico com Doppler — a partir da 28ª semana',
    ],
    disclaimer: 'Este conteúdo é educativo e não substitui uma consulta médica. O calendário exato de exames de cada gestante deve ser definido pelo obstetra, de acordo com o caso individual.',
  },
  {
    id: 'sinais-de-alerta-na-infancia-quando-procurar-o-pediatra',
    seoTitle: 'Sinais de Alerta na Infância: Quando ir ao Pediatra',
    title: 'Sinais de Alerta na Infância: Quando Levar Seu Filho ao Pediatra',
    authorName: 'Dr. Tiago Dantas Wizenfad',
    authorCrm: 'CRM-MS 16149',
    publishedOn: '2026-09-04',
    body: [
      'Algumas situações merecem uma consulta pediátrica sem demora: febre em recém-nascidos e bebês pequenos, dificuldade para respirar ou respiração muito rápida, recusa persistente em se alimentar, vômitos ou diarreia que não melhoram, manchas na pele que se espalham rapidamente, ou qualquer mudança brusca no comportamento habitual da criança (sonolência excessiva, irritabilidade fora do comum).',
      'Fora dessas situações mais agudas, o acompanhamento pediátrico regular — a puericultura — tem um papel igualmente importante: consultas periódicas para acompanhar o crescimento e o desenvolvimento, atualizar o calendário vacinal, orientar sobre alimentação e introdução alimentar, e esclarecer dúvidas dos pais em cada fase, do recém-nascido à adolescência.',
      'Queixas respiratórias (tosse, resfriados, rinite), otalgias, questões gastrointestinais e alergias ou alterações de pele são motivos frequentes de consulta na infância — na maioria das vezes de resolução simples quando avaliadas cedo, mas que merecem olhar médico para descartar algo mais sério.',
    ],
    sectionHeadings: [
      'Sinais que pedem consulta pediátrica sem demora',
      'A importância do acompanhamento pediátrico regular',
      'Queixas comuns que merecem avaliação médica',
    ],
    disclaimer: 'Este conteúdo é educativo e não substitui uma consulta médica. Febre em bebês com menos de 3 meses, dificuldade respiratória, ou qualquer sinal de piora rápida são urgência pediátrica — procure atendimento imediato nesses casos.',
  },
];
