class custom_navbar extends HTMLElement {
  connectedCallback() {
    // 1. Detect if the browser is currently inside the "pages" folder
    const isInPagesFolder = window.location.pathname.includes("/pages/");

    // 2. Adjust paths dynamically based on the current folder location
    const logoHref = isInPagesFolder ? "../index.html" : "index.html";
    const buildsHref = isInPagesFolder ? "build.html" : "pages/build.html";

    this.innerHTML = `
      <nav class="navbar navbar-expand-lg navbar-light bg-light">
          <!-- Uses the dynamically calculated path for the logo -->
          <a class="navbar-brand" href="${logoHref}">
              <img
                  src="https://avatars.githubusercontent.com/u/69520753?s=96&v=4"
                  alt="Logo"
                  width="30"
                  height="30"
              />
          </a>
          <button
              class="navbar-toggler"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#navbarNav"
              aria-controls="navbarNav"
              aria-expanded="false"
              aria-label="Toggle navigation"
          >
              <span class="navbar-toggler-icon"></span>
          </button>
          <div class="collapse navbar-collapse" id="navbarNav">
              <ul class="navbar-nav">
                  <!-- Uses the dynamically calculated path for the Builds link -->
                  <li class="nav-item">
                      <a class="nav-link" href="${buildsHref}">Builds</a>
                  </li>
              </ul>
          </div>
      </nav>
      `;
  }
}
customElements.define("njn-navbar", custom_navbar);

