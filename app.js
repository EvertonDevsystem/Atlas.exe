/* ============================================================
   ATLAS DEV — Script Compartilhado
   Injeta navbar, rodapé, tema escuro/claro, cópia de código
   filtro de busca e botão "voltar ao topo".
   ============================================================ */

document.addEventListener("DOMContentLoaded", () => {

  /* ---------- 1. Mapa de páginas do projeto ---------- */
  const paginas = [
    { href: "index.html",    icon: "bi-cup-hot",        nome: "Java",       dot: "dot-java" },
    { href: "csharp.html",   icon: "bi-hash",           nome: "C#",         dot: "dot-csharp" },
    { href: "python.html",   icon: "bi-filetype-py",    nome: "Python",     dot: "dot-python" },
    { href: "c.html",        icon: "bi-cpu",            nome: "C",          dot: "dot-c" },
    { href: "cpp.html",      icon: "bi-speedometer2",   nome: "C++",        dot: "dot-cpp" },
    { href: "html.html",     icon: "bi-filetype-html",  nome: "HTML5",      dot: "dot-html" },
    { href: "css.html",      icon: "bi-filetype-css",   nome: "CSS3",       dot: "dot-css" },
    { href: "php.html",      icon: "bi-filetype-php",   nome: "PHP",        dot: "dot-php" },
    { href: "mobile.html",   icon: "bi-phone",          nome: "Mobile APK", dot: "dot-mobile" },
    { href: "infografico.html", icon: "bi-diagram-3-fill", nome: "Infográfico Web", dot: "dot-web" },
    { href: "grade.html",    icon: "bi-mortarboard-fill", nome: "Grade Curricular", dot: "dot-web" }
  ];

  const paginaAtual = window.location.pathname.split("/").pop() || "index.html";

  /* ---------- 2. Navbar injetada ---------- */
  const navSlot = document.getElementById("atlas-navbar");
  if (navSlot) {
    const linksLinguagens = paginas.slice(0, 9).map(p => {
      const ativo = paginaAtual === p.href ? "active" : "";
      return `<li class="nav-item"><a class="nav-link ${ativo}" href="${p.href}"><span class="lang-dot ${p.dot}"></span>${p.nome}</a></li>`;
    }).join("");

    const linksExtras = `
      <li class="nav-item"><a class="nav-link ${paginaAtual === "infografico.html" ? "active" : ""}" href="infografico.html"><i class="bi bi-diagram-3-fill me-1"></i>Web Stack</a></li>
      <li class="nav-item"><a class="nav-link ${paginaAtual === "grade.html" ? "active" : ""}" href="grade.html"><i class="bi bi-mortarboard-fill me-1"></i>Grade</a></li>`;

    navSlot.innerHTML = `
      <nav class="navbar navbar-expand-xl navbar-dark navbar-atlas sticky-top shadow">
        <div class="container">
          <a class="navbar-brand text-decoration-none" href="index.html">
            <span class="brand-badge"><i class="bi bi-terminal-fill"></i> ATLAS DEV</span>
          </a>
          <button class="navbar-toggler border-0" type="button" data-bs-toggle="collapse" data-bs-target="#navAtlas">
            <span class="navbar-toggler-icon"></span>
          </button>
          <div class="collapse navbar-collapse" id="navAtlas">
            <ul class="navbar-nav mx-auto mb-2 mb-xl-0 align-items-xl-center">
              ${linksLinguagens}
              ${linksExtras}
            </ul>
            <div class="d-flex align-items-center gap-2 mt-2 mt-xl-0">
              <input id="filtroBusca" class="form-control form-control-sm bg-dark text-white border-secondary"
                     style="width:150px;border-radius:999px;padding-left:.9rem;" type="search"
                     placeholder="Buscar no site...">
              <button id="btnTema" class="btn btn-sm btn-outline-light rounded-circle"
                      title="Alternar tema escuro/claro" style="width:34px;height:34px;">
                <i class="bi bi-moon-stars-fill"></i>
              </button>
            </div>
          </div>
        </div>
      </nav>`;
  }

  /* ---------- 3. Rodapé injetado ---------- */
  const footerSlot = document.getElementById("atlas-footer");
  if (footerSlot) {
    const links = paginas.map(p => `<a href="${p.href}">${p.nome}</a>`).join(" · ");
    footerSlot.innerHTML = `
      <footer>
        <div class="container">
          <div class="row g-4 align-items-center">
            <div class="col-lg-5">
              <div class="footer-brand"><i class="bi bi-terminal-fill me-2 text-info"></i>Atlas Dev — Referência Completa de Programação</div>
              <p class="small mb-0 opacity-75">Material de estudo para o Técnico em Desenvolvimento de Sistemas (Etec): linguagens, ferramentas, exemplos práticos e a grade curricular completa.</p>
            </div>
            <div class="col-lg-7">
              <p class="small mb-1 fw-bold text-white">Navegação rápida</p>
              <p class="small mb-2">${links}</p>
              <p class="small mb-0 opacity-75">Dica: use o botão de tema (lua/sol) no menu para alternar entre modo claro e escuro.</p>
            </div>
          </div>
          <hr class="my-3" style="border-color:rgba(255,255,255,.12)">
          <div class="d-flex flex-wrap justify-content-between gap-2 small opacity-75">
            <span>© 2026 Atlas Dev — Material educacional sem fins lucrativos.</span>
            <span>Feito com <i class="bi bi-heart-fill text-danger"></i> para estudantes de TI.</span>
          </div>
        </div>
      </footer>
      <button id="btnTopo" title="Voltar ao topo"><i class="bi bi-arrow-up fw-bold"></i></button>`;
  }

  /* ---------- 4. Tema escuro/claro persistente ---------- */
  const btnTema = document.getElementById("btnTema");
  const temaSalvo = localStorage.getItem("atlas-theme") || "light";
  if (temaSalvo === "dark") {
    document.documentElement.setAttribute("data-theme", "dark");
    if (btnTema) btnTema.innerHTML = '<i class="bi bi-sun-fill text-warning"></i>';
  }
  if (btnTema) {
    btnTema.addEventListener("click", () => {
      const atual = document.documentElement.getAttribute("data-theme");
      if (atual === "dark") {
        document.documentElement.removeAttribute("data-theme");
        localStorage.setItem("atlas-theme", "light");
        btnTema.innerHTML = '<i class="bi bi-moon-stars-fill"></i>';
      } else {
        document.documentElement.setAttribute("data-theme", "dark");
        localStorage.setItem("atlas-theme", "dark");
        btnTema.innerHTML = '<i class="bi bi-sun-fill text-warning"></i>';
      }
    });
  }

  /* ---------- 5. Realce de sintaxe + botão copiar ---------- */
  if (typeof hljs !== "undefined") hljs.highlightAll();
  document.querySelectorAll(".code-wrap").forEach(w => {
    const btn = document.createElement("button");
    btn.className = "btn btn-sm btn-outline-light btn-copy";
    btn.innerHTML = '<i class="bi bi-clipboard"></i> Copiar';
    btn.onclick = async () => {
      try {
        await navigator.clipboard.writeText(w.querySelector("pre").innerText);
        btn.innerHTML = '<i class="bi bi-check2"></i> Copiado!';
      } catch {
        btn.innerHTML = '<i class="bi bi-x"></i> Erro';
      }
      setTimeout(() => (btn.innerHTML = '<i class="bi bi-clipboard"></i> Copiar'), 1500);
    };
    w.appendChild(btn);
  });

  /* ---------- 6. Filtro de busca em tempo real ---------- */
  const inputBusca = document.getElementById("filtroBusca");
  if (inputBusca) {
    inputBusca.addEventListener("input", e => {
      const q = e.target.value.toLowerCase().trim();
      document.querySelectorAll(".search-item").forEach(el => {
        el.style.display = el.innerText.toLowerCase().includes(q) ? "" : "none";
      });
    });
  }

  /* ---------- 7. Botão voltar ao topo ---------- */
  const btnTopo = document.getElementById("btnTopo");
  if (btnTopo) {
    window.addEventListener("scroll", () => {
      btnTopo.style.display = window.scrollY > 350 ? "block" : "none";
    });
    btnTopo.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  }
});
