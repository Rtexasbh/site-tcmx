{
  // Número do WhatsApp do escritório (DDI + DDD + número, só dígitos).
  // Para trocar, altere apenas esta linha.
  const WHATSAPP = '5531984003312';
  const fmt = n => `(${n.slice(2, 4)}) ${n.slice(4, 9)}-${n.slice(9)}`;
  const waLink = txt => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(txt)}`;

  document.querySelectorAll('.wa-num').forEach(e => e.textContent = fmt(WHATSAPP));
  document.querySelectorAll('[data-wa]').forEach(a => {
    a.href = waLink(a.dataset.wa);
    a.target = '_blank';
    a.rel = 'noopener';
  });
  const ano = document.getElementById('ano');
  if (ano) ano.textContent = new Date().getFullYear();

  // Compartilhar boletins e artigos
  const pagina = document.querySelector('link[rel=canonical]')?.href || location.href.split('#')[0];
  document.querySelectorAll('[data-share=wa]').forEach(a => {
    a.href = `https://wa.me/?text=${encodeURIComponent(document.querySelector('h1').textContent + '\n' + pagina)}`;
    a.target = '_blank';
    a.rel = 'noopener';
  });
  document.querySelectorAll('[data-share=copiar]').forEach(b => b.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(pagina); b.textContent = 'Link copiado'; }
    catch { b.textContent = 'Não foi possível copiar'; }
    setTimeout(() => b.textContent = 'Copiar link', 2500);
  }));

  // Menu no celular
  const menu = document.getElementById('menu'), nav = document.getElementById('nav');
  if (menu) {
    menu.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      menu.setAttribute('aria-expanded', open);
      menu.textContent = open ? '✕' : '☰';
    });
    nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
      nav.classList.remove('open'); menu.textContent = '☰'; menu.setAttribute('aria-expanded', false);
    }));
  }

  // Áreas de atuação
  const ic = {
    trib: '<path d="M4 4h16v16H4z"/><path d="M8 9h8M8 13h8M8 17h5"/>',
    prev: '<path d="M12 21s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 5.5-7 10-7 10z"/>',
    civ: '<path d="M12 3v18M5 7h14M5 7l-3 7a4 4 0 0 0 6 0zM19 7l-3 7a4 4 0 0 0 6 0z"/>',
    fam: '<path d="M3 11 12 4l9 7v9H3z"/><path d="M9 20v-6h6v6"/>',
    adm: '<path d="M3 21h18M5 21V10M19 21V10M9 21V10M15 21V10M2 10 12 3l10 7z"/>',
    emp: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18"/>'
  };
  const areas = [
    ['Tributário', 'trib', ['Execuções fiscais', 'Isenções tributárias', 'Recuperação de tributos', 'Planejamento tributário', 'Simples Nacional', 'Consultivo e preventivo']],
    ['Previdenciário', 'prev', ['Benefícios', 'Aposentadoria', 'Pensão', 'Planejamento', 'Recursos administrativos', 'Contencioso']],
    ['Cível', 'civ', ['Contratos', 'Condomínio', 'Despejo', 'Imobiliário', 'Direito à saúde', 'Cobranças']],
    ['Família e Sucessões', 'fam', ['Holding familiar', 'Planejamento sucessório', 'Inventário', 'Divórcio', 'Alimentos', 'União estável']],
    ['Administrativo', 'adm', ['Servidor público', 'Concurso público', 'Licitação', 'Consultoria']],
    ['Empresarial', 'emp', ['Estruturação societária', 'Registro de marca', 'Solução de conflitos', 'Planejamento']]
  ];
  const slug = {"Tributário": "tributario", "Previdenciário": "previdenciario", "Cível": "civel", "Família e Sucessões": "familia-e-sucessoes", "Administrativo": "administrativo", "Empresarial": "empresarial"};
  const box = document.getElementById('areas');
  if (box) box.innerHTML = areas.map(([t, k, l]) => `
    <div class="area">
      <div class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${ic[k]}</svg></div>
      <h3>${t}</h3>
      <ul>${l.map(x => `<li>${x}</li>`).join('')}</ul>
      <a class="saiba" href="areas/${slug[t]}.html">Saiba mais →</a>
    </div>`).join('');

  const sel = document.getElementById('assunto');
  if (sel) sel.innerHTML = ['Selecione', ...areas.map(a => a[0]), 'Outro assunto'].map(x => `<option>${x}</option>`).join('');

  // Painel de destaques
  const track = document.getElementById('track');
  if (track) {
    const slides = [...track.children], dots = document.getElementById('dots');
    dots.innerHTML = slides.map((_, i) => `<button aria-label="Destaque ${i + 1}"></button>`).join('');
    const db = [...dots.children];
    let cur = 0, timer;
    const go = i => { cur = (i + slides.length) % slides.length; track.scrollTo({ left: cur * track.clientWidth, behavior: 'smooth' }); };
    const mark = () => { cur = Math.round(track.scrollLeft / track.clientWidth); db.forEach((d, i) => d.classList.toggle('on', i === cur)); };
    const auto = () => { clearInterval(timer); if (!matchMedia('(prefers-reduced-motion: reduce)').matches) timer = setInterval(() => go(cur + 1), 7000); };
    track.addEventListener('scroll', () => requestAnimationFrame(mark));
    document.getElementById('prev').onclick = () => { go(cur - 1); auto(); };
    document.getElementById('next').onclick = () => { go(cur + 1); auto(); };
    db.forEach((d, i) => d.onclick = () => { go(i); auto(); });
    track.addEventListener('pointerdown', () => clearInterval(timer));
    document.addEventListener('keydown', e => {
      if (e.target.closest('input,textarea,select')) return;
      if (e.key === 'ArrowLeft') { go(cur - 1); auto(); }
      if (e.key === 'ArrowRight') { go(cur + 1); auto(); }
    });
    addEventListener('resize', () => track.scrollTo({ left: cur * track.clientWidth }));
    mark(); auto();
  }

  // Formulário: monta a mensagem e abre o WhatsApp
  const form = document.getElementById('form');
  if (form) form.addEventListener('submit', e => {
    e.preventDefault();
    const v = id => document.getElementById(id).value.trim();
    const assunto = v('assunto') === 'Selecione' ? '' : v('assunto');
    const txt = `Olá! Meu nome é ${v('nome')}.` + (assunto ? `\nAssunto: ${assunto}` : '') + (v('tel') ? `\nTelefone: ${v('tel')}` : '') + `\n\n${v('msg')}`;
    window.open(waLink(txt), '_blank', 'noopener') || (location.href = waLink(txt));
    form.reset();
  });
}

// Entrada suave das seções ao rolar
(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
  const els = document.querySelectorAll('section .wrap > *, .post, .area');
  document.documentElement.classList.add('js-reveal');
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
  els.forEach(el => io.observe(el));
})();
