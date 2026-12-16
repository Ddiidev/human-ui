// The brief and presentation are shared. Each app keeps its own content and state.
(() => {
  const editions = {
    orbita: [
      {
        slug: 'cosmos',
        name: 'Cosmos',
        colors: '080A15 F6F5FF FFBE86 262837',
        type: 'Segoe UI',
        intent:
          'A esfera ocupa a esquerda. O peso médio do nome deixa a luz do planeta definir a hierarquia.',
        motion: 'O planeta surge de longe. A textura gira sobre o globo e os dados sobem ao mudar de mundo.',
      },
      {
        slug: 'atlas',
        name: 'Atlas',
        colors: 'F6EEDC 292441 AB4127 E9CCAC',
        type: 'Georgia e Arial',
        intent:
          'Nome em itálico, escala de observação e gravura à direita lembram um atlas impresso. Os valores seguem a margem da página.',
        motion: 'O disco desliza pelo eixo horizontal e os dados aparecem como uma folha virada.',
      },
      {
        slug: 'radar',
        name: 'Radar',
        colors: '041D24 83FDD2 D4FFF1 17535A',
        type: 'Bahnschrift e Consolas',
        intent:
          'A imagem central cruza anéis concêntricos. À esquerda fica a descrição e à direita, uma coluna de medições.',
        motion: 'Os anéis se abrem do centro e a mudança de planeta dispara um pulso no visor.',
      },
    ],
    fornalha: [
      {
        slug: 'casa',
        name: 'Casa',
        colors: 'FFCF35 AB210C 3E160E FFF9E9',
        type: 'Arial Black e Georgia',
        intent:
          'A pizza ocupa o campo amarelo. O título pesado e a assinatura em itálico separam sabor e marca.',
        motion: 'A pizza gira e muda de escala com o tamanho. O preço reage à quantidade.',
      },
      {
        slug: 'brasa',
        name: 'Brasa',
        colors: '201412 FF8646 FFF0D4 552B20',
        type: 'Georgia e Segoe UI',
        intent:
          'O cardápio começa à esquerda e a luz do forno contorna o produto à direita. O preço acompanha a escolha.',
        motion: 'O brilho se expande atrás da massa e o botão responde como uma brasa acesa.',
      },
      {
        slug: 'festa',
        name: 'Festa',
        colors: 'F8C8D2 113E35 FFF4C9 E53733',
        type: 'Impact e Trebuchet MS',
        intent:
          'O título alto funciona como letreiro. A pizza ocupa o centro e o pedido fica em uma comanda destacada.',
        motion: 'O selo salta sobre a pizza e a comanda entra de baixo. Os tamanhos sobem ao receber foco.',
      },
    ],
    broto: [
      {
        slug: 'horta',
        name: 'Horta',
        colors: 'F7F6EC 103E34 E2FB78 F9D998',
        type: 'Segoe UI e Georgia',
        intent:
          'O vaso acompanha a leitura. A faixa translúcida permite identificar horas fora do intervalo ideal.',
        motion: 'As folhas se abrem ao escolher um canteiro. O marcador acompanha cada hora.',
      },
      {
        slug: 'flora',
        name: 'Flora',
        colors: 'F6EBDD 692842 B34A49 D4BAA2',
        type: 'Georgia e Trebuchet MS',
        intent:
          'O nome botânico ganha uma prancha à direita. A linha vinho sobre papel claro ocupa o primeiro plano.',
        motion: 'A planta desliza para a margem e o traçado aparece da esquerda para a direita.',
      },
      {
        slug: 'sinal',
        name: 'Sinal',
        colors: '10172E 79F2FF F2FAFF 263353',
        type: 'Bahnschrift e Consolas',
        intent:
          'Uma faixa reúne o canteiro e a última medição. As barras isolam as treze leituras e o valor consultado aparece ao lado.',
        motion:
          'As barras crescem a partir da base quando muda o canteiro. A hora selecionada fica iluminada.',
      },
    ],
    trama: [
      {
        slug: 'oficina',
        name: 'Oficina',
        colors: 'FBF2E1 1647AD FF6B48 FFBD26',
        type: 'Georgia e Segoe UI',
        intent: 'Os azulejos se juntam sem molduras. A serifa do nome contrasta com a geometria da estampa.',
        motion: 'As peças chegam em sequência e cada toque gira o desenho por um quarto de volta.',
      },
      {
        slug: 'argila',
        name: 'Argila',
        colors: 'EBDAC2 763627 386353 FBF2DC',
        type: 'Palatino Linotype e Trebuchet MS',
        intent:
          'As ferramentas ficam à esquerda e a estampa ganha um passe-partout. O título em itálico lembra um catálogo de cerâmica.',
        motion: 'A moldura se acomoda sobre o fundo. Cada peça gira com desaceleração longa.',
      },
      {
        slug: 'pixel',
        name: 'Pixel',
        colors: '18132E B9A2FF E5FF68 FA80C5',
        type: 'Bahnschrift e Consolas',
        intent:
          'Paleta e formas ocupam lados opostos da matriz. O alto contraste separa a bancada do desenho.',
        motion:
          'A matriz aparece do centro para fora. Cada giro avança em passos curtos como um quadro de animação.',
      },
    ],
    cume: [
      {
        slug: 'serra',
        name: 'Serra',
        colors: '102322 D3F953 FFFDF1 678E60',
        type: 'Georgia e Segoe UI',
        intent: 'A encosta escura sustenta o título. A figura humana à direita revela a escala do vale.',
        motion: 'A paisagem se aproxima na abertura e acompanha a passagem para o perfil.',
      },
      {
        slug: 'postal',
        name: 'Postal',
        colors: 'F6ECD7 953521 292E21 EAAF61',
        type: 'Georgia e Trebuchet MS',
        intent:
          'A foto se inclina como um cartão sobre papel. Título, carimbo e ficha do trajeto dividem a página.',
        motion: 'O cartão pousa em diagonal e as medidas entram pela margem do papel.',
      },
      {
        slug: 'campo',
        name: 'Campo',
        colors: '112B64 C1EBFF FFCE4E F6F9FF',
        type: 'Impact e Consolas',
        intent:
          'A faixa panorâmica e a grade azul servem de referência espacial. Letras estreitas deixam as medidas em destaque.',
        motion: 'A janela da paisagem se abre na horizontal e a linha de altitude se desenha ao entrar.',
      },
    ],
    batuque: [
      {
        slug: 'palco',
        name: 'Palco',
        colors: '17111C F56AA8 C5ED62 946CFF',
        type: 'Segoe UI',
        intent: 'Cores distintas identificam as quatro linhas. As colunas mantêm os oito passos alinhados.',
        motion:
          'O passo atual acende em todas as linhas. Os blocos respondem ao toque e o visor segue o ritmo.',
      },
      {
        slug: 'fita',
        name: 'Fita',
        colors: 'F1E6CF 203A3D D74924 E8B34F',
        type: 'Impact e Consolas',
        intent:
          'Uma caixa de marfim abriga os botões com relevo. O transporte ocupa uma coluna própria ao lado da grade.',
        motion: 'Cada tecla afunda na ativação. O marcador se move de um passo ao próximo no visor.',
      },
      {
        slug: 'clube',
        name: 'Clube',
        colors: '160D31 CFFF50 F78BBB 8E86FA',
        type: 'Bahnschrift e Arial Black',
        intent:
          'O tempo desce em oito linhas. As quatro colunas de instrumentos permitem ler a sequência como uma pista vertical.',
        motion: 'A luz percorre as linhas de cima para baixo e os blocos ativos pulsam no tempo.',
      },
    ],
  };
  const project = document.currentScript.dataset.project;
  const options = editions[project];
  const root = document.documentElement;
  const nav = document.createElement('nav');
  nav.id = 'directions';
  nav.setAttribute('aria-label', 'Direção de arte');
  nav.innerHTML =
    '<span>Direção de arte</span><div></div><button type="button" id="art-info" aria-haspopup="dialog" aria-label="Guia visual"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 17v-6m0-3V6.5"/></svg><span>Guia visual</span></button>';
  const guide = document.createElement('dialog');
  guide.id = 'art-guide';
  guide.setAttribute('aria-labelledby', 'art-title');
  guide.innerHTML =
    '<div><strong>Direção de arte</strong><button type="button" aria-label="Fechar guia" id="art-close">×</button></div><h2 id="art-title"></h2><p id="art-intent"></p><h3>Paleta</h3><div id="art-palette"></div><h3>Tipografia</h3><p id="art-type"></p><h3>Movimento</h3><p id="art-motion"></p><button type="button" id="art-pause"></button>';
  document.body.prepend(nav);
  document.body.append(guide);
  const get = (id) => document.getElementById(id);
  const key = 'human-ui-gallery-paused';
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  let paused = false;
  let active;
  const title = document.title;
  const pause = get('art-pause');
  function sync() {
    root.dataset.motion = paused || reduce.matches ? 'off' : 'on';
    pause.disabled = reduce.matches;
    pause.textContent = reduce.matches
      ? 'Movimento reduzido no sistema'
      : paused
        ? 'Ativar efeitos'
        : 'Pausar efeitos';
  }
  function readPreference() {
    try {
      paused = localStorage.getItem(key) === 'true';
    } catch {}
    sync();
  }
  readPreference();
  reduce.addEventListener('change', sync);
  addEventListener('pageshow', readPreference);
  pause.onclick = () => {
    paused = !paused;
    try {
      localStorage.setItem(key, String(paused));
    } catch {}
    sync();
    document.dispatchEvent(new Event('effectschange'));
  };
  get('art-info').onclick = () => guide.showModal();
  get('art-close').onclick = () => guide.close();
  function choose(option, write = false) {
    if (active === option) return;
    const switching = !!active;
    active = option;
    root.dataset.edition = option.slug;
    document.title = title + ' · ' + option.name;
    for (const control of nav.querySelectorAll('[data-edition]')) {
      control.setAttribute('aria-pressed', control.dataset.edition === option.slug);
    }
    get('art-title').textContent = option.name;
    get('art-intent').textContent = option.intent;
    get('art-type').textContent = option.type;
    get('art-motion').textContent = option.motion;
    get('art-palette').replaceChildren(
      ...option.colors.split(' ').map((hex) => {
        const swatch = document.createElement('span');
        swatch.style.setProperty('--swatch', '#' + hex);
        swatch.textContent = '#' + hex;
        return swatch;
      }),
    );
    if (project === 'cume') {
      for (const link of document.querySelectorAll('a[href]')) {
        const file = link.getAttribute('href').split('#')[0];
        if (['index.html', 'perfil.html'].includes(file))
          link.setAttribute('href', file + (option === options[0] ? '' : '#' + option.slug));
      }
    }
    if (write) {
      try {
        history.replaceState(null, '', '#' + option.slug);
      } catch {}
    }
    if (switching) {
      document.dispatchEvent(new CustomEvent('directionchange', { detail: option.slug }));
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }
  for (const option of options) {
    const button = document.createElement('button');
    button.id = 'style-' + option.slug;
    button.type = 'button';
    button.dataset.edition = option.slug;
    button.textContent = option.name;
    button.onclick = () => choose(option, true);
    nav.querySelector('div').append(button);
  }
  function fromHash() {
    choose(options.find((o) => o.slug === location.hash.slice(1)) || options[0]);
  }
  fromHash();
  addEventListener('hashchange', () => {
    if (location.hash !== '#main') fromHash();
  });
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((items) => {
      for (const { target, isIntersecting } of items) {
        if (!isIntersecting) continue;
        observer.unobserve(target);
        if (!target.matches(':focus-within') && root.dataset.motion === 'on') target.classList.add('arrive');
      }
    });
    for (const el of document.querySelectorAll(
      'main .actions,main .controls,main form,main .facts,main dl,main .history,main .plot,main .hint',
    )) {
      if (el.getBoundingClientRect().top >= innerHeight) observer.observe(el);
    }
  }
})();
