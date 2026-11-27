function Footer({ currentPage }) {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <a className="footer-brand" href="#generator">
          <span className="brand-mark"><i className="ri-shapes-line" aria-hidden="true" /></span>
          <span>forma<span className="brand-period">.</span></span>
        </a>
        <p>A little more you, wherever you need to be.</p>
        <nav className="footer-links" aria-label="Footer navigation">
          <a href="#generator" aria-current={currentPage === "generator" ? "page" : undefined}>Generator</a>
          <a href="#saved" aria-current={currentPage === "saved" ? "page" : undefined}>Saved avatars</a>
          <a href="#api" aria-current={currentPage === "api" ? "page" : undefined}>API quickstart</a>
        </nav>
        <a className="footer-top-link" href={`#${currentPage}`}>
          Back to top <i className="ri-arrow-up-line" aria-hidden="true" />
        </a>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} FORMA STUDIO</span>
        <span>Illustration by DiceBear · Photos by Pravatar</span>
      </div>
    </footer>
  );
}

export default Footer;
