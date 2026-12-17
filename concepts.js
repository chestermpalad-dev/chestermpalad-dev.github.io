/* Portfolio descriptions and viewport previews for the four static websites. */
const conceptStudio = (() => {
  "use strict";
  const items = [
    {
      name:"Pala Pizza", art:"pala", category:"Prototype · Food ordering",
      intro:"A wood-fired pizzeria with a menu, individual pizza pages, a cart and an order tracker.",
      decision:"I kept the ingredients, size and price together so customers can compare pizzas quickly. The checkout separates pickup information from the order total.",
      tech:["CSS Grid", "Responsive images"],
      pages:[["menu","Menu"],["pepperoni","Pizza details"],["cart-pepperoni","Cart"],["checkout-pepperoni","Checkout"],["kitchen","Our kitchen"]],
      heading:`<span class="trade"><b>Pala</b> Pizzeria</span>
        <span class="product"><small>House special</small>Hot Honey<br>Pepperoni</span>
        <span class="fine">From ₱395</span>`
    },
    {
      name:"Isla Amihan", art:"isla", category:"Prototype · Resort reservations",
      intro:"A resort website for exploring Siargao, comparing villas and reviewing a stay from check-in to departure.",
      decision:"Large photos show the difference between a garden cottage and a beachfront villa. The reservation screen keeps guest limits, dates and nightly rates in view.",
      tech:["CSS Grid", "Responsive images"],
      pages:[["villas","Villas"],["beachfront","Villa details"],["stay-beachfront","Plan a stay"],["review-beachfront","Reservation review"],["island","Island guide"]],
      heading:`<span class="trade"><svg viewBox="0 0 50 30" aria-hidden="true">
        <path d="M6 15a19 19 0 0 1 38 0M0 17q7-5 13 0t12 0t12 0t13 0M0 24q7-5 13 0t12 0t12 0t13 0" fill="none" stroke="currentColor" stroke-width="2"/>
        </svg>Isla Amihan</span>
        <span class="product"><small>Siargao, Philippines</small>Beachfront<br><i>Villa</i></span>
        <span class="fine">₱4,800 per night</span>`
    },
    {
      name:"Hubog", art:"hubog", category:"Prototype · Furniture retail",
      intro:"A furniture store with a studio collection, material and dimension guides, a shopping bag and delivery screens.",
      decision:"Each piece has a full-size photograph and a short specification sheet. Shoppers can check its dimensions and materials before reviewing delivery costs.",
      tech:["CSS Grid", "Responsive images"],
      pages:[["collection","Collection"],["sela","Product details"],["bag-sela","Shopping bag"],["checkout-sela","Checkout"],["studio","The studio"]],
      heading:`<span class="trade">hubog</span>
        <span class="product"><small>Studio collection</small>Sela<br>Lounge</span>
        <span class="fine">Walnut &amp; olive linen</span>`
    },
    {
      name:"Kanto Barber Club", art:"kanto", category:"Prototype · Appointment booking",
      intro:"A barbershop website with a service menu, a booking calendar and a personal appointment schedule.",
      decision:"Service length sits next to the price. The booking preview shows the start and finish times together, making it easy to see where a cut fits into the day.",
      tech:["CSS Grid", "Responsive images"],
      pages:[["services","Services"],["cut","Service details"],["booking-cut","Booking calendar"],["review-cut","Appointment review"],["shop","The shop"]],
      heading:`<span class="trade"><i aria-hidden="true"></i>Kanto Barber Club</span>
        <span class="product">Cut &amp;<br><em>Finish</em></span>
        <span class="fine">Makati · 10 am – 6 pm</span>`
    }
  ];
  function cover(p) {
    return `<span class="brand-art ${p.art}" aria-hidden="true">
      <span class="campaign"><img src="assets/concepts/${p.art}.webp" alt="" loading="lazy" decoding="async">
        ${p.heading}
      </span>
    </span>`;
  }
  const path = (p,slug) => "prototypes/" + p.art + "/" + slug + ".html";
  function render(p) {
    const screens = [["index","Landing page"], ...p.pages, ["login","Login"], ["register","Register"], ["account","My account"]];
    return `<h2 id="detail-title">${p.name}</h2><p class="summary">${p.intro}</p>
      <div class="site-actions">
        <a class="btn primary" href="${path(p,"index")}" target="_blank" rel="noopener">Open website ${icon("arrow-up-right")}</a>
        <span>Front-end prototype with sample data</span>
      </div>
      <div class="media-tools site-tools">
        <div class="switch" role="group" aria-label="Screen size">
          <button type="button" data-size="desktop" aria-pressed="true">${icon("screen")}Desktop</button>
          <button type="button" data-size="mobile" aria-pressed="false">${icon("phone")}Mobile</button>
        </div>
        <select aria-label="Preview page" class="page-picker">
          ${screens.map(([slug,label])=>`<option value="${slug}">${label}</option>`).join("")}
        </select>
      </div>
      <div class="site-canvas">
        <div class="sample-window">
          <iframe title="${p.name} screen preview" tabindex="-1" aria-hidden="true" inert sandbox="allow-same-origin" src="${path(p,"index")}"></iframe>
          <a class="preview-link" href="${path(p,"index")}" target="_blank" rel="noopener" aria-label="Open the preview in a new tab"></a>
        </div>
      </div>
      <a class="inline-link selected-page" href="${path(p,"index")}" target="_blank" rel="noopener">Open landing page ${icon("arrow-up-right")}</a>`;
  }
  function mount(root, p, dialog) {
    const stage = root.querySelector(".site-canvas");
    const preview = stage.querySelector(".sample-window");
    let frame = preview.querySelector("iframe");
    const picker = root.querySelector(".page-picker");
    const open = root.querySelector(".selected-page");
    const devices = root.querySelectorAll("[data-size]");
    let mobile = matchMedia("(max-width: 640px)").matches;
    function size() {
      const width = mobile ? 390 : 1336;
      const height = mobile ? 808 : 852;
      const scale = Math.min(1,stage.clientWidth / width, mobile ? innerHeight * .6 / height : 1);
      preview.style.width = width * scale + "px";
      preview.style.height = height * scale + "px";
      frame.width = width;
      frame.height = height;
      frame.style.transform = "scale(" + scale + ")";
      devices.forEach(btn => btn.setAttribute("aria-pressed",String((btn.dataset.size === "mobile") === mobile)));
    }
    devices.forEach(btn=>btn.addEventListener("click",()=>{
      mobile = btn.dataset.size === "mobile";
      size();
    }));
    picker.addEventListener("change",()=>{
      const src = path(p,picker.value);
      // A fresh element keeps preview changes out of the visitor's browser history.
      const next = frame.cloneNode(false);
      next.src = src;
      frame.replaceWith(next);
      frame = next;
      open.href = preview.querySelector(".preview-link").href = src;
      open.firstChild.textContent = picker.value === "index" ? "Open landing page " : "Open selected page ";
    });
    const watch = new ResizeObserver(size);
    watch.observe(stage);
    window.addEventListener("resize",size);
    dialog.addEventListener("close",()=>{
      watch.disconnect();
      window.removeEventListener("resize",size);
      frame.remove();
    },{once:true});
    size();
  }
  return {items, cover, render, mount};
})();
