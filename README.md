<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://ai.google.dev/static/site-assets/images/share-ais-513315318.png" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/48fd2dab-cc1f-4a99-8874-0fc70d7c1737

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Copie `.env.example` para `.env.local` e preencha:
   - `API_KEY`: sua chave do Google Gemini (usada apenas no servidor)
   - `CHAT_API_KEY`: chave de acesso às rotas `/api/*` (gere com `openssl rand -hex 32`)
3. Run the app:
   `npm run dev`

## Segurança das rotas de API

As rotas `/api/generate` e `/api/news` possuem rate limiting por IP.
`/api/generate` também exige o cabeçalho `X-API-Key` (ou
`Authorization: Bearer <CHAT_API_KEY>`). A chave do Gemini (`API_KEY`) nunca é
enviada ao navegador: use apenas variáveis sem prefixo `VITE_`/`NEXT_PUBLIC_`.
