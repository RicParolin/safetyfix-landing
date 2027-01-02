<p align="center">
  <a href="https://ricparolin.github.io/safetyfix-landing/">
    <img src="docs/capa.webp" alt="Site da SafetyFix aberto no computador e no celular" width="100%">
  </a>
</p>

<h1 align="center">SafetyFix</h1>

<p align="center">
  Landing page e catálogo online de uma loja de vidros automotivos,<br>
  feitos para transformar a visita em pedido no WhatsApp.
</p>

<p align="center">
  <a href="https://ricparolin.github.io/safetyfix-landing/"><img src="docs/botao-site.svg" alt="Ver o site no ar" height="48"></a>
  &nbsp;
  <a href="https://ricparolin.github.io/safetyfix-landing/catalogo/"><img src="docs/botao-catalogo.svg" alt="Abrir o catálogo" height="48"></a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/HTML5-e4483b?style=flat-square&logo=html5&logoColor=white" alt="HTML5">
  <img src="https://img.shields.io/badge/CSS3-123f5e?style=flat-square&logo=css&logoColor=white" alt="CSS3">
  <img src="https://img.shields.io/badge/JavaScript-062a42?style=flat-square&logo=javascript&logoColor=5fd6ac" alt="JavaScript">
  <img src="https://img.shields.io/badge/GitHub_Pages-0f8a66?style=flat-square&logo=github&logoColor=white" alt="GitHub Pages">
</p>

## O problema

Quem troca para-brisa compra por código, com pressa e pelo WhatsApp. O pedido costuma chegar
incompleto: falta o código da cola, a versão do carro, se o vidro tem câmera ou não.

O site organiza isso antes da conversa começar. O cliente escolhe os produtos, e a mensagem
chega pronta para o vendedor:

```text
Olá! Montei um kit de troca de para-brisa e quero cotar:
• VENT005 - Ventosa de alumínio
• ADES002 - PU sachê
```

## Por dentro do site

### Vitrine de vidros

Para-brisas e vigias separados entre raros e mais vendidos. O visitante escolhe o carro e a
mensagem já sai com o modelo e o pedido de ano e chassi.

### Monte seu kit

Os produtos seguem a ordem real do serviço: remover, movimentar, preparar, colar e finalizar.
A seleção fica salva no navegador, então dá para sair e voltar sem perder a lista.

<img src="docs/kit.webp" alt="Seção Monte seu kit com quatro produtos selecionados" width="100%">

### Catálogo com 75 códigos

Busca por nome ou código, que ignora acentos, e filtro por categoria. Cada produto pode ir para a
lista do pedido ou direto para o WhatsApp. Também há uma versão em PDF para baixar.

<img src="docs/catalogo.webp" alt="Catálogo filtrado pela palavra ventosa" width="100%">

### No celular

<img src="docs/celular.webp" alt="Página inicial, kit e catálogo em telas de celular" width="100%">

### O para-brisa da abertura

O vidro é um SVG, e o cordão de cola é desenhado em volta dele como na oficina. No computador a
animação roda sozinha; no celular, acompanha a rolagem. Clique no vidro para ver de novo.

## Decisões técnicas

| Escolha | Motivo |
| :-- | :-- |
| **Sem framework e sem build** | São duas páginas de conteúdo. Qualquer pessoa abre o `index.html` e edita. |
| **Pedido pelo WhatsApp, sem back-end** | É onde a loja já vende. Não há servidor para manter nem dados de cliente para guardar. |
| **Produtos do kit em um só bloco** | Para incluir um item, basta uma linha no `CONFIG` e uma foto com o nome do código. |
| **`localStorage` com proteção de erro** | Se o navegador bloquear o armazenamento, o site continua funcionando. |
| **`IntersectionObserver` no botão flutuante** | O botão some quando já existe outro de WhatsApp na tela. |
| **Acessibilidade** | Foco visível, atalho para o conteúdo, menu que fecha com Esc e respeito a `prefers-reduced-motion`. |

## Cores

As cores ficam em variáveis no começo do `css/style.css`. Títulos em Montserrat, textos em Open Sans.

<img src="docs/paleta.svg" alt="Paleta: noite, azul, verde, menta, coral e gelo" width="100%">

## Rodar no computador

```bash
git clone https://github.com/RicParolin/safetyfix-landing.git
cd safetyfix-landing
```

Abra o `index.html` no navegador. Não precisa instalar nada.

```text
index.html      página principal
css/            estilos, divididos em seções numeradas
js/             kit, formulário, menu e animação do para-brisa
catalogo/       catálogo online e PDF
img/            fotos dos produtos e logo
docs/           imagens deste README e guia de manutenção
```

Para trocar telefone, textos ou produtos, veja o [guia de manutenção](docs/MANUTENCAO.md).

---

<p align="center">
  <b>Ricardo Parolin</b><br>
  <a href="https://www.linkedin.com/in/ricardo-parolin/">LinkedIn</a> ·
  <a href="https://github.com/RicParolin">GitHub</a>
</p>

<p align="center"><sub>Marca, logo e fotos dos produtos pertencem à SafetyFix.</sub></p>
