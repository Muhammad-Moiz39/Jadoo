const $ = (id) => document.getElementById(id);

// Mobile menu
const menuBtn = $('menuBtn');
const menu = $('menu');

function setMenu(open) {
  menu.classList.toggle('hidden', !open);
  menu.classList.toggle('flex', open);
  menuBtn.setAttribute('aria-expanded', String(open));
}

menuBtn.addEventListener('click', () => setMenu(menu.classList.contains('hidden')));

// Language dropdown
const langBtn = $('langBtn');
const langMenu = $('langMenu');

function setLang(open) {
  langMenu.classList.toggle('hidden', !open);
  $('langArrow').classList.toggle('rotate-180', open);
  langBtn.setAttribute('aria-expanded', String(open));
}

langBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  setLang(langMenu.classList.contains('hidden'));
});

langMenu.addEventListener('click', (e) => {
  const option = e.target.closest('[data-lang]');
  if (!option) return;
  $('langLabel').textContent = option.dataset.lang;
  setLang(false);
});

document.addEventListener('click', () => setLang(false));
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    setLang(false);
    setMenu(false);
  }
});

// Demo video modal
const dialog = $('demoDialog');
const video = $('demoVideo');

$('playBtn').addEventListener('click', () => {
  dialog.showModal();
  video.play().catch((error) => console.error('Unable to play the demo video.', error));
});

$('closeDemo').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });
dialog.addEventListener('close', () => video.pause());

// Decorative "+" grid (top right). Columns have 3, 4, 5, 5, 5 signs; orange and purple accents.
(function buildDots() {
  const host = document.getElementById('serviceDots');
  const rows = [3, 4, 5, 5, 5];
  rows.forEach((count, col) => {
    for (let row = 0; row < count; row++) {
      const s = document.createElement('span');
      s.textContent = '+';
      s.className = 'absolute font-roboto text-[22px] leading-[normal]';
      s.style.left = col * 35 + 'px';
      s.style.top = row * 35 + 'px';
      s.style.color = col === 0 && row === 0 ? '#FF7152' : col === 2 && row === 2 ? '#6246E5' : '#E5E5E5';
      host.appendChild(s);
    }
  });
})();

// Active card: a white card and a coral corner slide under whichever card is active.
(function activeCard() {
  const cards = [...document.querySelectorAll('.service-card')];
  const hl = document.getElementById('hlCard');
  const coral = document.getElementById('hlCoral');
  const desktop = window.matchMedia('(min-width: 1200px)');

  // The highlight's base position matches the default card (Best Flights, left = 306.5px)
  const defaultLeft = 306.5;
  let active = document.querySelector('[data-default]');

  function setActive(card) {
    active = card;
    cards.forEach((c) => c.classList.toggle('is-active', c === card));
    if (!desktop.matches) return;
    const dx = card.offsetLeft - defaultLeft;
    hl.style.transform = `translateX(${dx}px)`;
    coral.style.transform = `translateX(${dx}px)`;
  }

  cards.forEach((card) => {
    ['mouseenter', 'focus', 'click'].forEach((evt) => card.addEventListener(evt, () => setActive(card)));
  });

  desktop.addEventListener('change', () => setActive(active));
  setActive(active);
})();

(function animateDestinationCards() {
  const cards = [...document.querySelectorAll('.destination-card')];
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (reduceMotion || !('IntersectionObserver' in window)) {
    cards.forEach((card) => card.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      entry.target.addEventListener('transitionend', () => {
        entry.target.style.removeProperty('--card-delay');
      }, { once: true });
      currentObserver.unobserve(entry.target);
    });
  }, { threshold: 0.15 });

  cards.forEach((card, index) => {
    card.style.setProperty('--card-delay', `${index * 120}ms`);
    observer.observe(card);
  });
})();

  // Staggered reveal when cards enter the viewport
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('show');
          setTimeout(() => (e.target.style.transitionDelay = '0ms'), 1100);
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.2 });
    document.querySelectorAll('.reveal').forEach(el => io.observe(el));


  // Like toggle
  (function () {
    const btn = document.getElementById('heart');
    const svg = document.getElementById('heartSvg');
    const label = document.getElementById('going');
    let liked = false, count = 24;
    btn.addEventListener('click', () => {
      liked = !liked;
      count += liked ? 1 : -1;
      svg.setAttribute('fill', liked ? '#4b57e8' : 'none');
      label.textContent = count + ' people going';
    });
  })();

  
// Reveal cards (and draw the loop decoration) when the section scrolls into view.
(function reveal() {
  const targets = [...document.querySelectorAll('.reveal'), document.getElementById('loops')];
 
  if (!('IntersectionObserver' in window)) {
    targets.forEach((el) => el.classList.add('in'));
    return;
  }
 
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('in');
        io.unobserve(entry.target);
      });
    },
    { threshold: 0.25 }
  );
 
  targets.forEach((el) => io.observe(el));
})();
 
// Reveal steps and cards on scroll; the progress bar fills when the card appears.
(function reveal() {
  const targets = document.querySelectorAll('.reveal');
  const fill = document.getElementById('progressFill');
  const progress = fill.parentElement;

  function fillProgress() {
    requestAnimationFrame(() => {
      fill.style.width = '40%';
      progress.setAttribute('aria-valuenow', '40');
    });
  }

  if (!('IntersectionObserver' in window)) {
    targets.forEach((el) => el.classList.add('in'));
    fillProgress();
    return;
  }

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('in');
        if (entry.target.id === 'ongoing') fillProgress();
        io.unobserve(entry.target);
      });
    },
    { threshold: 0.2 }
  );

  targets.forEach((el) => io.observe(el));
})();

// Heart (save trip) toggle
(function heart() {
  const btn = document.getElementById('heart');
  btn.addEventListener('click', () => {
    const on = btn.classList.toggle('liked');
    btn.setAttribute('aria-pressed', String(on));
  });
})();

 const testimonials = [
      {
        quote: "On the Windows talking painted pasture yet its express parties use. Sure last upon he same as knew next. Of believed or diverted no.",
        name: "Mike Taylor",
        place: "Lahore, Pakistan",
        img: "https://i.pravatar.cc/100?img=12",
      },
      {
        quote: "Sure last upon he same as knew next. On the Windows talking painted pasture yet its express parties use. Of believed or diverted no.",
        name: "Chris Thomas",
        place: "CEO of Red Button",
        img: "https://i.pravatar.cc/100?img=33",
      },
      {
        quote: "Express parties use on the Windows talking painted pasture. Of believed or diverted no, sure last upon he same as knew next.",
        name: "Sara Khan",
        place: "Designer at Pixel Co.",
        img: "https://i.pravatar.cc/100?img=47",
      },
    ];

    const stack = document.getElementById("stack");
    const dotsEl = document.getElementById("testimonialDots");
    let current = 0;
    let timer;

    // Build cards
    const cards = testimonials.map((t) => {
      const el = document.createElement("div");
      el.className =
        "absolute left-0 top-0 h-[170px] w-full rounded-2xl bg-white px-6 pb-5 pt-9 shadow-[0_10px_40px_rgba(20,24,62,0.10)] transition-all duration-500 ease-out";
      el.innerHTML = `
        <img src="${t.img}" alt="${t.name}"
             class="absolute -top-7 left-6 h-[50px] w-[50px] rounded-full border-2 border-white object-cover shadow" />
        <p class="text-[13px] leading-7 text-muted">“${t.quote}”</p>
        <h3 class="mt-4 text-[15px] font-medium text-muted">${t.name}</h3>
        <p class="text-xs text-muted">${t.place}</p>`;
      stack.appendChild(el);
      return el;
    });

    // Build dots
    const dots = testimonials.map((_, i) => {
      const d = document.createElement("button");
      d.setAttribute("aria-label", `Go to testimonial ${i + 1}`);
      d.className = "h-2.5 w-2.5 rounded-full transition-colors";
      d.addEventListener("click", () => { go(i); restart(); });
      dotsEl.appendChild(d);
      return d;
    });

    function render() {
      const n = testimonials.length;
      cards.forEach((card, i) => {
        const pos = (i - current + n) % n;
        if (pos === 0) {
          // active
          card.style.transform = "translate(0,0)";
          card.style.opacity = "1";
          card.style.zIndex = "30";
          card.style.pointerEvents = "auto";
        } else if (pos === 1) {
          // peeking card below
          card.style.transform = "translate(36px,110px)";
          card.style.opacity = "0.6";
          card.style.zIndex = "20";
          card.style.pointerEvents = "none";
        } else {
          // hidden
          card.style.transform = "translate(60px,150px)";
          card.style.opacity = "0";
          card.style.zIndex = "10";
          card.style.pointerEvents = "none";
        }
      });
      dots.forEach((d, i) => {
        d.className =
          "h-2.5 w-2.5 rounded-full transition-colors " +
          (i === current ? "bg-ink" : "bg-gray-200");
      });
    }

    function go(i) {
      current = (i + testimonials.length) % testimonials.length;
      render();
    }

    function restart() {
      clearInterval(timer);
      timer = setInterval(() => go(current + 1), 6000);
    }

    document.getElementById("next").addEventListener("click", () => { go(current + 1); restart(); });
    document.getElementById("prev").addEventListener("click", () => { go(current - 1); restart(); });

    render();
    restart();
    

   /* ---- 1. Your logos ----
       Replace each `src` with the path to your own logo file.
       If an image fails to load, the name is shown as text instead. */
    const logos = [
     { name: "Axon Airlines", src: "assets/axon.svg", width: 130, height: 130 },
     { name: "Jetstar",       src: "assets/star.svg", width: 173, height: 110 },
     { name: "Expedia",       src: "assets/expedia.svg", width: 241, height: 86 },
     { name: "Qantas",        src: "assets/qantas.svg", width: 162, height: 32 },
     { name: "Alitalia",      src: "assets/alitalia.svg", width: 162, height: 32 },
    ];

    /* ---- 2. Settings ---- */
    const SPEED = 0.6; // pixels per frame (increase to go faster)

    const viewport = document.getElementById("viewport");
    const track = document.getElementById("track");

    // Build one set of items
    function buildSet() {
      return logos.map((l) => {
        const item = document.createElement("div");
        item.className =
          "slide-item mx-4 flex h-[96px] w-[178px] shrink-0 items-center justify-center rounded-2xl " +
          "grayscale opacity-70 transition-all duration-300";
        item.style.width = `${Math.max(178, l.width)}px`;
        item.style.height = `${Math.max(96, l.height)}px`;
        const img = document.createElement("img");
        img.src = l.src;
        img.alt = l.name;
        img.width = l.width;
        img.height = l.height;
        img.className = "object-contain";
        img.onerror = () => {
          const span = document.createElement("span");
          span.textContent = l.name;
          span.className = "text-xl font-semibold text-slate-700";
          img.replaceWith(span);
        };
        item.appendChild(img);
        return item;
      });
    }

    // Duplicate enough sets so the track is always wider than viewport * 2
    let sets = 2;
    for (let s = 0; s < sets; s++) buildSet().forEach((el) => track.appendChild(el));
    const items = () => [...track.querySelectorAll(".slide-item")];

    const perSet = logos.length;
    let setWidth = 0;
    function measure() {
      const all = items();
      const first = all[0].getBoundingClientRect();
      const nextSetFirst = all[perSet].getBoundingClientRect();
      setWidth = nextSetFirst.left - first.left;
    }
    measure();
    window.addEventListener("resize", measure);

    /* ---- 3. Animation loop ---- */
    let x = 0;
    let paused = false;
    viewport.addEventListener("mouseenter", () => (paused = true));
    viewport.addEventListener("mouseleave", () => (paused = false));

    const ACTIVE = ["grayscale-0", "opacity-100", "bg-white", "shadow-[0_12px_35px_rgba(20,24,62,0.12)]"];
    const IDLE = ["grayscale", "opacity-70"];
    let activeEl = null;

    function highlightCenter() {
      const vr = viewport.getBoundingClientRect();
      const center = vr.left + vr.width / 2;
      let best = null, bestDist = Infinity;
      for (const el of items()) {
        const r = el.getBoundingClientRect();
        const d = Math.abs(r.left + r.width / 2 - center);
        if (d < bestDist) { bestDist = d; best = el; }
      }
      if (best !== activeEl) {
        if (activeEl) { activeEl.classList.remove(...ACTIVE); activeEl.classList.add(...IDLE); }
        best.classList.remove(...IDLE);
        best.classList.add(...ACTIVE);
        activeEl = best;
      }
    }

    function tick() {
      if (!paused) {
        x -= SPEED;
        if (-x >= setWidth) x += setWidth; // seamless loop
        track.style.transform = `translate3d(${x}px,0,0)`;
        highlightCenter();
      }
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);

    // ---------- Decorative "+" grid ----------
    (function buildPlusGrid() {
      const grid = document.getElementById('plus-grid');
      if (!grid) return;

      const cols = 5, rows = 6;
      // [row, col] -> color
      const colored = {
        '0-4': '#FF7D68', // orange
        '2-2': '#6C4FE0', // purple
      };
      // cells to hide to mimic the staggered layout in the design
      const hidden = new Set(['0-0', '0-1', '0-2', '1-0', '3-4', '4-3', '5-0', '5-1', '5-4', '4-0', '5-2']);

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const key = `${r}-${c}`;
          const cell = document.createElement('span');
          cell.className = 'flex h-[14px] w-[14px] items-center justify-center';
          if (!hidden.has(key)) {
            const color = colored[key] || '#CFCDE0';
            cell.innerHTML = `
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <path d="M6 1v10M1 6h10" stroke="${color}" stroke-width="1.3" stroke-linecap="round"/>
              </svg>`;
          }
          grid.appendChild(cell);
        }
      }
    })();

    // ---------- Form handling ----------
    const form = document.getElementById('subscribe-form');
    const emailInput = document.getElementById('email');
    const btn = document.getElementById('subscribe-btn');
    const msg = document.getElementById('form-msg');
    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    function showMessage(text, ok) {
      msg.textContent = text;
      msg.classList.remove('text-red-500', 'text-emerald-600', 'opacity-0');
      msg.classList.add(ok ? 'text-emerald-600' : 'text-red-500', 'opacity-100');
    }

    emailInput.addEventListener('input', () => {
      msg.classList.add('opacity-0');
      msg.classList.remove('opacity-100');
    });

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const email = emailInput.value.trim();

      if (!emailRe.test(email)) {
        showMessage('Please enter a valid email address.', false);
        emailInput.focus();
        return;
      }

      btn.disabled = true;
      btn.textContent = 'Subscribing...';
      btn.classList.add('opacity-80', 'cursor-not-allowed');

      try {
        // TODO: replace with your real endpoint
        // await fetch('/api/subscribe', {
        //   method: 'POST',
        //   headers: { 'Content-Type': 'application/json' },
        //   body: JSON.stringify({ email }),
        // });
        await new Promise((r) => setTimeout(r, 900)); // simulated request

        showMessage('Thanks for subscribing!', true);
        form.reset();
      } catch (err) {
        showMessage('Something went wrong. Please try again.', false);
      } finally {
        btn.disabled = false;
        btn.textContent = 'Subscribe';
        btn.classList.remove('opacity-80', 'cursor-not-allowed');
      }
    });

    