/* =========================================================
   Поздравление с Днём матери
   Все тексты меняются здесь, в CONFIG ↓
   ========================================================= */
const CONFIG = {
  momName: 'Мамочка',                 // как обращаться к маме
  from: 'Твой сын Амир',              // подпись в письме
  date: '29 ноября',                  // дата праздника

  heroText: 'Сегодня весь мир говорит тебе «спасибо». А я — громче всех.',

  cards: [
    { icon: '🌷', title: 'Нежность', text: 'Твои руки — самое тёплое место на свете.', c1: '#fde2e6', c2: '#f6b9c6' },
    { icon: '☀️', title: 'Свет',     text: 'С тобой даже самый пасмурный день становится солнечным.', c1: '#fff1d6', c2: '#f9cf9a' },
    { icon: '🏡', title: 'Дом',      text: 'Дом — это не стены. Дом — это там, где ты.', c1: '#e9f3e4', c2: '#c4dfb6' },
    { icon: '🍰', title: 'Забота',   text: 'Никто не готовит так, как ты. И никто не заботится так, как ты.', c1: '#fde8dc', c2: '#f5c0a8' },
    { icon: '🌙', title: 'Терпение', text: 'Спасибо за все бессонные ночи и за каждое «я в тебя верю».', c1: '#e9e4f6', c2: '#c8bdea' },
    { icon: '💐', title: 'Красота',  text: 'Ты самая красивая — и снаружи, и внутри.', c1: '#fce0ea', c2: '#ef9fb8' }
  ],

  wishes: [
    'Крепкого здоровья — чтобы сил хватало на всё, что ты любишь.',
    'Чтобы каждое утро начиналось с хорошего настроения и вкусного кофе.',
    'Спокойствия в душе и тишины, когда она тебе нужна.',
    'Больше времени для себя — и никаких угрызений совести за это.',
    'Путешествий, о которых ты давно мечтала.',
    'Чтобы рядом всегда были люди, которые тебя ценят.',
    'Тёплых вечеров, долгих разговоров и смеха до слёз.',
    'Чтобы все твои переживания оказывались напрасными.',
    'Цветов просто так — без всякого повода.',
    'Чтобы ты гордилась мной так же, как я горжусь тобой.',
    'Лёгкости — в делах, в мыслях и на сердце.',
    'Исполнения желаний — даже тех, что ты никому не говорила.',
    'Чтобы годы приносили мудрость, а не морщинки.',
    'Счастья. Простого, настоящего, каждый день.'
  ],

  reasons: [
    'За улыбку, которая лечит лучше любых лекарств',
    'За то, что всегда выслушаешь и поймёшь',
    'За мудрые советы — даже те, что я понял не сразу',
    'За смех и разговоры на кухне по вечерам',
    'За то, что умеешь прощать',
    'За то, что научила меня быть сильным',
    'За то, что верила в меня, даже когда я сам не верил',
    'За самые вкусные блюда на свете',
    'Просто за то, что ты — моя мама ❤'
  ],

  letter:
`Сегодня хочу сказать тебе то, что редко говорю вслух.
Спасибо за каждое утро, за каждый ужин, за терпение и за то, что ты всегда была рядом.
Всё лучшее, что во мне есть, — от тебя.
Я знаю, сколько сил ты отдала нашей семье. Теперь мне очень хочется, чтобы у тебя было больше времени для себя: для отдыха, радости и всего, что ты любишь.
Береги себя. Я тебя очень люблю.`
};

(() => {
  'use strict';
  const $  = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const rand = (a, b) => a + Math.random() * (b - a);

  /* ---------- Подстановка текстов ---------- */
  $$('[data-name]').forEach(el => (el.textContent = CONFIG.momName));
  $$('[data-from]').forEach(el => (el.textContent = CONFIG.from));
  $$('[data-date]').forEach(el => (el.textContent = CONFIG.date));

  // открытки
  const cardsEl = $('#cards');
  CONFIG.cards.forEach((c, i) => {
    const card = document.createElement('div');
    card.className = 'card rv';
    card.style.setProperty('--d', (0.25 + i * 0.1) + 's');
    card.innerHTML = `
      <div class="card-inner">
        <div class="card-face card-front" style="--c1:${c.c1};--c2:${c.c2}">
          <span class="card-ico">${c.icon}</span>
          <span class="card-title">${c.title}</span>
          <span class="card-hint">нажми ↻</span>
        </div>
        <div class="card-face card-back">
          <p>${c.text}</p>
          <span class="card-heart">❤</span>
        </div>
      </div>`;
    card.addEventListener('click', e => {
      card.classList.toggle('flipped');
      if (card.classList.contains('flipped')) burst(e.clientX, e.clientY, 10, 'heart');
    });
    cardsEl.appendChild(card);
  });

  // причины
  const reasonsEl = $('#reasons');
  CONFIG.reasons.forEach((t, i) => {
    const li = document.createElement('li');
    li.className = 'rv';
    li.style.setProperty('--d', (0.3 + i * 0.14) + 's');
    li.innerHTML = `<span class="num">${i + 1}</span><span class="txt">${t}</span>`;
    reasonsEl.appendChild(li);
  });

  /* ---------- Печатная машинка ---------- */
  function typeText(el, text, speed, done) {
    clearInterval(el._t);
    el.textContent = '';
    el.classList.add('typing');
    let i = 0;
    const finish = () => {
      clearInterval(el._t);
      el.textContent = text;
      el.classList.remove('typing');
      el._skip = null;
      done && done();
    };
    el._skip = finish;
    el._t = setInterval(() => {
      i++;
      el.textContent = text.slice(0, i);
      if (i >= text.length) finish();
    }, speed);
  }

  /* ---------- Сцены и переходы ---------- */
  const app = $('#app');
  const slides = $$('.slide', app);
  const dotsEl = $('#dots');
  const curtain = $('#curtain');
  let cur = -1, busy = false;

  slides.forEach((_, i) => {
    const b = document.createElement('button');
    b.setAttribute('aria-label', 'Раздел ' + (i + 1));
    b.addEventListener('click', () => go(i));
    dotsEl.appendChild(b);
  });

  function updateUI() {
    $$('button', dotsEl).forEach((b, i) => b.classList.toggle('on', i === cur));
    $('#prev').disabled = cur <= 0;
    $('#next').disabled = cur >= slides.length - 1;
  }

  function onLeave(slide) {
    slide.classList.remove('shown');
    const t = $('.typed', slide); if (t) clearInterval(t._t);
    if (slide.dataset.id === 'letter') clearInterval($('#letterTyped')._t);
  }

  function onEnter(i) {
    const s = slides[i];
    s.scrollTop = 0;
    void s.offsetWidth;
    s.classList.add('shown');
    switch (s.dataset.id) {
      case 'hero':
        setTimeout(() => s.classList.contains('shown') && typeText($('#heroTyped'), CONFIG.heroText, 45), 900);
        break;
      case 'cards':
        $$('.card', s).forEach(c => c.classList.remove('flipped'));
        break;
      case 'wishes':
        resetWishes();
        break;
      case 'letter': {
        const paper = $('#paper'), sign = $('#letterSign');
        paper.classList.remove('done'); sign.classList.remove('show');
        $('#letterTyped').textContent = '';
        setTimeout(() => {
          if (!s.classList.contains('shown')) return;
          typeText($('#letterTyped'), CONFIG.letter, 32, () => {
            paper.classList.add('done'); sign.classList.add('show');
          });
        }, 1000);
        break;
      }
      case 'final':
        setTimeout(() => {
          const r = $('.bouquet').getBoundingClientRect();
          burst(r.left + r.width / 2, r.top + r.height * 0.3, 40, 'mix');
        }, 2100);
        break;
    }
  }

  function go(i, originEvent) {
    if (busy || i === cur || i < 0 || i >= slides.length) return;
    const from = slides[cur], to = slides[i];
    const type = to.dataset.transition || 'zoom';
    document.documentElement.style.setProperty('--dir', i > cur ? 1 : -1);

    if (!from) { // первый показ
      cur = i; to.classList.add('active', 'in-zoom');
      onEnter(i); updateUI();
      setTimeout(() => to.classList.remove('in-zoom'), 1100);
      return;
    }
    busy = true;
    onLeave(from);

    if (type === 'curtain') {
      curtain.classList.remove('run'); void curtain.offsetWidth;
      curtain.classList.add('run');
      setTimeout(() => {
        from.classList.remove('active');
        to.classList.add('active');
        cur = i; updateUI(); onEnter(i);
      }, 650);
      setTimeout(() => { curtain.classList.remove('run'); busy = false; }, 1400);
      return;
    }

    if (type === 'iris') {
      const x = originEvent ? originEvent.clientX : innerWidth / 2;
      const y = originEvent ? originEvent.clientY : innerHeight / 2;
      to.style.setProperty('--ix', x + 'px');
      to.style.setProperty('--iy', y + 'px');
    }

    from.classList.add('out-' + type);
    to.classList.add('active', 'in-' + type);
    cur = i; updateUI();
    setTimeout(() => onEnter(i), type === 'flip' ? 500 : 350);

    setTimeout(() => {
      from.classList.remove('active', 'out-' + type);
      to.classList.remove('in-' + type);
      busy = false;
    }, 1250);
  }

  const next = e => go(cur + 1, e);
  const prev = e => go(cur - 1, e);
  $('#next').addEventListener('click', next);
  $('#prev').addEventListener('click', prev);
  $$('[data-next]').forEach(b => b.addEventListener('click', next));
  $('#restart').addEventListener('click', e => go(0, e));

  document.addEventListener('keydown', e => {
    if (!document.body.classList.contains('started')) return;
    if (e.key === 'ArrowRight' || e.key === 'PageDown') next();
    if (e.key === 'ArrowLeft' || e.key === 'PageUp') prev();
  });

  // свайпы
  let tx = 0, ty = 0;
  app.addEventListener('touchstart', e => { tx = e.touches[0].clientX; ty = e.touches[0].clientY; }, { passive: true });
  app.addEventListener('touchend', e => {
    const dx = e.changedTouches[0].clientX - tx, dy = e.changedTouches[0].clientY - ty;
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.4) dx < 0 ? next() : prev();
  }, { passive: true });

  // письмо — клик показывает сразу
  $('#paper').addEventListener('click', () => { const t = $('#letterTyped'); t._skip && t._skip(); });
  $('#heroTyped').addEventListener('click', function () { this._skip && this._skip(); });

  /* ---------- Шкатулка пожеланий ---------- */
  const box = $('#giftbox'), wishCard = $('#wishCard'), wishText = $('#wishText');
  const wishBtn = $('#wishBtn'), wishCount = $('#wishCount');
  let wishOrder = [], wishIdx = 0, wishBusy = false;

  function shuffle(a) { for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; }

  function resetWishes() {
    box.classList.remove('open');
    wishCard.classList.remove('pop', 'leave');
    wishOrder = shuffle(CONFIG.wishes.slice()); wishIdx = 0;
    wishBtn.innerHTML = 'Открыть шкатулку ✨';
    wishCount.textContent = '';
  }

  function showWish() {
    if (wishBusy) return;
    wishBusy = true;
    const first = !box.classList.contains('open');
    const reveal = () => {
      wishText.textContent = wishOrder[wishIdx % wishOrder.length];
      wishIdx++;
      wishCard.classList.remove('leave');
      void wishCard.offsetWidth;
      wishCard.classList.add('pop');
      wishBtn.innerHTML = 'Ещё пожелание ✨';
      wishCount.textContent = `Пожелание ${((wishIdx - 1) % wishOrder.length) + 1} из ${wishOrder.length}`;
      setTimeout(() => {
        const r = wishCard.getBoundingClientRect();
        burst(r.left + r.width / 2, r.top + 20, 18, 'spark');
        wishBusy = false;
      }, 450);
    };
    if (first) {
      box.classList.add('open');
      setTimeout(reveal, 350);
    } else {
      wishCard.classList.remove('pop');
      wishCard.classList.add('leave');
      setTimeout(() => {
        wishCard.style.transition = 'none';
        wishCard.classList.remove('leave');
        void wishCard.offsetWidth;
        wishCard.style.transition = '';
        reveal();
      }, 480);
    }
  }
  wishBtn.addEventListener('click', showWish);
  box.addEventListener('click', showWish);

  /* ---------- Объятия ---------- */
  let hugs = 0;
  $('#hugBtn').addEventListener('click', e => {
    hugs++;
    const b = e.currentTarget;
    b.animate([{transform:'scale(1)'},{transform:'scale(1.12)'},{transform:'scale(1)'}],{duration:450,easing:'ease-out'});
    const r = b.getBoundingClientRect();
    burst(r.left + r.width / 2, r.top + r.height / 2, 46, 'heart');
    const words = ['объятие', 'объятия', 'объятий'];
    const n = hugs % 100, n1 = n % 10;
    const w = (n > 10 && n < 20) ? words[2] : n1 === 1 ? words[0] : (n1 >= 2 && n1 <= 4) ? words[1] : words[2];
    $('#hugCount').textContent = `Отправлено ${hugs} ${w} 💞`;
  });

  /* ---------- Музыкальная шкатулка (Web Audio, без файлов) ---------- */
  const Music = {
    ctx: null, master: null, on: false, timer: null, next: 0, step: 0,
    // C – Am – F – G, арпеджио
    chords: [
      [261.63, 329.63, 392.00, 523.25],
      [220.00, 261.63, 329.63, 440.00],
      [174.61, 220.00, 261.63, 349.23],
      [196.00, 246.94, 293.66, 392.00]
    ],
    melody: [659.25, 0, 783.99, 0, 659.25, 587.33, 523.25, 0,
             659.25, 0, 523.25, 0, 440.00, 0, 0, 0,
             698.46, 0, 659.25, 0, 587.33, 523.25, 440.00, 0,
             587.33, 0, 659.25, 0, 587.33, 0, 0, 0],
    init() {
      if (this.ctx) return;
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      this.ctx = new AC();
      this.master = this.ctx.createGain();
      this.master.gain.value = 0.55;
      const delay = this.ctx.createDelay(); delay.delayTime.value = 0.33;
      const fb = this.ctx.createGain(); fb.gain.value = 0.28;
      const wet = this.ctx.createGain(); wet.gain.value = 0.35;
      this.master.connect(this.ctx.destination);
      this.master.connect(delay); delay.connect(fb); fb.connect(delay); delay.connect(wet); wet.connect(this.ctx.destination);
    },
    pluck(f, t, vol) {
      const c = this.ctx;
      [[1, 'sine', vol], [2, 'sine', vol * 0.25], [3, 'triangle', vol * 0.08]].forEach(([m, type, v]) => {
        const o = c.createOscillator(), g = c.createGain();
        o.type = type; o.frequency.value = f * m;
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(v, t + 0.01);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 1.8);
        o.connect(g); g.connect(this.master);
        o.start(t); o.stop(t + 1.9);
      });
    },
    tick() {
      const len = 0.27;
      while (this.next < this.ctx.currentTime + 0.4) {
        const bar = Math.floor(this.step / 8) % 4;
        const ch = this.chords[bar];
        const pat = [0, 1, 2, 3, 2, 1, 2, 1];
        this.pluck(ch[pat[this.step % 8]], this.next, 0.07);
        const m = this.melody[this.step % this.melody.length];
        if (m) this.pluck(m * 2, this.next, 0.05);
        this.next += len; this.step++;
      }
    },
    start() {
      this.init(); if (!this.ctx) return;
      this.ctx.resume();
      this.next = this.ctx.currentTime + 0.1;
      clearInterval(this.timer);
      this.timer = setInterval(() => this.tick(), 100);
      this.on = true;
      musicBtn.classList.add('playing'); musicBtn.classList.remove('off');
    },
    stop() {
      clearInterval(this.timer); this.on = false;
      musicBtn.classList.remove('playing'); musicBtn.classList.add('off');
    }
  };
  const musicBtn = $('#music');
  musicBtn.addEventListener('click', () => (Music.on ? Music.stop() : Music.start()));

  /* ---------- Конверт → старт ---------- */
  const env = $('#envelope'), intro = $('#intro');
  let opened = false;
  function openEnvelope() {
    if (opened) return;
    opened = true;
    env.classList.add('open');
    Music.start();
    const r = env.getBoundingClientRect();
    setTimeout(() => burst(r.left + r.width / 2, r.top + r.height / 3, 40, 'mix'), 700);
    setTimeout(() => {
      intro.classList.add('hide');
      app.classList.add('ready');
      document.body.classList.add('started');
      go(0);
    }, 2000);
    setTimeout(() => intro.remove(), 3200);
  }
  env.addEventListener('click', openEnvelope);
  env.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openEnvelope(); } });

  /* =========================================================
     Canvas: лепестки, сердечки, искорки, салют
     ========================================================= */
  const cv = $('#fx'), ctx = cv.getContext('2d');
  let W, H, DPR;
  const COLORS = ['#f7b6c2', '#f29bb0', '#fbd3dc', '#e88a9a', '#ffd6c9', '#f4a7b9'];
  const BURST = ['#e88a9a', '#d6607e', '#f3c968', '#ffffff', '#f4a7b9', '#b23a5b'];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const petals = [], parts = [];

  function resize() {
    DPR = Math.min(window.devicePixelRatio || 1, 2);
    W = innerWidth; H = innerHeight;
    cv.width = W * DPR; cv.height = H * DPR;
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  }
  resize();
  addEventListener('resize', resize);

  function newPetal(top) {
    return {
      x: Math.random() * W, y: top ? -20 : Math.random() * H,
      s: rand(5, 11), vy: rand(0.35, 1.1), vx: rand(-0.3, 0.3),
      r: rand(0, 6.28), vr: rand(-0.03, 0.03), f: rand(0, 6.28), vf: rand(0.02, 0.05),
      c: COLORS[Math.random() * COLORS.length | 0], heart: Math.random() < 0.15, a: rand(0.55, 0.9)
    };
  }
  const N = reduced ? 8 : Math.round(Math.min(46, Math.max(18, W / 28)));
  for (let i = 0; i < N; i++) petals.push(newPetal(false));

  function petalPath(s) {
    ctx.beginPath();
    ctx.moveTo(0, -s);
    ctx.bezierCurveTo(s * 1.1, -s * 0.8, s * 0.8, s, 0, s);
    ctx.bezierCurveTo(-s * 0.8, s, -s * 1.1, -s * 0.8, 0, -s);
  }
  function heartPath(s) {
    ctx.beginPath();
    ctx.moveTo(0, -s * 0.25);
    ctx.bezierCurveTo(0, -s * 0.5, -s * 0.5, -s * 0.5, -s * 0.5, -s * 0.2);
    ctx.bezierCurveTo(-s * 0.5, s * 0.1, 0, s * 0.3, 0, s * 0.55);
    ctx.bezierCurveTo(0, s * 0.3, s * 0.5, s * 0.1, s * 0.5, -s * 0.2);
    ctx.bezierCurveTo(s * 0.5, -s * 0.5, 0, -s * 0.5, 0, -s * 0.25);
  }

  // взрыв частиц
  function burst(x, y, n, kind) {
    for (let i = 0; i < n; i++) {
      const ang = rand(0, Math.PI * 2), sp = rand(2, 7.5);
      const type = kind === 'mix' ? (Math.random() < 0.5 ? 'heart' : 'spark') : kind;
      parts.push({
        x, y, vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp - 2.5,
        life: 0, max: rand(55, 95), s: type === 'heart' ? rand(10, 20) : rand(2, 4),
        c: BURST[Math.random() * BURST.length | 0], type, r: rand(-0.5, 0.5)
      });
    }
  }
  window.__burst = burst;

  // искорки за курсором
  let lastSpark = 0;
  function trail(x, y) {
    const now = performance.now();
    if (now - lastSpark < 28 || reduced) return;
    lastSpark = now;
    parts.push({ x, y, vx: rand(-0.6, 0.6), vy: rand(-0.4, 0.8), life: 0, max: rand(30, 50), s: rand(1.5, 3.2), c: Math.random() < 0.5 ? '#f3c968' : '#ffffff', type: 'spark', r: 0, g: 0.02 });
  }
  addEventListener('mousemove', e => trail(e.clientX, e.clientY));
  addEventListener('touchmove', e => trail(e.touches[0].clientX, e.touches[0].clientY), { passive: true });

  function loop() {
    ctx.clearRect(0, 0, W, H);

    // лепестки
    for (const p of petals) {
      p.f += p.vf; p.r += p.vr;
      p.x += p.vx + Math.sin(p.f) * 0.6;
      p.y += p.vy;
      if (p.y > H + 30 || p.x < -40 || p.x > W + 40) Object.assign(p, newPetal(true));
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.r);
      ctx.scale(1, 0.55 + Math.abs(Math.sin(p.f)) * 0.45);
      ctx.globalAlpha = p.a;
      ctx.fillStyle = p.c;
      p.heart ? heartPath(p.s * 1.8) : petalPath(p.s);
      ctx.fill();
      ctx.restore();
    }

    // частицы
    for (let i = parts.length - 1; i >= 0; i--) {
      const p = parts[i];
      p.life++;
      p.vy += p.g !== undefined ? p.g : 0.12;
      p.vx *= 0.985; p.vy *= 0.985;
      p.x += p.vx; p.y += p.vy;
      const k = 1 - p.life / p.max;
      if (k <= 0) { parts.splice(i, 1); continue; }
      ctx.save();
      ctx.globalAlpha = k;
      ctx.translate(p.x, p.y);
      if (p.type === 'heart') {
        ctx.rotate(p.r);
        ctx.fillStyle = p.c;
        heartPath(p.s * (0.6 + k * 0.4));
        ctx.fill();
      } else {
        const g = ctx.createRadialGradient(0, 0, 0, 0, 0, p.s * 3);
        g.addColorStop(0, p.c); g.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.arc(0, 0, p.s * 3, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
    }
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);
})();
