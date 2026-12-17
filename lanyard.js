/* Connected 3D badge: a shared attachment pivot, animated ribbon twist and spring physics. */
(() => {
  const stage = document.getElementById("id-stage"),
    card = document.getElementById("developer-id"),
    rope = document.getElementById("id-rope");
  if (!stage || !card || !rope) return;
  const tile = stage,
    front = card.querySelector(".id-front"),
    back = card.querySelector(".id-back");
  const outline = rope.querySelector(".strap-outline"),
    fill = rope.querySelector(".strap-fill"),
    weave = rope.querySelector(".strap-weave"),
    seams = [...rope.querySelectorAll(".strap-seam")],
    letters = rope.querySelector("#strap-letters");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)"),
    clamp = (v, a, b) => Math.max(a, Math.min(b, v)),
    rad = Math.PI / 180;
  let w = 0,
    h = 0,
    cw = 0,
    ch = 0,
    base = 0,
    x = 0,
    y = 0,
    vx = 0,
    vy = 0,
    frame = 0,
    last = 0,
    drag = null,
    flipped = false,
    suppress = false,
    angle = 0,
    target = 0, tiltPointer=0, pitchPointer=0, aimX=0, aimY=0;
  const marks = Array.from({ length: 9 }, () => {
    const el = document.createElementNS("http://www.w3.org/2000/svg", "text");
    el.textContent = "CMP";
    letters.append(el);
    return el;
  });
  function setFlip(value) {
    flipped = value;
    card.classList.toggle("is-flipped", value);
    card.setAttribute("aria-pressed", String(value));
    card.setAttribute(
      "aria-label",
      `Developer ID, ${value ? "back" : "front"}. Activate to flip.`,
    );
    front.setAttribute("aria-hidden", String(value));
    back.setAttribute("aria-hidden", String(!value));
  }
  function flip() {
    setFlip(!flipped);
    target += 180;
    if (reduced.matches) {
      angle = target;
      paint();
    } else start();
  }
  function measure() {
    w = stage.clientWidth;
    h = stage.clientHeight;
    cw = card.offsetWidth;
    ch = card.offsetHeight;
    base = Math.max(68, (h - ch) * 0.49);
    if (matchMedia("(max-width:680px)").matches) base=Math.max(97, base);
    rope.setAttribute("viewBox", `0 0 ${w} ${h}`);
    paint();
  }
  function paint() {
    const px = w / 2 + x,
      py = base + y,
      rot = clamp(6.5 - x * 0.063 - vx * 0.004 + tiltPointer * 0.10, -22, 22),
      r = rot * rad,
      tilt = clamp(x * 0.065 + vx * 0.009, -32, 32),
      turn = angle + tilt + tiltPointer - 5;
    card.style.setProperty("--twist", Math.max(.19,Math.abs(Math.cos(turn*rad))));
    card.style.left = `${px - cw / 2}px`;
    card.style.top = `${py}px`;
    card.style.transform = `rotate(${rot}deg)`;
    card.style.setProperty("--tilt-x", `${clamp(-y * 0.04 + pitchPointer, -10, 10)}deg`);
    card.style.setProperty("--turn", `${turn}deg`);
    card.style.setProperty(
      "--shine-x",
      `${clamp(32 + tiltPointer * 4 + x * 0.18 + 35 * Math.sin(turn * rad), 0, 100)}%`,
    );
    card.style.setProperty("--shine-y", `${clamp(22 - pitchPointer * 5 + y * 0.2, 0, 100)}%`);
    card.style.setProperty(
      "--shine-angle",
      `${115 + tiltPointer * 2 + clamp(x * 0.19, -65, 65) + 60 * Math.sin(turn * rad)}deg`,
    );
    card.style.setProperty(
      "--shine-strength",
      String(
        0.24 +
          Math.min(
            0.48,
            Math.hypot(x, y) / 400 + 0.25 * Math.abs(Math.sin(turn * rad)),
          ),
      ),
    );
    // The ribbon ends at the exact shared pivot of the card AND metal hardware.
    const ex = px + Math.sin(r) * (ch / 2 + 44),
      ey = py + ch / 2 - Math.cos(r) * (ch / 2 + 44),
      ax = w / 2,
      ay = -5;
    const c1 = { x: ax, y: ay + (ey - ay) * 0.32 },
      c2 = {
        x: ex - Math.sin(r) * Math.max(28, Math.abs(ey - ay) * 0.22),
        y: ey - Math.cos(r) * Math.max(28, Math.abs(ey - ay) * 0.22),
      };
    function sample(t) {
      const u = 1 - t;
      return {
        x:
          u * u * u * ax +
          3 * u * u * t * c1.x +
          3 * u * t * t * c2.x +
          t * t * t * ex,
        y:
          u * u * u * ay +
          3 * u * u * t * c1.y +
          3 * u * t * t * c2.y +
          t * t * t * ey,
        dx:
          3 * u * u * (c1.x - ax) +
          6 * u * t * (c2.x - c1.x) +
          3 * t * t * (ex - c2.x),
        dy:
          3 * u * u * (c1.y - ay) +
          6 * u * t * (c2.y - c1.y) +
          3 * t * t * (ey - c2.y),
      };
    }
    const left = [],
      right = [],
      samples = [];
    let distance = 0;
    // The strap takes the shortest half-turn; it untwists when the badge returns to its front.
    const twist = ((turn % 360) + 360) % 360;
    const signed = twist > 180 ? twist - 360 : twist;
    for (let i = 0; i <= 36; i++) {
      const t = i / 36,
        p = sample(t),
        len = Math.hypot(p.dx, p.dy) || 1,
        tw = Math.cos(signed * rad * t * t),
        width = 2.5 + 17.5 * Math.abs(tw),
        nx = p.dy / len,
        ny = -p.dx / len;
      left.push([p.x - nx * width, p.y - ny * width]);
      right.push([p.x + nx * width, p.y + ny * width]);
      if (i)
        distance += Math.hypot(p.x - samples[i - 1].x, p.y - samples[i - 1].y);
      samples.push({ ...p, distance, tw });
    }
    const line = (pts) =>
        pts
          .map(
            (p, i) => `${i ? "L" : "M"}${p[0].toFixed(2)} ${p[1].toFixed(2)}`,
          )
          .join(" "),
      d =
        line(left) +
        " " +
        line(right.slice().reverse()).replace(/^M/, "L") +
        " Z";
    [outline, fill, weave].forEach((el) => el.setAttribute("d", d));
    seams[0].setAttribute("d", line(left));
    seams[1].setAttribute("d", line(right));
    marks.forEach((el, i) => {
      const dist = 28 + i * 54;
      if (dist > distance - 17) {
        el.setAttribute("visibility", "hidden");
        return;
      }
      const p = samples.find((p) => p.distance >= dist) || samples.at(-1);
      el.setAttribute("visibility", "visible");
      el.setAttribute(
        "transform",
        `translate(${p.x} ${p.y}) rotate(${Math.atan2(p.dy, p.dx) / rad}) scale(1 ${Math.max(0.08, Math.abs(p.tw))})`,
      );
      el.setAttribute("opacity", String(0.25 + 0.75 * Math.abs(p.tw)));
    });
    tile.classList.toggle(
      "id-floating",
      !!drag || Math.abs(x) + Math.abs(y) > 1,
    );
  }
  function stop() {
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
    last = 0;
  }
  function tick(now) {
    frame = 0;
    const dt = last ? Math.min((now - last) / 1000, 0.028) : 1 / 60;
    last = now;
    if (!drag) {
      vx += (-23 * x - 5 * vx) * dt;
      vy += (-28 * y - 6 * vy) * dt;
      x += vx * dt;
      y += vy * dt;
      if (Math.hypot(x, y) < 0.25 && Math.hypot(vx, vy) < 2)
        x = y = vx = vy = 0;
    }
    const ease = 1 - Math.exp(-dt * 12);
    tiltPointer += (aimX-tiltPointer)*ease;
    pitchPointer += (aimY-pitchPointer)*ease;
    const diff = target - angle;
    angle += diff * (1 - Math.exp(-dt * 10));
    if (Math.abs(target - angle) < 0.15) angle = target;
    paint();
    if ((!drag && (x || y || vx || vy)) || angle !== target || Math.abs(aimX-tiltPointer)+Math.abs(aimY-pitchPointer)>.02)
      frame = requestAnimationFrame(tick);
    else last = 0;
  }
  function start() {
    if (reduced.matches) {
      if (!drag) x = y = vx = vy = 0;
      angle = target;
      paint();
      return;
    }
    if (!frame) {
      last = 0;
      frame = requestAnimationFrame(tick);
    }
  }
  function restore() {
    const old = drag;
    drag = null;
    stop();
    if (old && card.hasPointerCapture(old.id))
      card.releasePointerCapture(old.id);
    x = y = vx = vy = 0;
    angle = target = tiltPointer = pitchPointer = aimX = aimY = 0;
    card.classList.remove("is-dragging");
    setFlip(false);
    paint();
  }
  card.addEventListener("pointerdown", (e) => {
    if (drag || (e.pointerType === "mouse" && e.button !== 0)) return;
    stop();
    suppress = false;
    vx = vy = aimX = aimY = 0;
    drag = {
      id: e.pointerId,
      sx: e.clientX,
      sy: e.clientY,
      x,
      y,
      px: x,
      py: y,
      time: performance.now(),
      moved: false,
    };
    card.setPointerCapture(e.pointerId);
    card.classList.add("is-dragging");
    paint();
    if (angle !== target) start();
  });
  card.addEventListener("pointermove", (e) => {
    if (!drag && e.pointerType === "mouse" && !reduced.matches) {
      const rect=stage.getBoundingClientRect();
      aimX=clamp((e.clientX-rect.left-w/2)/cw*24,-12,12);
      aimY=clamp((.5-(e.clientY-rect.top-base)/ch)*14,-7,7);
      start();
      return;
    }
    if (!drag || drag.id !== e.pointerId) return;
    let dx = e.clientX - drag.sx,
      dy = e.clientY - drag.sy;
    if (Math.hypot(dx, dy) > 5) drag.moved = true;
    if (!drag.moved) return;
    const rect = stage.getBoundingClientRect(),
      center = rect.left + w / 2,
      top = rect.top + base,
      now = performance.now(),
      dt = Math.max(0.008, (now - drag.time) / 1000);
    x = clamp(
      drag.x + dx,
      Math.min(0, cw * 0.3 - center),
      Math.max(0, innerWidth - cw * 0.3 - center),
    );
    y = clamp(
      drag.y + dy,
      Math.min(0, 52 - base),
      Math.max(0, Math.min(innerHeight - ch * 0.5 - top, h - base - ch * .72)),
    );
    vx = clamp(0.45 * vx + (0.55 * (x - drag.px)) / dt, -1800, 1800);
    vy = clamp(0.45 * vy + (0.55 * (y - drag.py)) / dt, -1800, 1800);
    drag.px = x;
    drag.py = y;
    drag.time = now;
    paint();
  });
  card.addEventListener("pointerleave",()=>{aimX=aimY=0;if(!drag) start();});
  function release(e) {
    if (!drag || drag.id !== e.pointerId) return;
    if (performance.now() - drag.time > 100 || e.type !== "pointerup")
      vx = vy = 0;
    suppress = drag.moved || e.type !== "pointerup";
    drag = null;
    card.classList.remove("is-dragging");
    if (card.hasPointerCapture(e.pointerId))
      card.releasePointerCapture(e.pointerId);
    start();
    paint();
  }
  ["pointerup", "pointercancel", "lostpointercapture"].forEach((t) =>
    card.addEventListener(t, release),
  );
  card.addEventListener("click", (e) => {
    if (!suppress || e.detail === 0) flip();
    suppress = false;
  });
  card.addEventListener("keydown", (e) => {
    if (
      ![
        "ArrowLeft",
        "ArrowRight",
        "ArrowUp",
        "ArrowDown",
        "Escape",
        "Home",
      ].includes(e.key)
    )
      return;
    e.preventDefault();
    if (drag) return;
    if (e.key === "Escape" || e.key === "Home") return restore();
    stop();
    x += e.key === "ArrowLeft" ? -70 : e.key === "ArrowRight" ? 70 : 0;
    y += e.key === "ArrowUp" ? -50 : e.key === "ArrowDown" ? 50 : 0;
    paint();
    start();
  });
  reduced.addEventListener("change", restore);
  if ("ResizeObserver" in window) { const observer = new ResizeObserver(measure); observer.observe(stage); observer.observe(card); }
  else addEventListener("resize", measure);
  measure();
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(([entry]) => {
      stage.classList.toggle("offscreen", !entry.isIntersecting);
    }).observe(stage);
  }
  document.addEventListener("folio-ready",()=>{
    if(!reduced.matches && !drag && !flipped && scrollY<20){x=-23;vx=165;vy=24;start();}
  },{once:true});
})();
