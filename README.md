# Site SafetyFix

Landing page e catálogo 2027 da SafetyFix: vidros automotivos, insumos e ferramentas para autovidros.
HTML, CSS e JavaScript puros, sem instalação nem build.

## Arquivos

```
index.html          textos e estrutura da página
css/style.css       cores, tamanhos, responsividade e animações
js/script.js        WhatsApp, cordão de PU, kit, formulário e menu
img/                logo, ícone, fotos dos produtos e imagem de compartilhamento
catalogo/           catálogo online e PDF para baixar
```

Para ver no computador, baixe a pasta e abra o `index.html`.

## Mudanças mais comuns

**Trocar o WhatsApp**
1. Em `js/script.js`, altere `CONFIG.whatsapp` (só números, com 55 e DDD) e `CONFIG.numeroVisivel`.
2. No `index.html`, use "Substituir tudo" para trocar `5511992816857` e `(11) 99281-6857`.
3. O catálogo (`catalogo/index.html`, `catalogo/catalogo.js` e o PDF) tem o número próprio: troque lá também.

**Trocar um texto:** procure a frase no `index.html`. Cada seção tem um comentário com o nome.

**Mudar a mensagem de um botão:** edite o `data-wa="..."` do botão.

**Trocar as cores:** altere o bloco `:root` no começo do `css/style.css`.

**Incluir um item no "Monte seu kit"**
1. Salve a foto em `img/` com o nome do código, por exemplo `img/ADES005.webp`.
2. Em `js/script.js`, dentro da etapa certa, adicione `['ADES005', 'Nome do produto']`.

**Incluir uma pergunta:** no `index.html`, copie um bloco `<div class="faq__item">` inteiro,
tire a palavra `aberto`, troque a pergunta e a resposta e deixe `aria-expanded="false"`.

## Antes de ir para o domínio próprio

- [ ] Apagar a linha `<meta name="robots" content="noindex">` em `index.html` e em `catalogo/index.html`.
      Enquanto ela existir, o Google não mostra o site.
- [ ] Trocar o endereço em `og:url` e `og:image` no começo do `index.html`.
- [ ] Cadastrar o domínio em **Settings > Pages > Custom domain** e apontar o DNS.
- [ ] Confirmar as condições comerciais de 2027 (pedido mínimo, pagamento e prazos).
- [ ] Instalar a medição de visitas e cliques (Google Analytics ou Pixel da Meta).
