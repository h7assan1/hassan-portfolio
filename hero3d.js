/* =====================================================================
   Hero 3D scene (Three.js r158, classic build) — loaded only in FX mode
   A dark faceted metal monolith with thin silver orbits, and the portfolio's
   designs floating around it as cards. Mouse = parallax, scroll = camera move.
   Renders only while the hero is on screen and the tab is visible.
   ===================================================================== */
(function () {
  'use strict';
  var T = window.THREE;

  function roundedAlpha(size, radius) {
    var c = document.createElement('canvas'); c.width = c.height = size;
    var g = c.getContext('2d'); g.fillStyle = '#000'; g.fillRect(0, 0, size, size);
    g.fillStyle = '#fff'; var r = radius;
    g.beginPath(); g.moveTo(r, 0); g.lineTo(size - r, 0); g.quadraticCurveTo(size, 0, size, r); g.lineTo(size, size - r);
    g.quadraticCurveTo(size, size, size - r, size); g.lineTo(r, size); g.quadraticCurveTo(0, size, 0, size - r); g.lineTo(0, r);
    g.quadraticCurveTo(0, 0, r, 0); g.fill();
    var t = new T.CanvasTexture(c); return t;
  }

  // studio environment for metal reflections: a few soft boxes, no HDR download
  function studioEnv(renderer) {
    var s = new T.Scene(); s.background = new T.Color(0x050506);
    var box = function (w, h, x, y, z, k) {
      var m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: new T.Color(k, k, k), side: T.DoubleSide }));
      m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m);
    };
    box(6, 2, 0, 6, 2, 6.0);     // top strip
    box(2, 7, -7, 1, 2, 3.0);    // left key
    box(2, 7, 7, 0, -1, 2.2);    // right rim
    box(8, 1, 0, -5, -4, 0.35);  // floor bounce
    var pm = new T.PMREMGenerator(renderer);
    var env = pm.fromScene(s, 0.035).texture; pm.dispose();
    return env;
  }

  var api = {
    init: function (canvas, opts) {
      if (!T || api._on) return;
      api._on = true;
      var hero = opts.hero;
      var renderer = new T.WebGLRenderer({ canvas: canvas, antialias: true, alpha: false, powerPreference: 'high-performance' });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
      renderer.outputColorSpace = T.SRGBColorSpace;
      renderer.toneMapping = T.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.0;
      renderer.setClearColor(0x09090b, 1);

      var scene = new T.Scene();
      scene.fog = new T.Fog(0x09090b, 9, 19);
      scene.environment = studioEnv(renderer);
      var camera = new T.PerspectiveCamera(34, 1, 0.1, 60);
      camera.position.set(0, 0, 11);

      var rig = new T.Group(); scene.add(rig);         // moved by side (LTR/RTL) + mouse
      var spin = new T.Group(); rig.add(spin);         // slow idle orbit

      // monolith: faceted icosahedron, dark metal
      var mono = new T.Mesh(
        new T.IcosahedronGeometry(1.25, 0),
        new T.MeshPhysicalMaterial({ color: 0x55555c, metalness: 0.82, roughness: 0.26, clearcoat: 0.6, clearcoatRoughness: 0.35, envMapIntensity: 1.15, flatShading: true })
      );
      rig.add(mono);
      var key = new T.DirectionalLight(0xffffff, 2.2); key.position.set(-4, 6, 6); scene.add(key);
      var rim = new T.DirectionalLight(0xd4d4d8, 1.4); rim.position.set(5, -2, -4); scene.add(rim);
      scene.add(new T.AmbientLight(0xffffff, 0.15));
      // inner frosted core seen through the facets' edges
      var edges = new T.LineSegments(new T.EdgesGeometry(mono.geometry), new T.LineBasicMaterial({ color: 0xa1a1aa, transparent: true, opacity: 0.22 }));
      mono.add(edges);

      // thin silver orbits
      var ringMat = new T.MeshBasicMaterial({ color: 0xa1a1aa, transparent: true, opacity: 0.32 });
      var r1 = new T.Mesh(new T.TorusGeometry(2.15, 0.006, 6, 220), ringMat); r1.rotation.set(1.25, 0.2, 0); rig.add(r1);
      var r2 = new T.Mesh(new T.TorusGeometry(3.05, 0.005, 6, 260), ringMat.clone()); r2.material.opacity = 0.16; r2.rotation.set(1.45, -0.35, 0.3); rig.add(r2);

      // floating design cards
      var alpha = roundedAlpha(256, 18);
      var loader = new T.TextureLoader();
      var cards = [];
      var N = Math.max(opts.textures.length, 7);
      for (var i = 0; i < N; i++) {
        var a = (i / N) * Math.PI * 2;
        var h = 1.3, w = h * 0.8;
        var mat = new T.MeshBasicMaterial({ color: 0x1c1c20, alphaMap: alpha, transparent: true, side: T.DoubleSide, fog: true });
        var card = new T.Mesh(new T.PlaneGeometry(w, h), mat);
        var rad = 2.55 + (i % 2) * 0.45;
        card.position.set(Math.cos(a) * rad, ((i % 3) - 1) * 0.95 + Math.sin(a * 2) * 0.25, Math.sin(a) * rad * 0.75);
        card.userData = { a: a, rad: rad, y: card.position.y, ph: Math.random() * 6.28 };
        // thin silver frame
        var fr = new T.LineSegments(new T.EdgesGeometry(new T.PlaneGeometry(w, h)), new T.LineBasicMaterial({ color: 0xa1a1aa, transparent: true, opacity: 0.25 }));
        card.add(fr);
        spin.add(card); cards.push(card);
        if (opts.textures[i]) (function (m, src) {
          loader.load(src, function (tex) {
            tex.colorSpace = T.SRGBColorSpace; tex.anisotropy = 4;
            var ar = tex.image.width / tex.image.height;
            m.material.map = tex; m.material.color.set(0xd4d4d8); m.material.needsUpdate = true;
            m.scale.x = ar / 0.8;
            fit();
          });
        })(card, opts.textures[i]);
      }

      // light dust: a few hundred points for depth (very faint)
      var pg = new T.BufferGeometry(), P = 380, arr = new Float32Array(P * 3);
      for (var k = 0; k < P; k++) { arr[k * 3] = (Math.random() - 0.5) * 22; arr[k * 3 + 1] = (Math.random() - 0.5) * 12; arr[k * 3 + 2] = (Math.random() - 0.5) * 14; }
      pg.setAttribute('position', new T.BufferAttribute(arr, 3));
      var dust = new T.Points(pg, new T.PointsMaterial({ color: 0xa1a1aa, size: 0.018, transparent: true, opacity: 0.45, depthWrite: false }));
      scene.add(dust);

      // state
      var side = opts.side || 1, sideNow = side;
      var mouse = { x: 0, y: 0 }, m2 = { x: 0, y: 0 };
      var visible = true, running = false, last = performance.now(), t = 0;

      function size() {
        var w = canvas.clientWidth, h = canvas.clientHeight;
        renderer.setSize(w, h, false);
        camera.aspect = w / h; camera.updateProjectionMatrix();
        fit();
      }

      // keep the orbiting cards clear of the hero copy: shrink the rig, then push it outwards
      var fitS = 1, fitX = 3.6, fitSNow = 0, fitXNow = 3.6;
      // nearest point to the copy that any card reaches over a full orbit (NDC x, object on the right)
      function reach(x, s) {
        var min = 9, tan = Math.tan(camera.fov * Math.PI / 360) * camera.aspect;
        var tx = x * 0.35, n = 48;
        cards.forEach(function (c) {
          var R = Math.hypot(c.position.x, c.position.z) * s, W = 0.52 * c.scale.x * s;
          for (var i = 0; i < n; i++) {
            var a = i / n * Math.PI * 2, px = x + Math.cos(a) * R, pz = Math.sin(a) * R;
            var yaw = Math.atan2(px, 17 - pz);
            var qx = px - W * Math.cos(yaw), qz = pz - W * Math.sin(yaw) - 11;
            min = Math.min(min, (qx * 11 + qz * tx) / (qx * tx - qz * 11) / tan);
          }
        });
        return min;
      }
      function fit() {
        var b = canvas.getBoundingClientRect(), edge = 0, r = document.createRange();
        if (!b.width) return;
        hero.querySelectorAll('.hero__role, .hero__bio, .hero__actions').forEach(function (el) {
          r.selectNodeContents(el); var q = r.getBoundingClientRect();
          edge = Math.max(edge, side > 0 ? q.right - b.left : b.right - q.left);
        });
        var limit = (edge + 20) / b.width * 2 - 1;             // 20px of air after the text
        fitS = 1; fitX = 3.6;
        while (fitS > 0.72 && reach(fitX, fitS) < limit) fitS -= 0.02;
        while (fitX < 5.2 && reach(fitX, fitS) < limit) fitX += 0.05;
        if (!fitSNow) { fitSNow = fitS; fitXNow = fitX; }
      }
      size();
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
      new ResizeObserver(size).observe(canvas);

      addEventListener('pointermove', function (e) {
        mouse.x = (e.clientX / innerWidth) * 2 - 1;
        mouse.y = (e.clientY / innerHeight) * 2 - 1;
      }, { passive: true });

      function frame(now) {
        if (!running) return;
        var dt = Math.min((now - last) / 1000, 0.05); last = now; t += dt;
        var hh = hero.offsetHeight || innerHeight;
        var p = Math.min(Math.max(scrollY / hh, 0), 1);          // 0 = top, 1 = hero gone
        var e = p * p * (3 - 2 * p);                              // smoothstep

        m2.x += (mouse.x - m2.x) * 0.05; m2.y += (mouse.y - m2.y) * 0.05;
        sideNow += (side - sideNow) * 0.06;
        fitSNow += (fitS - fitSNow) * 0.06; fitXNow += (fitX - fitXNow) * 0.06;

        // composition: object on the side opposite the text; camera dollies in + tilts down on scroll
        rig.position.x = sideNow * (fitXNow - e * (fitXNow - 1.5));
        rig.scale.setScalar(fitSNow);
        rig.position.y = 0.15 + e * 0.9;
        rig.rotation.y = m2.x * 0.35 + e * 0.9;
        rig.rotation.x = m2.y * 0.18 + e * 0.25;
        camera.position.z = 11 - e * 4.2;
        camera.position.y = -e * 1.2 + m2.y * -0.25;
        camera.position.x = m2.x * 0.4;
        camera.lookAt(rig.position.x * 0.35, rig.position.y * 0.5, 0);

        mono.rotation.y += dt * 0.18; mono.rotation.x += dt * 0.07;
        r1.rotation.z += dt * 0.06; r2.rotation.z -= dt * 0.04;
        spin.rotation.y += dt * 0.055;
        for (var i = 0; i < cards.length; i++) {
          var c = cards[i], u = c.userData;
          c.position.y = u.y + Math.sin(t * 0.6 + u.ph) * 0.12;
          c.lookAt(camera.position.x, c.position.y, camera.position.z + 6); // stay readable, slight angle
          c.rotation.z = Math.sin(t * 0.4 + u.ph) * 0.03;
        }
        dust.rotation.y += dt * 0.01;
        renderer.render(scene, camera);
        requestAnimationFrame(frame);
      }
      function start() { if (running || !visible || document.hidden) return; running = true; last = performance.now(); requestAnimationFrame(frame); }
      function stop() { running = false; }

      new IntersectionObserver(function (es) { visible = es[0].isIntersecting; visible ? start() : stop(); }).observe(hero);
      document.addEventListener('visibilitychange', function () { document.hidden ? stop() : start(); });
      start();

      api.setSide = function (s) { side = s; requestAnimationFrame(fit); };
    },
    setSide: function () {}
  };
  window.Hero3D = api;
})();
