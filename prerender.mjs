// Pré-renderização estática do SPA (para o Google/Bing/IA verem o conteúdo sem executar JS).
// Sobe um servidor estático do dist/, renderiza a home com o Chromium e regrava dist/index.html.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// Lanca o Chromium certo para cada ambiente:
// - Na Vercel/CI (Linux enxuto): puppeteer-core + @sparticuz/chromium
// - Local (Windows/Mac): puppeteer normal, que traz o proprio Chromium
async function launchBrowser() {
  const onServer = !!(process.env.VERCEL || process.env.CI);
  if (onServer) {
    const chromium = (await import('@sparticuz/chromium')).default;
    const puppeteer = (await import('puppeteer-core')).default;
    return puppeteer.launch({
      args: [...chromium.args, '--no-sandbox', '--disable-setuid-sandbox'],
      executablePath: await chromium.executablePath(),
      headless: true,
    });
  }
  const puppeteer = (await import('puppeteer')).default;
  return puppeteer.launch({ headless: true, args: ['--no-sandbox', '--disable-setuid-sandbox'] });
}

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST = path.join(__dirname, 'dist');
const PORT = 4183;

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.txt': 'text/plain; charset=utf-8',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
};

// Copia "limpa" do dist/index.html (saida crua do `vite build`, #root vazio),
// lida ANTES de qualquer pagina ser pre-renderizada. O index.tsx agora usa
// hydrateRoot quando #root ja chega com conteudo; se o fallback abaixo lesse
// dist/index.html direto do disco a cada requisicao, a partir da segunda rota
// do loop ele serviria o HTML da HOME ja pre-renderizada (pois o arquivo eh
// sobrescrito a cada iteracao) como shell de TODAS as rotas seguintes -
// causando mismatch de hidratacao (React error #418/#423) em toda pagina
// depois da primeira. Servindo sempre esta copia em memoria, cada rota nova
// sempre monta a partir do shell vazio de verdade (cai no createRoot).
const PRISTINE_SHELL = fs.readFileSync(path.join(DIST, 'index.html'), 'utf-8');

const server = http.createServer((req, res) => {
  try {
    let urlPath = decodeURIComponent(req.url.split('?')[0]);
    let filePath = path.join(DIST, urlPath);
    const needsFallback = urlPath === '/' || !fs.existsSync(filePath) || fs.statSync(filePath).isDirectory();
    if (needsFallback) {
      res.writeHead(200, { 'Content-Type': TYPES['.html'] });
      res.end(PRISTINE_SHELL);
      return;
    }
    const ext = path.extname(filePath).toLowerCase();
    res.writeHead(200, { 'Content-Type': TYPES[ext] || 'application/octet-stream' });
    fs.createReadStream(filePath).pipe(res);
  } catch (e) {
    res.writeHead(404); res.end('not found');
  }
});

const wait = (ms) => new Promise(r => setTimeout(r, ms));

const EXAM_IDS = [
  'ecofetal',
  'obstetrico_doppler',
  'obstetrico_sem_doppler',
  'morfologico1',
  'morfologico2',
  'morfologico3',
  'abdometotal',
  'pelvico',
  'transvaginal',
  'prostata',
  'tireoide',
  'carotidas',
  'mama',
  'articulacao_ombro',
  'articulacao_cotovelo',
  'articulacao_punho',
  'articulacao_joelho',
  'articulacao_tornozelo',
  'vascular',
  'espirometria',
  'holter',
  'mapa',
  'eletrocardiograma'
];

const DOCTOR_IDS = [
  'rodrigo-franco',
  'lucas-franco',
  'guilherme-zandona',
  'giovanna-silva'
];

// IDs dos artigos originais (articlesData.ts). Node roda este arquivo direto via
// `node prerender.mjs` (sem loader de TS), entao nao da pra importar o .ts aqui -
// mesma razao pela qual EXAM_IDS/DOCTOR_IDS acima tambem sao copias fixas. Ao
// adicionar um artigo novo em articlesData.ts, adicionar o id aqui tambem.
const ARTICLE_IDS = [
  'morfologico-1-ou-2-trimestre-diferenca',
  'beta-hcg-por-semana-de-gravidez',
  'idade-gestacional-ultrassom-ou-dum',
  'aplicativo-controle-menstrual',
  'aplicativo-para-gestacao',
  'aplicativo-crescimento-vacinas-bebe',
  'aplicativo-menopausa-climaterio',
  'obstetrico-doppler-quando-fazer-nova-andradina',
  'morfologico-1-trimestre-quando-agendar-nova-andradina',
  'morfologico-3-trimestre-quando-agendar-nova-andradina',
  'morfologico-2-trimestre-quando-agendar-nova-andradina',
  'quantos-ultrassons-gestante-tem-direito-sus',
  'ecocardiograma-fetal-diagnostico-antes-do-nascimento-estudos',
  'ecocardiograma-fetal-quando-fazer',
  'translucencia-nucal-o-que-e',
  'espirometria-para-que-serve',
  'ultrassons-na-gestacao-quais-e-quando-fazer'
];

// IDs das materias da curadoria de noticias (curatedNewsData.ts). Mesma limitacao
// de import do Node acima - copia fixa. Cada materia agora tem pagina propria em
// /blog/{id} (NewsDetailPage.tsx), assim como os artigos originais. Ao publicar
// uma materia nova em curatedNewsData.ts, adicionar o id aqui tambem.
const NEWS_IDS = [
  'doppler-biomarcadores-restricao-crescimento-fetal-2026',
  'ecocardiograma-fetal-lei-14598-estudos-2026',
  'ultrassom-morfologico-estudos-cientificos-2026',
  'fiocruz-infogripe-srag-agosto-2026',
  'camara-ultrassom-morfologico-sus-2026'
];

async function main() {
  await new Promise(r => server.listen(PORT, r));
  const browser = await launchBrowser();
  const page = await browser.newPage();
  page.on('pageerror', e => console.log('  pageerror:', e.message));

  // Bloqueia requests de analytics/ads durante o crawl local. Sem isso, o gtag.js
  // real chega a disparar (ex: pixel de conversao do Google Ads) durante a propria
  // pre-renderizacao, e como o snapshot final e document.documentElement.outerHTML,
  // esses scripts injetados dinamicamente (com a URL do servidor local,
  // localhost:${PORT}, gravada no proprio pixel) ficam congelados no HTML estatico
  // e vao pra producao - quebrando a atribuicao de conversao pra usuarios reais.
  const BLOCKED_HOSTS = [
    'googletagmanager.com',
    'google-analytics.com',
    'doubleclick.net',
    'googleadservices.com',
    'googlesyndication.com',
  ];
  await page.setRequestInterception(true);
  page.on('request', (req) => {
    const url = req.url();
    if (BLOCKED_HOSTS.some((host) => url.includes(host))) {
      req.abort();
    } else {
      req.continue();
    }
  });

  const targets = [
    { url: '/', file: 'index.html' },
    { url: '/entenda-exames', file: 'entenda-exames/index.html' },
    { url: '/diretriz-primeiro-trimestre', file: 'diretriz-primeiro-trimestre/index.html' },
    { url: '/exames-cardiorespiratorios', file: 'exames-cardiorespiratorios/index.html' },
    { url: '/dicas-gestantes', file: 'dicas-gestantes/index.html' },
    { url: '/blog', file: 'blog/index.html' },
    { url: '/equipe', file: 'equipe/index.html' },
    { url: '/servicos', file: 'servicos/index.html' },
    { url: '/pericia-medica', file: 'pericia-medica/index.html' },
    ...EXAM_IDS.map(id => ({ url: `/exame/${id}`, file: `exame/${id}/index.html` })),
    ...DOCTOR_IDS.map(id => ({ url: `/medico/${id}`, file: `medico/${id}/index.html` })),
    ...ARTICLE_IDS.map(id => ({ url: `/blog/${id}`, file: `blog/${id}/index.html` })),
    ...NEWS_IDS.map(id => ({ url: `/blog/${id}`, file: `blog/${id}/index.html` }))
  ];

  console.log(`🚀 Iniciando pré-renderização de ${targets.length} páginas...`);

  for (const target of targets) {
    console.log(`  [Prerender] Navegando para ${target.url}...`);
    await page.goto(`http://localhost:${PORT}${target.url}`, { waitUntil: 'domcontentloaded', timeout: 60000 });

    // Espera o React montar
    await page.waitForFunction(
      () => {
        const t = document.body ? document.body.innerText : '';
        return t.includes('Clínica Franco') || document.querySelectorAll('h1,h2').length >= 2;
      },
      { timeout: 30000 }
    ).catch(() => console.log(`  aviso: seletor-chave nao confirmado para ${target.url}, seguindo...`));

    await wait(1000); // tempo curto para animacoes assentarem

    // Auditoria de 2026-08-18: o requestIdleCallback do gtag em index.html tende a
    // disparar durante essa propria automacao (pagina ociosa, sem input real do
    // usuario), injetando <script src=".../gtag/js?id=...">  no <head> ANTES deste
    // snapshot. O bloqueio de rede acima (BLOCKED_HOSTS) impede a requisicao, mas nao
    // impede o document.head.appendChild sincrono - a tag fica congelada no HTML
    // estatico mesmo assim. Isso fazia o script rodar 2x para o usuario real (uma vez
    // via essa tag estatica, outra via o snippet inline rodando de novo no navegador),
    // dobrando o TBT medido (auditoria: 1,1s -> 1,63s). Removemos aqui, de forma
    // deterministica, antes de capturar o outerHTML - independe de o
    // requestIdleCallback ter disparado ou nao durante o wait(1000) acima.
    await page.evaluate(() => {
      document.querySelectorAll('script[src*="googletagmanager.com"]').forEach((el) => el.remove());
    });

    const html = await page.evaluate(() => '<!DOCTYPE html>\n' + document.documentElement.outerHTML);

    const outPath = path.join(DIST, target.file);
    const outDir = path.dirname(outPath);
    if (!fs.existsSync(outDir)) {
      fs.mkdirSync(outDir, { recursive: true });
    }
    fs.writeFileSync(outPath, html, 'utf-8');

    const bodyText = await page.evaluate(() => document.body.innerText.replace(/\s+/g, ' ').trim().length);
    console.log(`  ✅ Gravado ${target.file} (${html.length} bytes, ~${bodyText} chars de texto)`);
  }

  console.log('✅ Pré-renderização de todas as páginas concluída!');
  await browser.close();
  server.close();
}

// IMPORTANTE: nunca quebrar o build de producao. Se o prerender falhar (ex.: Chromium
// indisponivel no ambiente de build), apenas avisa e segue com o SPA normal (que ja tem
// title, meta description e JSON-LD estaticos). Sai com codigo 0.
main().catch(e => {
  console.warn('⚠️  prerender pulado (build segue com SPA normal):', e && (e.message || e));
  try { server.close(); } catch {}
  process.exit(0);
});
