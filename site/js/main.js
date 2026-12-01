/* ==========================================================================
   WEST RISE ACADEMY — interactions et animations
   Vanilla JS, aucune dépendance. Tout est neutralisé si l'utilisateur a
   demandé une réduction des animations dans son système.
   ========================================================================== */
(() => {
  'use strict';

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isTouch = window.matchMedia('(hover: none)').matches;
  const $  = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];

  /* ---------------------------------------------------------------- 1. Préchargeur */
  const preloader = $('#preloader');
  if (preloader) {
    const bar = $('.pl-bar span', preloader);
    const num = $('.pl-num', preloader);
    let p = 0;
    const tick = setInterval(() => {
      p = Math.min(100, p + Math.random() * 18 + 6);
      if (bar) bar.style.width = p + '%';
      if (num) num.textContent = Math.round(p).toString().padStart(2, '0');
      if (p >= 100) clearInterval(tick);
    }, 130);

    const finish = () => {
      p = 100;
      if (bar) bar.style.width = '100%';
      if (num) num.textContent = '100';
      setTimeout(() => {
        preloader.classList.add('done');
        document.body.classList.add('loaded');
        firstReveal();
      }, reduce ? 0 : 420);
    };
    window.addEventListener('load', finish);
    // Filet de sécurité : on ne bloque jamais la page plus de 3 secondes
    setTimeout(finish, 3000);
  }

  /* ------------------------------------------------ 2. Rideau de transition de page */
  const curtain = $('#curtain');
  if (curtain && !reduce) {
    $$('a[href]').forEach(a => {
      const url = a.getAttribute('href');
      const external = a.target === '_blank' || /^(https?:|mailto:|tel:|#)/.test(url);
      if (external) return;
      a.addEventListener('click', e => {
        if (e.metaKey || e.ctrlKey || e.shiftKey) return;
        e.preventDefault();
        curtain.classList.add('up');
        setTimeout(() => { window.location.href = url; }, 480);
      });
    });
    // Au retour arrière du navigateur, on remet le rideau en bas
    window.addEventListener('pageshow', () => curtain.classList.remove('up'));
  }

  /* --------------------------------------------------------- 3. Curseur personnalisé */
  if (!isTouch && !reduce) {
    const dot  = document.createElement('div');
    const ring = document.createElement('div');
    dot.className  = 'cursor-dot';
    ring.className = 'cursor-ring';
    document.body.append(dot, ring);

    let mx = innerWidth / 2, my = innerHeight / 2, rx = mx, ry = my;
    addEventListener('mousemove', e => {
      mx = e.clientX; my = e.clientY;
      dot.style.transform = `translate(${mx}px, ${my}px) translate(-50%, -50%)`;
    });
    (function loop() {
      rx += (mx - rx) * 0.16;
      ry += (my - ry) * 0.16;
      ring.style.transform = `translate(${rx}px, ${ry}px) translate(-50%, -50%)`;
      requestAnimationFrame(loop);
    })();

    $$('a, button, summary, .gallery figure, input, textarea, select').forEach(el => {
      el.addEventListener('mouseenter', () => {
        ring.classList.add('grow');
        const l = el.dataset.cursor;
        if (l) { ring.dataset.label = l; ring.classList.add('label'); }
      });
      el.addEventListener('mouseleave', () => {
        ring.classList.remove('grow', 'label');
      });
    });
  }

  /* ------------------------------------------------------- 4. Barre de progression */
  const progress = $('#progress');
  const header = $('.header');
  let lastY = 0;

  const onScroll = () => {
    const y = window.scrollY;
    const max = document.documentElement.scrollHeight - innerHeight;
    if (progress) progress.style.width = (max > 0 ? (y / max) * 100 : 0) + '%';

    if (header) {
      header.classList.toggle('scrolled', y > 40);
      // On masque l'en-tête en descente, on le ramène en montée
      if (y > 400 && y > lastY + 6) header.classList.add('hidden');
      else if (y < lastY - 6) header.classList.remove('hidden');
    }
    lastY = y;
    parallax(y);
    horizontalTimeline();
  };

  /* ------------------------------------------------------ 5. Parallaxe de bannière */
  const heroMedia = $('.hero__media');
  const heroInner = $('.hero__inner');
  function parallax(y) {
    if (reduce || !heroMedia) return;
    if (y > innerHeight * 1.2) return;
    heroMedia.style.transform = `translate3d(0, ${y * 0.28}px, 0) scale(${1 + y * 0.00016})`;
    if (heroInner) {
      heroInner.style.transform = `translate3d(0, ${y * -0.12}px, 0)`;
      heroInner.style.opacity = Math.max(0, 1 - y / (innerHeight * 0.75));
    }
  }

  /* ----------------------------------------------- 6. Frise à défilement horizontal */
  const tlWrap = $('.timeline-wrap');
  const tlTrack = $('.timeline');
  // La frise ne défile à l'horizontale que s'il y a la place ET la hauteur :
  // sur téléphone (portrait ou paysage) elle reprend sa forme verticale, et
  // la transformation éventuellement laissée par un redimensionnement est
  // remise à zéro pour ne pas décaler la version verticale.
  const friseHorizontale = () => innerWidth >= 780 && innerHeight >= 520;
  function horizontalTimeline() {
    if (reduce || !tlWrap || !tlTrack) return;
    if (!friseHorizontale()) {
      if (tlTrack.style.transform) tlTrack.style.transform = '';
      return;
    }
    const r = tlWrap.getBoundingClientRect();
    const total = tlWrap.offsetHeight - innerHeight;
    if (total <= 0) return;
    const prog = Math.min(1, Math.max(0, -r.top / total));
    const dist = tlTrack.scrollWidth - innerWidth + 80;
    tlTrack.style.transform = `translate3d(${-prog * Math.max(0, dist)}px, 0, 0)`;
  }

  /* -------------------------------------------------------- 7. Apparitions au scroll */
  const io = new IntersectionObserver((entries) => {
    entries.forEach(en => {
      if (!en.isIntersecting) return;
      en.target.classList.add('in');
      if (en.target.dataset.count !== undefined) countUp(en.target);
      io.unobserve(en.target);
    });
  }, { threshold: 0.14, rootMargin: '0px 0px -8% 0px' });

  $$('[data-reveal], .reveal-text, [data-count]').forEach(el => io.observe(el));

  // Décalage automatique des enfants d'une grille
  $$('[data-stagger]').forEach(group => {
    [...group.children].forEach((child, i) => {
      child.style.setProperty('--d', (i * 0.09) + 's');
    });
  });

  /* ------------------------------------------- 8. Titres révélés lettre par lettre */
  function splitText(el) {
    if (el.dataset.split === 'done') return;
    const walk = (node) => {
      [...node.childNodes].forEach(n => {
        if (n.nodeType === 3) {
          const frag = document.createDocumentFragment();
          // On découpe mot par mot : sans ça, une lettre isolée peut passer à la
          // ligne et couper un mot en deux (« OBJ / ECTIFS »).
          n.textContent.split(/(\s+)/).forEach(tok => {
            if (!tok) return;
            if (/^\s+$/.test(tok)) { frag.append(' '); return; }
            const word = document.createElement('span');
            word.className = 'split-word';
            [...tok].forEach(ch => {
              const outer = document.createElement('span');
              outer.className = 'split-line';
              const inner = document.createElement('span');
              inner.className = 'split-char';
              inner.textContent = ch;
              outer.append(inner);
              word.append(outer);
            });
            frag.append(word);
          });
          n.replaceWith(frag);
        } else if (n.nodeType === 1) walk(n);
      });
    };
    walk(el);
    $$('.split-char', el).forEach((c, i) => c.style.setProperty('--i', i));
    el.dataset.split = 'done';
  }
  if (!reduce) $$('.reveal-text').forEach(splitText);

  function firstReveal() {
    // Ce qui est déjà visible à l'ouverture s'anime immédiatement
    $$('[data-reveal], .reveal-text').forEach(el => {
      if (el.getBoundingClientRect().top < innerHeight * 0.92) el.classList.add('in');
    });
  }

  /* --------------------------------------------------------- 9. Compteurs animés */
  function countUp(el) {
    if (reduce) { el.textContent = el.dataset.count + (el.dataset.suffix || ''); return; }
    const target = parseFloat(el.dataset.count);
    const suffix = el.dataset.suffix || '';
    const dur = 1400;
    const t0 = performance.now();
    const step = (t) => {
      const k = Math.min(1, (t - t0) / dur);
      const eased = 1 - Math.pow(1 - k, 3);
      el.textContent = Math.round(target * eased) + suffix;
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  /* ------------------------------------------------------------ 10. Menu mobile */
  const burger = $('.burger');
  const menu = $('.menu');
  if (burger && menu) {
    burger.addEventListener('click', () => {
      const open = menu.classList.toggle('open');
      burger.classList.toggle('open', open);
      burger.setAttribute('aria-expanded', open);
      document.body.style.overflow = open ? 'hidden' : '';
    });
    $$('a', menu).forEach(a => a.addEventListener('click', () => {
      menu.classList.remove('open');
      burger.classList.remove('open');
      document.body.style.overflow = '';
    }));
  }

  /* -------------------------------------------------------- 11. Boutons magnétiques */
  if (!isTouch && !reduce) {
    $$('.btn').forEach(btn => {
      btn.addEventListener('mousemove', e => {
        const r = btn.getBoundingClientRect();
        const x = (e.clientX - r.left - r.width / 2) * 0.16;
        const y = (e.clientY - r.top - r.height / 2) * 0.22;
        btn.style.transform = `translate(${x}px, ${y}px)`;
      });
      btn.addEventListener('mouseleave', () => { btn.style.transform = ''; });
    });
  }

  /* ------------------------------------------------- 12. Galerie : filtres + visionneuse */
  const gallery = $('.gallery');
  if (gallery) {
    const figures = $$('figure', gallery);

    const appliquer = (f) => figures.forEach(fig => {
      fig.classList.toggle('hide', f !== 'all' && fig.dataset.cat !== f);
    });

    $$('.filters button').forEach(b => {
      b.addEventListener('click', () => {
        $$('.filters button').forEach(x => x.classList.remove('active'));
        b.classList.add('active');
        appliquer(b.dataset.filter);
      });
    });

    // Il n'y a plus d'onglet « Tout » : la galerie doit donc s'ouvrir déjà
    // filtrée sur l'onglet actif, sans attendre un clic.
    const ongletActif = $('.filters button.active');
    if (ongletActif) appliquer(ongletActif.dataset.filter);

    const lb = $('.lightbox');
    const lbImg = $('.lightbox img');
    const lbVid = $('.lightbox video');
    const lbCount = $('.lb-count');
    let idx = 0;

    const visible = () => figures.filter(f => !f.classList.contains('hide'));
    const show = (i) => {
      const list = visible();
      if (!list.length) return;
      idx = (i + list.length) % list.length;
      const fig = list[idx];
      const estVideo = !!fig.dataset.video;
      lb.classList.toggle('video-mode', estVideo);
      if (estVideo && lbVid) {
        // La vidéo n'est téléchargée qu'à l'ouverture, jamais au chargement de la page
        lbVid.poster = fig.dataset.poster || '';
        if (lbVid.getAttribute('src') !== fig.dataset.video) lbVid.src = fig.dataset.video;
        lbVid.currentTime = 0;
        lbVid.play().catch(() => {});
      } else {
        if (lbVid) { lbVid.pause(); }
        lbImg.src = fig.dataset.full || $('img', fig).src;
        lbImg.alt = $('img', fig).alt;
      }
      if (lbCount) lbCount.textContent = `${idx + 1} / ${list.length}`;
    };

    figures.forEach(fig => fig.addEventListener('click', () => {
      show(visible().indexOf(fig));
      lb.classList.add('open');
      document.body.style.overflow = 'hidden';
    }));

    const close = () => {
      lb.classList.remove('open');
      document.body.style.overflow = '';
      if (lbVid) { lbVid.pause(); }
    };
    $('.lb-close')?.addEventListener('click', close);
    $('.lb-prev')?.addEventListener('click', () => show(idx - 1));
    $('.lb-next')?.addEventListener('click', () => show(idx + 1));
    lb?.addEventListener('click', e => { if (e.target === lb) close(); });
    addEventListener('keydown', e => {
      if (!lb?.classList.contains('open')) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') show(idx - 1);
      if (e.key === 'ArrowRight') show(idx + 1);
    });
  }

  /* ------------------------------------------------------------ 13. Boutique */
  const produits = $$('.produit');
  if (produits.length) {
    const fArticle = $('#article'), fTaille = $('#taille'),
          fQuantite = $('#quantite'), wa = $('#wa-commande');

    // Le message WhatsApp se réécrit à chaque changement du formulaire
    const majWhatsApp = () => {
      if (!wa || !fArticle) return;
      const txt = `Bonjour, je souhaite commander : ${fArticle.value}`
        + ` — taille ${fTaille.value} — quantité ${fQuantite.value}.`;
      wa.href = 'https://wa.me/33670521354?text=' + encodeURIComponent(txt);
    };
    [fArticle, fTaille, fQuantite].forEach(el => el && el.addEventListener('change', majWhatsApp));
    majWhatsApp();

    produits.forEach(p => {
      $('.commander', p).addEventListener('click', () => {
        if (fArticle) fArticle.value = p.dataset.article;
        majWhatsApp();
        $('#commander')?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });

        // Rappel visible de l'article choisi, sinon le visiteur ne comprend
        // pas ce qui vient de se passer après le défilement.
        const form = $('form[name="commande"]');
        if (form) {
          let flash = $('.flash', form.parentElement);
          if (!flash) {
            flash = document.createElement('p');
            flash.className = 'flash';
            form.parentElement.insertBefore(flash, form);
          }
          flash.textContent = `${p.dataset.article} : choisis ta taille puis laisse tes coordonnées.`;
        }
        setTimeout(() => fTaille?.focus({ preventScroll: true }), 700);
      });
    });
  }

  /* ---------------------------------------------- 14. FAQ : une seule réponse ouverte */
  $$('.faq details').forEach(d => {
    d.addEventListener('toggle', () => {
      if (!d.open) return;
      $$('.faq details').forEach(o => { if (o !== d) o.open = false; });
    });
  });

  /* --------------------------------------- 14. Vidéo de bannière, iPhone compris */
  const heroVideo = $('.hero__media video');
  if (heroVideo) {
    // Le mode « économiseur de données » du navigateur reste respecté, ainsi
    // que la réduction d'animations demandée dans les réglages du système.
    const saveData = navigator.connection && navigator.connection.saveData;

    if (reduce || saveData) {
      const poster = heroVideo.getAttribute('poster');
      heroVideo.pause();
      heroVideo.removeAttribute('autoplay');
      const img = document.createElement('img');
      img.src = poster;
      img.alt = '';
      img.setAttribute('aria-hidden', 'true');
      heroVideo.replaceWith(img);
    } else {
      // Safari iOS n'autorise la lecture automatique que si la vidéo est
      // silencieuse ET jouée dans la page. Les attributs HTML ne suffisent
      // pas toujours : on repose les trois propriétés en JavaScript.
      heroVideo.muted = true;
      heroVideo.defaultMuted = true;
      heroVideo.playsInline = true;
      heroVideo.setAttribute('playsinline', '');
      heroVideo.setAttribute('webkit-playsinline', '');
      heroVideo.setAttribute('preload', 'auto');

      const lancer = () => heroVideo.play().then(() => true).catch(() => false);

      lancer().then(ok => {
        if (ok) return;
        // Refus de l'iPhone : en mode économie d'énergie, iOS bloque toute
        // lecture automatique. On relance alors au premier geste du visiteur,
        // ce qu'iOS accepte. En attendant, l'image d'attente reste affichée.
        const evts = ['touchstart', 'pointerdown', 'click', 'scroll'];
        const reessai = () => lancer().then(ok2 => {
          if (ok2) evts.forEach(e => removeEventListener(e, reessai));
        });
        evts.forEach(e => addEventListener(e, reessai, { passive: true }));
      });
    }
  }

  /* --------------------------------------------------------------- 15. Écouteurs */
  addEventListener('scroll', onScroll, { passive: true });
  // Redimensionnement / rotation de l'appareil : on recalcule la frise et on
  // referme le menu plein écran si l'on repasse au-dessus du seuil tactile,
  // sinon il resterait ouvert et bloquerait le défilement.
  let tRedim;
  const surRedimensionnement = () => {
    clearTimeout(tRedim);
    tRedim = setTimeout(() => {
      horizontalTimeline();
      if (menu && innerWidth > 980 && menu.classList.contains('open')) {
        menu.classList.remove('open');
        burger?.classList.remove('open');
        burger?.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      }
    }, 120);
  };
  addEventListener('resize', surRedimensionnement, { passive: true });
  addEventListener('orientationchange', surRedimensionnement, { passive: true });
  onScroll();
  if (!preloader) firstReveal();

  /* ------------------------------------------- 16. Année courante dans le pied de page */
  $$('[data-year]').forEach(el => { el.textContent = new Date().getFullYear(); });
})();
