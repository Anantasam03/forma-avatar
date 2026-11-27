function Header({ currentPage, savedCount }) {
  return (
    <header className="site-header">
      <a className="brand" href="#generator" aria-label="Forma avatar studio home">
        <span className="brand-mark"><i className="ri-shapes-line" aria-hidden="true" /></span>
        <span>forma<span className="brand-period">.</span></span>
      </a>
      <nav className="header-nav" aria-label="Main navigation">
        <a
          className="header-link"
          href="#generator"
          aria-current={currentPage === "generator" ? "page" : undefined}
        >
          <i className="ri-magic-line" aria-hidden="true" />
          <span>Generator</span>
        </a>
        <a
          className="header-link"
          href="#saved"
          aria-current={currentPage === "saved" ? "page" : undefined}
        >
          <i className="ri-heart-line" aria-hidden="true" />
          <span>Saved</span>
          {savedCount > 0 && <span className="nav-badge">{savedCount}</span>}
        </a>
        <a
          className="header-link"
          href="#api"
          aria-current={currentPage === "api" ? "page" : undefined}
        >
          <i className="ri-code-s-slash-line" aria-hidden="true" />
          <span>API</span>
        </a>
        <span className="header-note"><span className="live-dot" /> YOUR CREATIVE SPACE</span>
        <a className="header-cta" href="#generator">
          Create avatar <i className="ri-arrow-right-line" aria-hidden="true" />
        </a>
      </nav>
    </header>
  );
}

export default Header;
