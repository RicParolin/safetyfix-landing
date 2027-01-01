/* =====================================================================
   SafetyFix - Script da landing page (JavaScript puro)
   ---------------------------------------------------------------------
   Índice
    1. CONFIGURAÇÃO  <- o que você mais vai editar
    2. Funções de apoio
    3. Links do WhatsApp
    4. Cabeçalho, menu e barra de progresso
    5. Para-brisa: aplicação do cordão de PU
    6. Monte seu kit
    7. Formulário de cotação de vidro
    8. Perguntas frequentes
    9. Botão flutuante do WhatsApp
   10. Efeitos de mouse
   ===================================================================== */

(function () {
  'use strict';

  /* 1. CONFIGURAÇÃO ------------------------------------------------- */
  const CONFIG = {
    // Número que recebe os pedidos: 55 + DDD + número, só dígitos
    whatsapp: '5511992816857',
    // Como o número aparece escrito na página
    numeroVisivel: '(11) 99281-6857',

    // Etapas do "Monte seu kit".
    // Para incluir um item: ['CÓDIGO', 'Nome'] e a foto em img/CÓDIGO.webp
    kit: [
      {
        etapa: 'Remover',
        itens: [
          ['FCRK001', 'Faca RK Premium'],
          ['FCRK002', 'Lâmina RK média'],
          ['PERF002', 'Perfurador de cola'],
          ['ARA001', 'Arame quadrado 50 m'],
          ['ARA002', 'Arame trançado 50 m'],
          ['MAN001', 'Manípulo e puxador'],
          ['ESP002', 'Espátula 25 mm']
        ]
      },
      {
        etapa: 'Movimentar e apoiar',
        itens: [
          ['VENT005', 'Ventosa de alumínio'],
          ['VENT001', 'Ventosa dupla'],
          ['CAV001', 'Cavalete'],
          ['PALIT001', 'Paleteiro dobrável']
        ]
      },
      {
        etapa: 'Preparar',
        itens: [
          ['PRIM002', 'Betaprime'],
          ['PRIM001', 'Primer'],
          ['APLIC005', 'Cotonete aplicador'],
          ['ESP003', 'Espátula plástica']
        ]
      },
      {
        etapa: 'Colar',
        itens: [
          ['ADES002', 'PU sachê'],
          ['ADES003', 'PU tubo 400 g'],
          ['APLIC002', 'Aplicador de sachê'],
          ['APLIC003', 'Aplicador a bateria']
        ]
      },
      {
        etapa: 'Proteger e finalizar',
        itens: [
          ['FILM002', 'Filme de proteção'],
          ['FITA002', 'Fita crepe fina'],
          ['ADES006', 'Cola de retrovisor']
        ]
      }
    ]
  };

  /* 2. Funções de apoio --------------------------------------------- */
  const $ = (seletor) => document.querySelector(seletor);
  const $$ = (seletor) => Array.from(document.querySelectorAll(seletor));
  const semMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  document.documentElement.classList.add('js');

  function linkWhatsApp(mensagem) {
    return 'https://wa.me/' + CONFIG.whatsapp + '?text=' + encodeURIComponent(mensagem);
  }

  // Guarda dados no navegador do visitante (se o navegador permitir)
  function ler(chave, padrao) {
    try {
      return JSON.parse(localStorage.getItem(chave)) || padrao;
    } catch (erro) {
      return padrao;
    }
  }

  function guardar(chave, valor) {
    try {
      localStorage.setItem(chave, JSON.stringify(valor));
    } catch (erro) {
      /* navegação privada: segue sem guardar */
    }
  }

  function abrirEmNovaAba(link) {
    link.target = '_blank';
    link.rel = 'noopener';
  }

  /* 3. Links do WhatsApp -------------------------------------------- */
  // Todo elemento com data-wa="mensagem" recebe o link pronto
  $$('[data-wa]').forEach((link) => {
    link.href = linkWhatsApp(link.dataset.wa);
    abrirEmNovaAba(link);
  });

  $$('[data-numero]').forEach((elemento) => {
    elemento.textContent = CONFIG.numeroVisivel;
  });

  $('#ano').textContent = Math.max(new Date().getFullYear(), 2027);

  /* 4. Cabeçalho, menu e barra de progresso ------------------------- */
  const topo = $('#topo');
  const barra = $('#progresso');
  const menu = $('#menu');
  const hamburguer = $('#hamburguer');

  function abrirMenu(abrir) {
    menu.classList.toggle('aberto', abrir);
    hamburguer.setAttribute('aria-expanded', String(abrir));
    hamburguer.setAttribute('aria-label', abrir ? 'Fechar menu' : 'Abrir menu');
  }

  hamburguer.addEventListener('click', () => abrirMenu(!menu.classList.contains('aberto')));
  menu.addEventListener('click', (evento) => {
    if (evento.target.closest('a')) abrirMenu(false);
  });
  // toque fora do menu ou tecla Esc fecham a gaveta
  document.addEventListener('click', (evento) => {
    if (!evento.target.closest('#topo')) abrirMenu(false);
  });
  document.addEventListener('keydown', (evento) => {
    if (evento.key !== 'Escape' || !menu.classList.contains('aberto')) return;
    abrirMenu(false);
    hamburguer.focus();
  });

  /* 5. Para-brisa: aplicação do cordão de PU ------------------------ */
  const vitrine = $('#vitrine');
  const vidro = $('#vidroHero');
  const cordao = $('#cordao');
  const brilhoCordao = $('#cordaoBrilho');
  const bico = $('#bico');
  const aviso = $('#avisoPu span');
  const avisoIcone = $('#avisoPu use');
  const comprimento = cordao.getTotalLength();
  let aplicando = false;
  let seguindoRolagem = false;
  let avanco = 0;

  // desenha o cordão até a fração indicada (0 = nada, 1 = completo)
  function desenharCordao(fracao) {
    const ponto = cordao.getPointAtLength(comprimento * fracao);
    cordao.style.strokeDashoffset = comprimento * (1 - fracao);
    brilhoCordao.style.strokeDashoffset = comprimento * (1 - fracao);
    bico.setAttribute('cx', ponto.x);
    bico.setAttribute('cy', ponto.y);
  }

  function prepararCordao() {
    [cordao, brilhoCordao].forEach((linha) => {
      linha.style.strokeDasharray = comprimento;
    });
    desenharCordao(0);
    vitrine.classList.remove('pronta');
  }

  function concluirCordao() {
    vitrine.classList.remove('aplicando', 'espera');
    aviso.textContent = 'Cordão de PU aplicado';
    avisoIcone.setAttribute('href', '#i-check');
    vitrine.classList.add('pronta');
    aplicando = false;
    seguindoRolagem = false;
  }

  // aplicação automática, em 2,6 segundos
  function aplicarSozinho() {
    if (semMovimento || aplicando) return;
    aplicando = true;
    seguindoRolagem = false;
    prepararCordao();
    vitrine.classList.remove('espera');
    vitrine.classList.add('aplicando');
    let inicio = null;

    function quadro(agora) {
      if (inicio === null) inicio = agora;
      const t = Math.min((agora - inicio) / 2600, 1);
      desenharCordao(t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
      if (t < 1) requestAnimationFrame(quadro);
      else concluirCordao();
    }

    requestAnimationFrame(quadro);
  }

  // aplicação conforme a rolagem (quando o vidro começa fora da tela)
  function seguirRolagem() {
    const caixa = vidro.getBoundingClientRect();
    const topoNaPagina = caixa.top + window.scrollY;
    // completa quando o vidro inteiro está confortavelmente à vista
    const fim = Math.max(topoNaPagina + caixa.height - window.innerHeight * 0.72, 120);
    const atual = Math.min(window.scrollY / fim, 1);
    if (atual <= avanco) return; // o cordão aplicado não "volta"

    avanco = atual;
    vitrine.classList.remove('espera');
    vitrine.classList.add('aplicando');
    desenharCordao(avanco);
    if (avanco === 1) concluirCordao();
  }

  if (!semMovimento) {
    const visivelAoAbrir = vidro.getBoundingClientRect().top < window.innerHeight * 0.5;

    if (visivelAoAbrir) {
      aplicarSozinho();
    } else {
      seguindoRolagem = true;
      prepararCordao();
      aviso.textContent = 'Role e veja o PU ser aplicado';
      avisoIcone.setAttribute('href', '#i-seta');
      vitrine.classList.add('espera');
    }
  }

  vidro.addEventListener('click', aplicarSozinho); // tocar no vidro repete

  /* Rolagem: barra de progresso, sombra do topo e cordão */
  let aguardando = false;

  function aoRolar() {
    const total = document.documentElement.scrollHeight - window.innerHeight;
    barra.style.transform = 'scaleX(' + (total > 0 ? window.scrollY / total : 0) + ')';
    topo.classList.toggle('rolou', window.scrollY > 10);
    if (seguindoRolagem) seguirRolagem();
    aguardando = false;
  }

  window.addEventListener('scroll', () => {
    if (aguardando) return;
    aguardando = true;
    requestAnimationFrame(aoRolar);
  }, { passive: true });
  aoRolar();

  /* 6. Monte seu kit ------------------------------------------------ */
  const etapas = $('#etapas');
  const limpar = $('#kitLimpar');
  const nomes = {};
  let kit = ler('sf-kit', []);

  CONFIG.kit.forEach((grupo) => {
    const bloco = document.createElement('div');
    bloco.className = 'etapa';
    bloco.innerHTML = '<h3>' + grupo.etapa + '</h3><div class="etapa__itens"></div>';

    grupo.itens.forEach(([codigo, nome]) => {
      nomes[codigo] = nome;
      const botao = document.createElement('button');
      botao.type = 'button';
      botao.className = 'item';
      botao.dataset.codigo = codigo;
      botao.innerHTML =
        '<img src="img/' + codigo + '.webp" alt="" width="122" height="72" loading="lazy">' +
        '<span>' + nome + '</span>' +
        '<b translate="no">' + codigo + '</b>' +
        '<svg class="item__marca" aria-hidden="true"><use href="#i-check"></use></svg>';
      bloco.lastElementChild.appendChild(botao);
    });

    etapas.appendChild(bloco);
  });

  function atualizarKit() {
    kit = kit.filter((codigo) => nomes[codigo]);

    $$('.item').forEach((botao) => {
      botao.setAttribute('aria-pressed', String(kit.includes(botao.dataset.codigo)));
    });

    $('#kitTotal').textContent = kit.length;
    $('#kitTexto').textContent = kit.length === 1 ? 'item no kit' : 'itens no kit';
    $('#kitLista').textContent = kit.length ? kit.join(', ') : 'Toque nos produtos para montar a lista.';
    limpar.disabled = kit.length === 0;
    $('#kitResumo').classList.toggle('ativo', kit.length > 0);

    const lista = kit.map((codigo) => '• ' + codigo + ' - ' + nomes[codigo]).join('\n');
    const enviar = $('#kitEnviar');
    enviar.href = linkWhatsApp(
      kit.length
        ? 'Olá! Montei um kit de troca de para-brisa e quero cotar:\n' + lista
        : 'Olá! Quero montar um kit de troca de para-brisa.'
    );
    abrirEmNovaAba(enviar);
    guardar('sf-kit', kit);
  }

  etapas.addEventListener('click', (evento) => {
    const botao = evento.target.closest('.item');
    if (!botao) return;
    const codigo = botao.dataset.codigo;
    kit = kit.includes(codigo) ? kit.filter((c) => c !== codigo) : kit.concat(codigo);
    atualizarKit();
  });

  limpar.addEventListener('click', () => {
    kit = [];
    atualizarKit();
  });

  atualizarKit();

  /* 7. Formulário de cotação de vidro ------------------------------- */
  const formulario = $('#formVidro');
  const campos = ['v-modelo', 'v-chassi', 'v-camera'];
  const salvo = ler('sf-vidro', {});

  const valor = (id) => document.getElementById(id).value.trim();

  campos.forEach((id) => {
    const campo = document.getElementById(id);
    if (salvo[id]) campo.value = salvo[id];
    campo.addEventListener('input', () => {
      guardar('sf-vidro', Object.fromEntries(campos.map((c) => [c, valor(c)])));
    });
  });

  // Enviar (botão ou tecla Enter): abre o WhatsApp só com o que foi preenchido
  formulario.addEventListener('submit', (evento) => {
    evento.preventDefault();
    const modelo = valor('v-modelo');
    const chassi = valor('v-chassi').toUpperCase();
    const linhas = ['Olá! Quero cotar um vidro.'];
    if (modelo) linhas.push('Modelo, ano e versão: ' + modelo);
    if (chassi) linhas.push('Chassi: ' + chassi);
    linhas.push('Câmera ou sensor: ' + valor('v-camera'));

    const endereco = linkWhatsApp(linhas.join('\n'));
    const aba = window.open(endereco, '_blank');
    if (aba) aba.opener = null;
    else window.location.href = endereco; // navegador bloqueou a nova aba
  });

  /* 8. Perguntas frequentes ----------------------------------------- */
  $$('.faq__item button').forEach((botao) => {
    botao.addEventListener('click', () => {
      const item = botao.closest('.faq__item');
      const abrir = !item.classList.contains('aberto');
      item.classList.toggle('aberto', abrir);
      botao.setAttribute('aria-expanded', String(abrir));
    });
  });

  /* 9. Botão flutuante do WhatsApp ---------------------------------- */
  // Some quando já existe um botão de WhatsApp (ou o formulário) na tela
  const flutuante = $('#flutuante');

  if ('IntersectionObserver' in window) {
    const aVista = new Set();
    const observador = new IntersectionObserver((entradas) => {
      entradas.forEach((entrada) => {
        if (entrada.isIntersecting) aVista.add(entrada.target);
        else aVista.delete(entrada.target);
      });
      flutuante.classList.toggle('oculto', aVista.size > 0);
    }, { rootMargin: '-72px 0px 0px 0px' }); // ignora o que está atrás do cabeçalho

    ['.hero__botoes', '#formVidro', '#kit', '.final', '.rodape'].forEach((seletor) => {
      observador.observe($(seletor));
    });
  } else {
    flutuante.classList.remove('oculto');
  }

  /* 10. Efeitos de mouse (só em computador) ------------------------- */
  if (!semMovimento && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    // peças do topo acompanham o mouse em profundidades diferentes
    const pecas = $$('.peca');
    $('#inicio').addEventListener('mousemove', (evento) => {
      const x = evento.clientX / window.innerWidth - 0.5;
      const y = evento.clientY / window.innerHeight - 0.5;
      pecas.forEach((peca) => {
        const profundidade = Number(peca.dataset.profundidade);
        peca.style.setProperty('--mx', (x * profundidade).toFixed(1) + 'px');
        peca.style.setProperty('--my', (y * profundidade).toFixed(1) + 'px');
      });
    });
  }
})();
