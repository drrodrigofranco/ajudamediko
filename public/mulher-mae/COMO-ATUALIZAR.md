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

## Planejado: textos que aparecem dentro do app (decidido em 23/12/2026)
Ainda não existem; o app passa a ler na próxima versão.

| O que é | Arquivo no site (repo `drrodrigofranco/ajudamediko`) |
|---|---|
| Medicações e suplementos na gestação (Ministério da Saúde) | `public/mulher-mae/conteudo/medicacoes-gestacao.json` |
| Métodos anticoncepcionais | `public/mulher-mae/conteudo/metodos-anticoncepcionais.json` |
| Dicas para engravidar | `public/mulher-mae/conteudo/dicas-engravidar.json` |
| Exercícios | `public/mulher-mae/conteudo/exercicios.json` |
| Imagens desses textos | `public/mulher-mae/conteudo/imagens/` |

Texto médico: citar a fonte e o mês da revisão, e só publicar depois que o Dr. Rodrigo revisar.
