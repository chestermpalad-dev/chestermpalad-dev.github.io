/* Portfolio data and presentation. All image paths are relative to index.html. */
(() => {
  "use strict";
  const byId = (id) => document.getElementById(id);
  const projects = [
    {
      name: "TheSync",
      file: "TheSync",
      art: "sync",
      category: "Capstone · CSTC Sariaya",
      intro:
        "A research defense workspace that connects manuscripts, recorded discussions and revisions. Students and panelists can follow each comment through to verification.",
      tech: [
        "Node.js",
        "MySQL",
        "Python",
        "AssemblyAI",
        "Express.js",
        "FastAPI",
        "spaCy",
        "TF-IDF",
        "Google Drive API",
        "JavaScript",
        "HTML5",
        "CSS3",
      ],
      challenge:
        "After a defense, a student needs to know what to change, who suggested it and whether the panel accepted the revision. When recordings and manuscript notes live in different places, that history is hard to follow.",
      role: "I built the web application and connected the defense workflow to a transcription and language processing pipeline. I separated access for students, panelists and chairpersons, including department-level permissions.",
      steps: [
        "Before the defense, a research group submits its manuscript through Google Drive. The chairperson schedules the session and assigns the panel.",
        "During the session, panelists can annotate the manuscript and record comments. The system saves the discussion with the defense record.",
        "AssemblyAI separates speakers in the transcript. A Python service extracts key concepts and suggests revision items for review.",
        "Students mark revisions complete. A panelist or chairperson checks the updated manuscript and verifies each item.",
      ],
      decision:
        "The recording stays available alongside the suggested checklist. A reviewer can return to the original discussion when a transcript is ambiguous, and only a reviewer can verify the change.",
      link: ["Visit website", "https://thesyncsystem.online/", "layout"],
    },
    {
      name: "Veylnook",
      file: "Veylnook",
      art: "vault",
      category: "Independent · Productivity",
      intro:
        "Save a reference once, then find it by title, tag or collection from any device.",
      tech: ["React", "Tailwind CSS", "Supabase", "JavaScript", "PostgreSQL"],
      challenge:
        "A useful reference can be hard to find again when it is buried in open tabs or saved in a different browser. I wanted a library that I could search from a phone or laptop.",
      role: "I built the React interface and connected the bookmark collection to Supabase authentication and storage. I used Tailwind CSS to keep browsing and saving links comfortable on smaller screens.",
      steps: [
        "Sign in to open a personal collection of bookmarks.",
        "Save a URL with a meaningful title, choose a collection and add tags.",
        "Use search, tags or favorites to narrow the list and return to the original page.",
      ],
      decision:
        "Collections give a link a home, while tags let it belong to several topics. A useful API reference can appear in both a project collection and a search for authentication.",
      link: ["Visit website", "https://veylnook.vercel.app/", "layout"],
    },
    {
      name: "ResolveNest",
      file: "ResolveNest",
      art: "nest",
      category: "Independent · Customer support",
      intro:
        "A shared support inbox where teams can assign tickets, keep internal notes and review suggested replies before contacting a customer.",
      tech: ["JavaScript", "Node.js", "PostgreSQL", "REST APIs", "TOTP"],
      challenge:
        "When a support request changes hands, the next agent needs the customer’s history, the steps already taken and a clear owner for the next reply.",
      role: "I worked on the ticket queue, workspace access and account security. I also built an assisted drafting flow that lets the agent review and edit a suggestion before sending it.",
      steps: [
        "Organize incoming tickets by priority, status and assignee.",
        "Review the conversation and leave private notes for other agents in the workspace.",
        "Consult knowledge base articles, edit a suggested response and send the approved reply.",
        "Track ticket changes and account activity for later review.",
      ],
      decision:
        "The workspace boundary matters at every step. Membership and roles determine who can see or change a ticket. Two-factor authentication adds a second check at sign-in.",
      link: [
        "Visit website",
        "https://resolvenest-chestermpalad.vercel.app/",
        "layout",
      ],
    },
    {
      name: "Bilynzo",
      file: "Bilynzo",
      art: "vault",
      category: "Independent · Marketplace",
      intro: "A Philippine marketplace where shoppers can browse local listings and sellers can manage products and orders.",
      tech: ["Next.js", "React", "TypeScript", "NextAuth", "libSQL"],
      challenge: "A shopper wants to compare products quickly. A seller needs to know which orders need attention. How can both use the same marketplace comfortably on a phone?",
      role: "I built the responsive storefront, connected listings and orders to a SQLite-compatible database, and added Google sign-in with NextAuth.",
      steps: [
        "Browse categories and open a listing to review the product and price.",
        "Add items to the cart and review the order at checkout.",
        "Use the seller dashboard to manage listings and follow incoming orders.",
      ],
      decision: "I separated the seller and administrator tools from the storefront so shoppers can focus on products while sellers have a dedicated place to manage orders.",
      link: ["Visit website", "https://bilynzo.vercel.app/", "layout"],
    },
    {
      name: "RiChes",
      file: "RiChes",
      art: "nest",
      category: "Independent · Personal planning",
      intro: "A planner for mapping out goals, scheduling milestones and tracking expenses, with a shared space for two.",
      tech: ["React", "TypeScript", "Cloudflare Workers", "Cloudflare D1"],
      challenge: "A goal like saving for a trip involves a deadline, smaller tasks and a budget. Keeping those details in separate apps makes it easy to lose track of the next step.",
      role: "I built the goal roadmaps, calendar and budget tracker in React and connected them to a Cloudflare Workers backend with D1 storage.",
      steps: [
        "Break a goal into milestones and plan when to work on them.",
        "Review upcoming dates on the calendar and record expenses in the budget tracker.",
        "Invite a partner to plan shared goals together.",
      ],
      decision: "I made partner planning optional so someone can start with a personal roadmap and invite a partner when they have a goal in common.",
      link: ["Visit website", "https://riches.chesterpalad-dev.workers.dev/", "layout"],
    },
  ];
  const tags = (items) =>
    '<div class="tags">' +
    items.map((t) => "<span>" + t + "</span>").join("") +
    "</div>";
  const link = (entry, css = "inline-link") =>
    entry
      ? `<a href="${entry[1]}" target="_blank" rel="noopener noreferrer" class="${css}">${icon(entry[2])}${entry[0]}</a>`
      : "";
  const screen = (project, device) =>
    "assets/" + project.file + device + ".png";
  const projectFolders = [
    {
      slug: "full-stack",
      name: "Full-Stack Development",
      noun: "projects",
      covers: [screen(projects[1], "Web"), screen(projects[0], "Web")],
      glyph: "layers",
      items: projects,
    },
    {
      slug: "web-design",
      name: "Web Design & Front-End",
      noun: "website prototypes",
      covers: ["assets/concepts/isla.webp", "assets/concepts/pala.webp"],
      glyph: "layout",
      items: conceptStudio.items,
      concepts: true,
    },
  ];
  const album = byId("project-folders"),
    gallery = byId("project-collection");
  const projectCount = (f) => f.items.length + " " + f.noun;
  album.innerHTML = projectFolders
    .map(
      (f) => `
    <button type="button" class="folder project-folder" data-album="${f.slug}" aria-controls="project-collection">
      <span class="folder-icon" aria-hidden="true">
        ${f.covers.map((src) => `<img fetchpriority="low" decoding="async" src="${src}" alt="">`).join("")}
        <span>${icon(f.glyph)}</span>
      </span>
      <strong>${f.name}</strong><small>${projectCount(f)}</small>
      <span class="inline-link">View folder${icon("next")}</span>
    </button>`,
    )
    .join("");

  function projectCard(p, index, folder) {
    const action = folder.concepts
      ? 'data-concept="' + index + '"'
      : 'data-project="' + index + '"';
    const preview = folder.concepts
      ? conceptStudio.cover(p)
      : `<span class="hardware"><span class="mock-web"><img loading="lazy" alt="" src="${screen(p, "Web")}"></span>
        <span class="mock-mobile"><img loading="lazy" alt="" src="${screen(p, "Mobile")}"></span></span>`;
    return `<article class="project${!folder.concepts && index === 0 ? " featured" : ""}">
      <button type="button" class="art ${p.art}" ${action} aria-label="View ${p.name} ${folder.concepts ? "prototype" : "case study"}">
        ${preview}
      </button>
      <div class="project-content">
        <span class="meta">${p.category}</span><h4>${p.name}</h4><p>${p.intro}</p>
        <div class="project-end"><button class="btn" aria-label="Full details for ${p.name}" type="button" ${action}>${icon("book")}Full details</button></div>
      </div>
    </article>`;
  }

  function displayProjects(folder, focus = false) {
    const previous = gallery.dataset.album;
    album.hidden = !!folder;
    gallery.hidden = !folder;
    if (!folder) {
      gallery.replaceChildren();
      delete gallery.dataset.album;
      if (previous && focus)
        album
          .querySelector('[data-album="' + previous + '"]')
          .focus({ preventScroll: true });
      return;
    }
    if (previous !== folder.slug) {
      gallery.dataset.album = folder.slug;
      gallery.innerHTML = `
        <div class="collection-header project-header">
          <button type="button" id="all-projects" class="inline-link">${icon("previous")}All folders</button>
          <h3>${folder.name}</h3>
          <span>${projectCount(folder)}</span>
        </div>
        <div class="project-grid">${folder.items.map((p, i) => projectCard(p, i, folder)).join("")}</div>`;
      byId("all-projects").addEventListener("click", () => {
        activate(byId("tab-projects"), true, null, true);
        revealWork();
      });
    }
    if (focus) byId("all-projects").focus({ preventScroll: true });
  }
  album.querySelectorAll("[data-album]").forEach((b) =>
    b.addEventListener("click", () => {
      activate(
        byId("tab-projects"),
        true,
        projectFolders.find((f) => f.slug === b.dataset.album),
        true,
      );
      revealWork();
    }),
  );
  gallery.addEventListener("click", (e) => {
    const trigger = e.target.closest("[data-concept]");
    if (!trigger) return;
    const project = conceptStudio.items[Number(trigger.dataset.concept)];
    showDetail(
      project.category,
      conceptStudio.render(project) +
        `
      <div class="case-copy">
        <div><h3>Design approach</h3><p>${project.decision}</p></div>
        <div><h3>Tech stack</h3>${tags(["HTML5", "CSS3", ...project.tech])}</div>
        <div class="actions"><a class="btn" href="#contact" id="discuss-concept">${icon("mail")}Discuss a similar project</a></div>
      </div>`,
    );
    conceptStudio.mount(body, project, detail);
    byId("discuss-concept").addEventListener("click", (e) => {
      if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
      const subject = byId("contact-form").elements.subject;
      if (
        !subject.value.trim() ||
        subject.value === subject.dataset.suggested
      ) {
        subject.value = "Project inquiry about a site like " + project.name;
        subject.dataset.suggested = subject.value;
      }
      source = null;
      detail.close();
      byId("contact-form").elements.name.focus({ preventScroll: true });
    });
  });

  const groups = stack.concat([
    {
      title: "Application techniques",
      items: [
        ["WebSockets", "activity"],
        ["JWT", "code"],
        ["Two-factor auth", "phone"],
        ["Role-based access", "layers"],
        ["spaCy", "book"],
        ["TF-IDF", "database"],
      ],
    },
  ]);
  byId("stack").innerHTML = groups
    .map(
      (s) => `
    <article class="tool-group"><h3>${s.title}</h3>
    <div class="tools">${s.items
      .map(
        ([name, glyph]) =>
          `<div class="tool">${
            techLogoFiles[name]
              ? `<img src="assets/logos/${techLogoFiles[name]}" alt="" loading="lazy" width="34" height="34">`
              : `<span>${icon(glyph)}</span>`
          }${name}</div>`,
      )
      .join("")}</div></article>`,
    )
    .join("");

  const detail = byId("detail-dialog"),
    body = byId("detail-body"),
    zoom = byId("zoom");
  const image = byId("zoom-image"),
    zoomToggle = byId("zoom-toggle"),
    scroller = zoom.querySelector(".zoom-scroll");
  let source;
  function showDetail(context, markup) {
    byId("context").textContent = context;
    body.innerHTML = markup;
    if (!detail.open) {
      source = document.activeElement;
      detail.showModal();
    }
    detail.scrollTop = 0;
    byId("close-detail").focus({ preventScroll: true });
  }
  detail.addEventListener("close", () => {
    if (source?.isConnected) source.focus({ preventScroll: true });
  });
  for (const [dialog, button] of [
    [detail, "close-detail"],
    [zoom, "close-zoom"],
  ]) {
    byId(button).addEventListener("click", () => dialog.close());
    dialog.addEventListener("click", (e) => {
      if (e.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      if (
        e.clientX < rect.left ||
        e.clientX > rect.right ||
        e.clientY < rect.top ||
        e.clientY > rect.bottom
      )
        dialog.close();
    });
  }
  function magnify(large, x = 0.5, y = 0.5) {
    zoom.classList.toggle("large", large);
    zoomToggle.innerHTML = icon(large ? "fit" : "zoom");
    zoomToggle.setAttribute("aria-label", large ? "Fit image" : "Zoom in");
    scroller.scrollLeft = large
      ? x * image.offsetWidth - scroller.clientWidth / 2
      : 0;
    scroller.scrollTop = large
      ? y * image.offsetHeight - scroller.clientHeight / 2
      : 0;
  }
  function viewImage(img) {
    image.alt = img.alt;
    image.onload = () =>
      image.style.setProperty("--natural", image.naturalWidth + "px");
    image.src = img.src;
    byId("zoom-caption").textContent = img.alt;
    zoom.showModal();
    magnify(false);
  }
  zoomToggle.addEventListener("click", () =>
    magnify(!zoom.classList.contains("large")),
  );
  image.addEventListener("click", (e) => {
    const r = image.getBoundingClientRect();
    magnify(
      !zoom.classList.contains("large"),
      (e.clientX - r.x) / r.width,
      (e.clientY - r.y) / r.height,
    );
  });
  function projectDetail(p) {
    showDetail(
      p.category,
      `
      <h2 id="detail-title">${p.name}</h2><p class="summary">${p.intro}</p>
      <div class="media-tools">
        <div class="switch" role="group" aria-label="Project preview">
          <button type="button" data-device="Web" aria-pressed="true">${icon("screen")}Desktop</button>
          <button type="button" data-device="Mobile" aria-pressed="false">${icon("phone")}Mobile</button>
        </div>
        <button type="button" class="inline-link" id="enlarge">${icon("zoom")}Enlarge</button>
      </div>
      <button type="button" class="screen-stage ${p.art}" aria-label="Enlarge project preview"><img alt=""></button>
      <div class="case-copy">
        <div><h3>The problem</h3><p>${p.challenge}</p></div>
        <div><h3>My contribution</h3><p>${p.role}</p></div>
        <div><h3>How it works</h3><ul>${p.steps.map((s) => "<li>" + s + "</li>").join("")}</ul></div>
        <div><h3>Design decision</h3><p>${p.decision}</p></div>
        <div><h3>Tech stack</h3>${tags(p.tech)}</div>
        <div class="actions">${link(p.link, "btn primary")}</div>
      </div>`,
    );
    const panel = body.querySelector(".screen-stage"),
      img = panel.querySelector("img");
    const devices = body.querySelectorAll("[data-device]");
    function select(device) {
      devices.forEach((b) =>
        b.setAttribute("aria-pressed", String(device === b.dataset.device)),
      );
      panel.classList.toggle("mobile", device === "Mobile");
      img.src = screen(p, device);
      img.alt =
        p.name +
        (device === "Mobile" ? " mobile" : " desktop") +
        " interface preview";
    }
    devices.forEach((b) =>
      b.addEventListener("click", () => select(b.dataset.device)),
    );
    select(matchMedia("(max-width:600px)").matches ? "Mobile" : "Web");
    [byId("enlarge"), panel].forEach((b) =>
      b.addEventListener("click", () => viewImage(img)),
    );
  }
  document.addEventListener("click", (e) => {
    const button = e.target.closest("[data-project]");
    if (button) projectDetail(projects[Number(button.dataset.project)]);
  });

  // One record per credential. Repeated files remain individually downloadable.
  const fcc = (slug, title, date, description, copies = 1) => ({
    slug,
    title,
    date,
    description,
    copies,
    type: "Developer certification",
    verify:
      "https://freecodecamp.org/certification/fcc-c56f79cb-4e6f-492b-ad56-a36e4175e3d7/" +
      (slug === "relational-database" ? "relational-databases" : slug) +
      "-v9",
  });
  const hr = (slug, title, id, description, copies = 1) => ({
    slug,
    title,
    id,
    description,
    copies,
    date: "December 16, 2026",
    type: /^software|^frontend/.test(slug)
      ? "Role certification"
      : "Skills certification",
  });
  const event = (
    slug,
    title,
    date,
    description,
    issuer = "CSTC Sariaya",
    type = "Recognition",
  ) => ({
    slug,
    title,
    date,
    description,
    issuer,
    type,
    copies: 1,
  });
  const folders = [
    {
  name: "freeCodeCamp",
  dir: "freecodecamp",
  items: [
    fcc(
      "responsive-web-design",
      "Responsive Web Design",
      "November 23, 2026",
      "Building accessible pages with semantic HTML, responsive layouts, CSS Grid and Flexbox."
    ),
    fcc(
      "javascript",
      "JavaScript",
      "November 25, 2026",
      "Developing interactive applications using JavaScript, algorithms and programming fundamentals."
    ),
    fcc(
      "front-end-development-libraries",
      "Front-End Development Libraries",
      "December 13, 2026",
      "Building interactive interfaces with reusable components, state changes and event handling."
    ),
    fcc(
      "python",
      "Python",
      "December 14, 2026",
      "Applying Python programming fundamentals, data structures, algorithms and problem-solving techniques."
    ),
    fcc(
      "relational-database",
      "Relational Database",
      "December 16, 2026",
      "Designing PostgreSQL tables, writing SQL queries and using Bash scripts to work with relational data."
    ),
    fcc(
      "back-end-development-and-apis",
      "Back-End Development and APIs",
      "December 17, 2026",
      "Building server-side applications and RESTful APIs using Node.js and Express.js."
    )
  ]
},
    {
      name: "HackerRank",
      dir: "hackerrank",
      items: [
        hr(
          "angular-basic",
          "Angular (Basic)",
          "112BDA9C79C5",
          "Angular components, templates, data binding and services for building web interfaces.",
        ),
        hr(
          "frontend-developer-react",
          "Frontend Developer (React)",
          "27E5C9DBB815",
          "A role-based assessment covering React components, JavaScript and styling for front-end applications.",
        ),
        hr(
          "java-basic",
          "Java (Basic)",
          "A4579AD4BC63",
          "Java language fundamentals, classes, control flow and common data structures.",
        ),
        hr(
          "javascript-basic",
          "JavaScript (Basic)",
          "F7C8C4E0D451",
          "Working with functions, objects, arrays and scope in JavaScript.",
        ),
        hr(
          "node-js-basic",
          "Node.js (Basic)",
          "DFC5817FA07E",
          "Server-side JavaScript fundamentals, modules and asynchronous operations in Node.js.",
        ),
        hr(
          "problem-solving-basic",
          "Problem Solving (Basic)",
          "7074AE44E130",
          "Breaking coding problems into steps and using arrays, strings and basic algorithms to solve them.",
        ),
        hr(
          "problem-solving-intermediate",
          "Problem Solving (Intermediate)",
          "6522ADB8A5FD",
          "Choosing data structures and algorithms that handle more demanding input sizes efficiently.",
        ),
        hr(
          "react-basic",
          "React (Basic)",
          "C76BB4E64E9B",
          "Building components, passing props and updating the interface when state changes.",
        ),
        hr(
          "rest-api-intermediate",
          "REST API (Intermediate)",
          "86EFF442F310",
          "Retrieving paginated API results and filtering, combining and transforming JSON responses.",
        ),
        hr(
          "software-engineer-intern",
          "Software Engineer Intern",
          "526FCFF98A76",
          "A skills assessment for an entry-level engineering role covering coding, problem solving and SQL.",
        ),
        hr(
          "software-engineer",
          "Software Engineer",
          "5389D9431604",
          "A software engineering assessment covering problem solving, SQL and working with APIs.",
        ),
        hr(
          "sql-basic",
          "SQL (Basic)",
          "54ED027C3439",
          "Selecting, filtering and sorting records, joining tables and calculating aggregate values.",
        ),
        hr(
          "sql-intermediate",
          "SQL (Intermediate)",
          "21E70BB71FD7",
          "Using multi-table joins, grouping and subqueries to answer questions about relational data.",
        ),
        hr(
          "css-basic",
          "CSS (Basic)",
          "7F40058CE79D",
          "Styling web pages using CSS selectors, layouts and responsive design.",
        ),
        hr(
          "javascript-intermediate",
          "JavaScript (Intermediate)",
          "3CA801081FB8",
          "Working with intermediate JavaScript concepts and asynchronous programming.",
        ),
        hr(
          "node-js-intermediate",
          "Node.js (Intermediate)",
          "60F22B064F23",
          "Applying intermediate server-side JavaScript and Node.js concepts.",
        ),
        hr(
          "python-basic",
          "Python (Basic)",
          "3212ABC561F5",
          "Applying Python programming fundamentals, functions and data structures.",
        ),
        hr(
          "sql-advanced",
          "SQL (Advanced)",
          "B82A37ECAFE2",
          "Working with advanced SQL queries and complex relational database operations.",
        ),
        hr(
          "c-sharp-basic",
          "C# (Basic)",
          "268FEC8B26AF",
          "Applying C# programming fundamentals and object-oriented programming concepts.",
        ),
        hr(
          "angular-intermediate",
          "Angular (Intermediate)",
          "53C68068DA45",
          "Developing Angular applications using intermediate framework concepts.",
        ),
      ],
    },
    {
      name: "Seminars & events",
      dir: "seminars-and-events",
      items: [
        event(
          "limitless-2026-capstone-project-presentation",
          "IT Capstone Project Presentation",
          "December 7, 2026",
          "Presented the capstone project at the LIMITLESS celebration, explaining its implementation and practical applications.",
        ),
        event(
          "itxp-2026-design-figma",
          "ITXP 2026 · DESIGN",
          "October 17, 2026",
          "Participated in “Transforming Ideas into Interfaces with Figma,” a workshop on interface design and turning concepts into screen layouts.",
        ),
        event(
          "itxp-2026-create-canva",
          "ITXP 2026 · CREATE",
          "September 12, 2026",
          "Participated in “Unleashing Your Creativity with Canva,” a workshop on visual communication and creative design.",
        ),
        event(
          "elevate-seminar-2024",
          "ELEVATE Seminar",
          "November 23, 2024",
          "Attended “Behind the Screens,” a seminar exploring system and web administration.",
          "SYNTAX",
          "Seminar participation",
        ),
      ],
    },
  ];
  const folderList = byId("folders"),
    collection = byId("collection");
  const thumb = (c) => "assets/thumbs/" + c.slug + ".webp";
  const file = (f, c, i = c.copyIndex) =>
    "assets/certificates/" +
    f.dir +
    "/" +
    c.slug +
    (i ? "-copy-" + (i + 1) : "") +
    ".png";
  // Display one copy of each registered certificate.
  for (const folder of folders) {
    folder.items = folder.items.map((c) => ({ ...c, copyIndex: 0 }));
  }
  const count = (f) => f.items.length + " certificates";
  folderList.innerHTML = folders
    .map(
      (f, i) => `
    <button type="button" class="folder" data-folder="${i}">
      <span class="folder-icon" aria-hidden="true"><img src="${thumb(f.items[0])}" loading="lazy" alt=""><img src="${thumb(f.items[1])}" loading="lazy" alt=""><span>${icon("award")}</span></span>
      <strong>${f.name}</strong><small>${count(f)}</small><span class="inline-link">${icon("folder")}View folder</span>
    </button>`,
    )
    .join("");
  function certificate(f, items, i) {
    const c = items[i];
    const field = (title, text) =>
      `<div><dt>${title}</dt><dd>${text}</dd></div>`;
    const downloads = `<a class="btn primary" href="${file(f, c)}" download>${icon("file")}Download PNG</a>`;
    showDetail(
      f.name +
        " · " +
        (i + 1) +
        " of " +
        items.length +
        (c.copyIndex ? " · Duplicate" : ""),
      `
      <h2 id="detail-title">${c.title}</h2>
      <p class="summary">${c.description}</p>
      <button type="button" class="credential-img" aria-label="Enlarge certificate"><img src="${file(f, c)}" alt="${c.title} certificate for Chester Mikhail Palad"></button>
      <div class="credential-footer"><button type="button" id="enlarge" class="inline-link">${icon("zoom")}Enlarge</button>
      ${c.verify ? link(["Verify credential", c.verify, "award"]) : ""}</div>
      <dl class="credential-list">
        ${field("Issuer", c.issuer || f.name)}${field("Issued", c.date)}${field("Type", c.type)}${c.id ? field("Certificate ID", c.id) : ""}
      </dl>
      <div class="credential-footer"><div class="actions">${downloads}</div>
      ${
        items.length > 1
          ? `<div class="dialog-step">
          <button type="button" class="icon-btn" aria-label="Previous certificate" data-step="-1">${icon("previous")}</button>
          <button type="button" class="icon-btn" aria-label="Next certificate" data-step="1">${icon("next")}</button></div>`
          : ""
      }</div>`,
    );
    const preview = body.querySelector(".credential-img");
    [preview, byId("enlarge")].forEach((b) =>
      b.addEventListener("click", () =>
        viewImage(preview.querySelector("img")),
      ),
    );
    body.querySelectorAll("[data-step]").forEach((b) =>
      b.addEventListener("click", () => {
        certificate(
          f,
          items,
          (i + Number(b.dataset.step) + items.length) % items.length,
        );
      }),
    );
  }
  function openFolder(button) {
    const f = folders[Number(button.dataset.folder)];
    folderList.hidden = true;
    collection.hidden = false;
    collection.innerHTML = `
      <div class="collection-header">
        <div><button id="all-folders" type="button" class="inline-link">${icon("folder")}All folders</button>
        <h3>${f.name}</h3><p id="match-count" role="status"></p></div>
        <label class="search-label">${icon("search")}<input type="search" aria-label="Search certificates" placeholder="Search certificates"></label>
      </div>
      <div class="certificate-list"></div>
      ${
        f.dir === "seminars-and-events"
          ? `<details class="events"><summary>Other events attended</summary>
         <ul><li>Quezon Province Agri-Fishery Research Forum 2026</li><li>ITSC 2026 · IGNiTe</li><li>ITSC 2025 · ELEVATE</li><li>ITSC 2023 · LIFT-OFF</li></ul></details>`
          : ""
      }`;
    const list = collection.querySelector(".certificate-list"),
      search = collection.querySelector("input");
    let results;
    function filter() {
      const query = search.value.toLowerCase().trim();
      results = f.items.filter((c) =>
        [c.title, c.description, c.date, c.id, c.issuer, c.type, f.name]
          .join(" ")
          .toLowerCase()
          .includes(query),
      );
      byId("match-count").textContent = query
        ? results.length
          ? results.length + " of " + f.items.length + " certificates"
          : "No matches. Try another name or date."
        : count(f);
      list.innerHTML = results
        .map(
          (c, i) => `<button class="cert-tile" type="button" data-cert="${i}">
        <img src="${thumb(c)}" alt="" loading="lazy"><span class="cert-info"><strong>${c.title}</strong>
        <small>${c.date}${c.copyIndex ? " · Duplicate" : ""}</small></span></button>`,
        )
        .join("");
    }
    list.addEventListener("click", (e) => {
      const tile = e.target.closest("[data-cert]");
      if (tile) certificate(f, results, Number(tile.dataset.cert));
    });
    search.addEventListener("input", filter);
    filter();
    const back = byId("all-folders");
    back.addEventListener("click", () => {
      collection.hidden = true;
      folderList.hidden = false;
      button.focus({ preventScroll: true });
      revealWork();
    });
    back.focus({ preventScroll: true });
    revealWork();
  }
  folderList
    .querySelectorAll("[data-folder]")
    .forEach((b) => b.addEventListener("click", () => openFolder(b)));

  const tabs = [...document.querySelectorAll(".tabs [role=tab]")];
  const work = byId("portfolio");
  function revealWork(instant = false) {
    work
      .querySelector(".work-header")
      .scrollIntoView({
        block: "start",
        behavior: instant || motion.matches ? "instant" : "smooth",
      });
  }
  function activate(tab, update, folder = null, focusFolder = false) {
    if (tab.id === "tab-projects") displayProjects(folder, focusFolder);
    if (tab.id === "tab-certifications" && !collection.hidden) {
      collection.hidden = true;
      folderList.hidden = false;
    }
    tabs.forEach((b) => {
      const on = b === tab;
      b.setAttribute("aria-selected", String(on));
      b.tabIndex = on ? 0 : -1;
      byId(b.getAttribute("aria-controls")).hidden = !on;
    });
    const hash = "#" + (folder?.slug || tab.getAttribute("aria-controls"));
    if (update && location.hash !== hash) {
      try {
        history.pushState(null, "", hash);
      } catch {
        location.hash = hash;
      }
    }
    if (
      work.querySelector(".work-header").getBoundingClientRect().top <
      byId("top").offsetHeight
    )
      revealWork();
  }
  tabs.forEach((tab, i) => {
    tab.addEventListener("click", () => activate(tab, true));
    tab.addEventListener("keydown", (e) => {
      const index = {
        ArrowRight: (i + 1) % tabs.length,
        ArrowLeft: (i + tabs.length - 1) % tabs.length,
        Home: 0,
        End: tabs.length - 1,
      }[e.key];
      if (index === undefined) return;
      e.preventDefault();
      tabs[index].focus({ preventScroll: true });
      activate(tabs[index], true);
    });
  });
  function fromHash(initial = false) {
    const key = location.hash.slice(1);
    const folder = projectFolders.find((f) => f.slug === key);
    const tab = folder
      ? byId("tab-projects")
      : tabs.find((t) => t.getAttribute("aria-controls") === key);
    if (tab) {
      activate(tab, false, folder);
      // Native anchor scrolling may run after deferred scripts and hide the tabs.
      const align = () =>
        requestAnimationFrame(() => {
          if (location.hash.slice(1) === key) revealWork(initial);
        });
      if (initial && document.readyState !== "complete")
        addEventListener("load", align, { once: true });
      else align();
    }
  }
  document
    .querySelectorAll(
      'a[href="#projects"],a[href="#certifications"],a[href="#stack"]',
    )
    .forEach((a) => {
      a.addEventListener("click", (e) => {
        if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        const destination = byId("tab-" + a.hash.slice(1));
        activate(destination, true);
        destination.focus({ preventScroll: true });
        revealWork();
      });
    });
  addEventListener("hashchange", () => {
    if (zoom.open) zoom.close();
    if (detail.open) detail.close();
    fromHash();
  });
  fromHash(true);
})();
