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
