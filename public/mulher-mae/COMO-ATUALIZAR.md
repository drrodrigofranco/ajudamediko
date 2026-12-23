# Como atualizar o app Mulher em Ciclos sem lançar versão nova

Os dois arquivos abaixo são lidos pelo aplicativo. Edite, faça commit e push: em alguns minutos vale para todo mundo.

## achadinhos.json (botões "Sugestões para a mala")
```
{ "ativo": true,
  "listas": [ { "titulo": "Texto do botão", "url": "https://meli.la/..." } ] }
```
- Só links https do Mercado Livre (mercadolivre.com.br, meli.la) e da Shopee (shopee.com.br, shp.ee).
- `"ativo": false` esconde tudo.

## novidades.json (card "Novidades e leituras")
```
{ "ativo": true,
  "itens": [ {
    "titulo": "Título da matéria",
    "resumo": "Uma frase curta (opcional)",
    "url": "https://qualquer-site.com/materia",
    "imagem": "https://ajudamediko.com.br/mulher-mae/novidades/foto.jpg",
    "fonte": "Blog Ajuda Médico",
    "data": "2026-12-21",
    "fases": ["gestante"]
  } ] }
```
- Obrigatórios: `titulo` e `url` (https). O resto é opcional.
- `imagem` (miniatura) só funciona se estiver no próprio site ajudamediko.com.br — coloque o arquivo em `public/mulher-mae/novidades/`.
- `fases`: tentante, gestante, puerpera, climaterio. Vazio ou ausente = aparece para todas.
- Os mais recentes (campo `data`) aparecem primeiro.
- `"ativo": false` esconde tudo.

### Vídeos
Links do YouTube, TikTok e Instagram funcionam como qualquer link: ao tocar, abre no app da rede ou no navegador. O cartão ganha um botão de "play" sobre a miniatura e a frase "Vídeo no YouTube/TikTok/Instagram". A miniatura (`imagem`) precisa ser uma imagem salva em `public/mulher-mae/novidades/` (pode ser a capa do vídeo).

Os textos de saúde (remédios na gravidez, anticoncepcionais, dicas para engravidar, exercícios) ficam DENTRO do app desde a 1.0.3 e só mudam com versão nova.
