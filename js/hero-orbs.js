// Floating emotion orbs over the body outline, ported from bidisha-chowdhury.github.io
/* ── Orb interactions: gentle follow/repel, hue-shift, morph ── */
(function () {
  const stage = document.getElementById('orbStage');
  if (!stage) return;
  const orbs = Array.from(stage.querySelectorAll('.borb'));
  if (!orbs.length) return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Gentle blob shape pairs: [base, morphed] — only ±4% variation
  const blobBase = {
    'borb--blob-a': ['52% 48% 50% 50%','50% 52% 48% 50%'],
    'borb--blob-b': ['48% 52% 50% 50%','52% 48% 50% 50%'],
    'borb--blob-c': ['50% 50% 52% 48%','48% 50% 52% 50%'],
    'borb--blob-d': ['55% 45% 50% 50%','50% 55% 45% 50%'],
    'borb--blob-e': ['45% 55% 50% 50%','50% 45% 55% 50%'],
    'borb--blob-f': ['50% 50% 48% 52%','52% 50% 48% 50%'],
    'borb--blob-g': ['50% 52% 48% 50%','48% 50% 52% 50%'],
    'borb--blob-h': ['48% 50% 52% 50%','50% 48% 50% 52%'],
    'borb--blob-i': ['60% 40% 50% 50%','55% 45% 50% 50%'],
    'borb--blob-j': ['50% 50% 55% 45%','45% 50% 50% 55%'],
  };
  const blobMorphed = {
    'borb--blob-a': ['55% 45% 52% 48%','48% 55% 45% 52%'],
    'borb--blob-b': ['45% 55% 52% 48%','55% 45% 52% 48%'],
    'borb--blob-c': ['52% 48% 55% 45%','45% 52% 55% 48%'],
    'borb--blob-d': ['58% 42% 52% 48%','48% 58% 42% 52%'],
    'borb--blob-e': ['42% 58% 52% 48%','52% 42% 58% 48%'],
    'borb--blob-f': ['52% 48% 45% 55%','55% 52% 45% 48%'],
    'borb--blob-g': ['48% 55% 45% 52%','45% 48% 55% 52%'],
    'borb--blob-h': ['45% 52% 55% 48%','52% 45% 48% 55%'],
    'borb--blob-i': ['58% 42% 52% 48%','52% 48% 45% 55%'],
    'borb--blob-j': ['52% 48% 58% 42%','42% 52% 48% 58%'],
  };

  function getBlobClass(orb) {
    for (const k of Object.keys(blobBase)) if (orb.classList.contains(k)) return k;
    return null;
  }
  function lerpPct(a, b, t) {
    const av = a.split(' ').map(v => parseFloat(v));
    const bv = b.split(' ').map(v => parseFloat(v));
    return av.map((v,i) => (v+(bv[i]-v)*t).toFixed(2)+'%').join(' ');
  }
  function lerp(a,b,t){ return a+(b-a)*t; }

  const state = orbs.map((orb, idx) => ({
    orb, idx,
    baseX: parseFloat(orb.style.getPropertyValue('--x')) || 50,
    baseY: parseFloat(orb.style.getPropertyValue('--y')) || 50,
    baseBlur: orb.classList.contains('borb--ease') ? 5 : 15,
    // idle oscillation
    phase: idx * (Math.PI * 2 / orbs.length),
    idleX: 0, idleY: 0,
    // mouse-driven
    offX: 0, offY: 0, targOffX: 0, targOffY: 0,
    gx: 40, gy: 38, targGx: 40, targGy: 38,
    hue: 0, targHue: 0,
    morph: 0, targMorph: 0,
    scale: 1, targScale: 1,
    lastTrailFrame: -10,
  }));

  let mouseX = -9999, mouseY = -9999;
  let prevMouseX = -9999, prevMouseY = -9999;
  let velX = 0, velY = 0, velMag = 0;
  let stageRect = { left:0, top:0, width:800, height:680 };

  let orbK = 1; // --orb-scale from hero-orbs.css: smaller orbs on phones
  function updateRect() { stageRect = stage.getBoundingClientRect(); orbK = parseFloat(getComputedStyle(stage).getPropertyValue('--orb-scale')) || 1; }
  window.addEventListener('resize', updateRect);
  window.addEventListener('scroll', updateRect, {passive:true});
  updateRect();

  // Listen on wrap so overflow-visible orbs near edges still get events
  const orbWrap = stage.closest('.orb-map-wrap') || stage;
  orbWrap.addEventListener('mousemove', e => {
    const sr = stage.getBoundingClientRect();
    mouseX = e.clientX - sr.left;
    mouseY = e.clientY - sr.top;
  });
  orbWrap.addEventListener('mouseleave', () => { mouseX = -9999; mouseY = -9999; });

  let t0 = null;
  let frameCount = 0;

  // Option C trail spawner — clones orb gradient at cursor pos, fades out over 2s
  function spawnTrail(orb, cx, cy, vx, vy, speed, baseBlur) {
    const size   = (parseFloat(orb.style.getPropertyValue('--size')) || 120) * orbK;
    const len    = Math.sqrt(vx*vx + vy*vy) || 1;
    const nx     = vx / len;
    const ny     = vy / len;
    const lag    = Math.min(speed * 0.55, 24); // trail offset behind cursor
    const ox     = -nx * lag;
    const oy     = -ny * lag;

    const trail  = document.createElement('div');
    trail.style.position    = 'absolute';
    trail.style.left        = cx.toFixed(1) + 'px';
    trail.style.top         = cy.toFixed(1) + 'px';
    trail.style.width       = size + 'px';
    trail.style.height      = size + 'px';
    trail.style.pointerEvents = 'none';
    trail.style.zIndex      = '2';
    trail.style.opacity     = '0.45';
    trail.style.transform   = `translate(calc(-50% + ${ox.toFixed(1)}px), calc(-50% + ${oy.toFixed(1)}px)) scale(1.06)`;
    trail.style.filter      = `blur(${(baseBlur + 5).toFixed(1)}px) saturate(1.1)`;
    trail.style.transition  = 'opacity 2s ease-out, filter 2s ease-out';
    trail.style.backgroundImage = getComputedStyle(orb).backgroundImage;
    trail.style.borderRadius    = getComputedStyle(orb).borderRadius || '50%';
    stage.appendChild(trail);

    // Trigger fade on next frame so transition fires
    requestAnimationFrame(() => {
      trail.style.opacity = '0';
      trail.style.filter  = `blur(${(baseBlur + 16).toFixed(1)}px) saturate(0.4)`;
    });
    setTimeout(() => { if (trail.parentNode) trail.parentNode.removeChild(trail); }, 2200);
  }

  function tick(ts) {
    if (!t0) t0 = ts;
    frameCount++;
    const elapsed = (ts - t0) / 1000; // seconds

    const sw = stageRect.width || 800;
    const sh = stageRect.height || 680;

    // Mouse velocity (px/frame)
    if (mouseX > -999 && prevMouseX > -999) {
      velX = mouseX - prevMouseX;
      velY = mouseY - prevMouseY;
      velMag = Math.sqrt(velX*velX + velY*velY);
    } else {
      velX = 0; velY = 0; velMag = 0;
    }
    prevMouseX = mouseX;
    prevMouseY = mouseY;

    state.forEach(s => {
      const orb = s.orb;
      const size = (parseFloat(orb.style.getPropertyValue('--size')) || 120) * orbK;

      // Idle drift — very slow sine oscillation, unique phase per orb
      const speed = 0.12 + (s.idx % 3) * 0.03;
      s.idleX = Math.sin(elapsed * speed + s.phase) * 3;
      s.idleY = Math.cos(elapsed * speed * 0.7 + s.phase + 1) * 3;

      // Orb center in px (base position + current offset)
      const orbCx = (s.baseX / 100) * sw + s.offX + s.idleX;
      const orbCy = (s.baseY / 100) * sh + s.offY + s.idleY;

      if (mouseX > -999) {
        const dx = mouseX - orbCx;
        const dy = mouseY - orbCy;
        const dist = Math.sqrt(dx*dx + dy*dy);

        const REPEL    = size * 0.7;
        const ATTRACT  = size * 2.5;
        const HUE_DIST = 180;
        const SCALE_ZONE = size * 1.1;

        if (dist < REPEL && dist > 0.5) {
          const force = (1 - dist/REPEL) * 12;
          s.targOffX = -(dx/dist)*force;
          s.targOffY = -(dy/dist)*force;
        } else if (dist < ATTRACT) {
          const t = (dist - REPEL) / (ATTRACT - REPEL);
          const force = (1-t) * 6;
          s.targOffX = (dx/dist)*force;
          s.targOffY = (dy/dist)*force;
        } else {
          s.targOffX = 0; s.targOffY = 0;
        }

        // Gradient focal point
        if (dist < size) {
          s.targGx = 40 + (dx/size)*30;
          s.targGy = 38 + (dy/size)*30;
        } else {
          s.targGx = 40; s.targGy = 38;
        }

        // Subtle hue shift on proximity — max 8°, 180px range
        s.targHue  = dist < HUE_DIST  ? (1 - dist/HUE_DIST)  * 8 : 0;
        s.targMorph= dist < HUE_DIST  ? (1 - dist/HUE_DIST)      : 0;

        // Gentle scale-up when cursor is near orb — max 1.04
        s.targScale = dist < SCALE_ZONE ? 1.0 + (1 - dist/SCALE_ZONE) * 0.04 : 1.0;

        // Trail smear — spawn ghost copy when mouse passes through orb
        const TRAIL_ZONE = size * 0.65;
        if (dist < TRAIL_ZONE && velMag > 2.5 && frameCount - s.lastTrailFrame >= 3) {
          s.lastTrailFrame = frameCount;
          spawnTrail(orb, orbCx, orbCy, velX, velY, velMag, s.baseBlur);
        }
      } else {
        s.targOffX = 0; s.targOffY = 0;
        s.targGx = 40; s.targGy = 38;
        s.targHue = 0; s.targMorph = 0;
        s.targScale = 1.0;
      }

      s.offX  = lerp(s.offX,  s.targOffX,  0.02);
      s.offY  = lerp(s.offY,  s.targOffY,  0.02);
      s.gx    = lerp(s.gx,    s.targGx,    0.07);
      s.gy    = lerp(s.gy,    s.targGy,    0.07);
      s.hue   = lerp(s.hue,   s.targHue,   0.02);
      s.morph = lerp(s.morph, s.targMorph, 0.03);
      s.scale = lerp(s.scale, s.targScale, 0.025);

      // Apply transform — repel offset + proximity scale
      const totalX = s.offX + s.idleX;
      const totalY = s.offY + s.idleY;
      orb.style.transform = `translate(calc(-50% + ${totalX.toFixed(2)}px), calc(-50% + ${totalY.toFixed(2)}px)) scale(${s.scale.toFixed(4)})`;
      orb.style.setProperty('--gx', s.gx.toFixed(2)+'%');
      orb.style.setProperty('--gy', s.gy.toFixed(2)+'%');

      const blurVal = s.baseBlur - s.morph * (s.baseBlur * 0.25);
      orb.style.filter = `blur(${blurVal.toFixed(1)}px) saturate(1.4) hue-rotate(${s.hue.toFixed(1)}deg)`;

      const blobCls = getBlobClass(orb);
      if (blobCls) {
        const m = Math.min(s.morph, 1);
        if (m > 0.005) {
          const p1 = lerpPct(blobBase[blobCls][0], blobMorphed[blobCls][0], m);
          const p2 = lerpPct(blobBase[blobCls][1], blobMorphed[blobCls][1], m);
          orb.style.borderRadius = `${p1} / ${p2}`;
        } else {
          orb.style.borderRadius = '';
        }
      }
    });

    if (onScreen) requestAnimationFrame(tick); else running = false;
  }

  // Initialize — set current == target so first frame has zero delta
  state.forEach(s => {
    s.offX = 0; s.offY = 0;
    s.targOffX = 0; s.targOffY = 0;
    s.gx = 40; s.gy = 38;
    s.targGx = 40; s.targGy = 38;
    s.hue = 0; s.targHue = 0;
    s.morph = 0; s.targMorph = 0;
    s.scale = 1; s.targScale = 1;
    s.lastTrailFrame = -10;
    s.idleX = 0; s.idleY = 0;
    // Pre-apply transform so there's no initial jump
    s.orb.style.transform = 'translate(-50%, -50%) scale(1)';
    s.orb.style.setProperty('--gx', '40%');
    s.orb.style.setProperty('--gy', '38%');
  });

  // Fade in after positions are locked
  stage.style.opacity = '0';
  stage.style.transition = 'none';
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      stage.style.transition = 'opacity 0.9s ease-out';
      stage.style.opacity = '1';
    });
  });


  // reduced motion: the orbs stay where they were placed; otherwise the loop runs only while the cover is on screen
  let running = false, onScreen = true;
  const start = () => { if (!running && onScreen && !reduce) { running = true; requestAnimationFrame(tick); } };
  new IntersectionObserver(es => { onScreen = es[0].isIntersecting; start(); }).observe(stage);
  start();
})();
