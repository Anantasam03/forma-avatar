import { useState } from "react";
import { avatarStyles } from "../data/avatarConfig";

function ApiPage({
  src,
  size,
  format,
  seed,
  selectedStyle,
  isPhotoStyle,
  bg,
  radius,
  flip,
  onCopyText,
}) {
  const [snippetTab, setSnippetTab] = useState("html");

  const snippets = {
    html: `<img\n  src="${src}"\n  alt="User avatar"\n  width="${size}"\n  height="${size}"\n  loading="lazy"\n/>`,
    react: `export function UserAvatar() {\n  return (\n    <img\n      src="${src}"\n      alt="User avatar"\n      width={${size}}\n      height={${size}}\n      className="rounded-full"\n    />\n  );\n}`,
    fetch: `const response = await fetch("${src}");\nconst blob = await response.blob();\nconst objectUrl = URL.createObjectURL(blob);`,
    curl: `curl -L "${src}" -o avatar.${format}`,
  };

  const illustratedStyles = avatarStyles.filter((item) => item.dicebearStyle);

  return (
    <section className="api-page" id="api" aria-labelledby="api-title">
      <div className="api-intro">
        <div className="eyebrow">
          <span /> DEVELOPER QUICKSTART <span className="eyebrow-index">03 / 03</span>
        </div>
        <h1 id="api-title">Your avatar, <span>anywhere.</span></h1>
        <p>Use the same free, keyless image endpoints behind Forma in your own apps, prototypes, or user profiles.</p>
      </div>

      <section className="api-current-card" aria-labelledby="api-current-title">
        <div className="api-section-heading">
          <div className="api-current-meta">
            <img src={src} alt="Current avatar thumbnail" className="api-thumb" />
            <div>
              <span className="studio-kicker">LIVE ENDPOINT</span>
              <h2 id="api-current-title">
                {selectedStyle?.label || "Current"} · {size}px · {format.toUpperCase()}
              </h2>
            </div>
          </div>
          <a className="api-back-link" href="#generator">
            <i className="ri-arrow-left-line" aria-hidden="true" /> Edit in studio
          </a>
        </div>

        <p className="api-description">
          This URL reflects your active studio selection ({isPhotoStyle ? `photo #${seed}` : `seed "${seed}"`}
          {!isPhotoStyle && bg ? `, bg #${bg}` : ""}
          {!isPhotoStyle && radius > 0 ? `, radius ${radius}%` : ""}
          {!isPhotoStyle && flip ? ", flipped" : ""}).
        </p>

        <div className="api-code-block">
          <code>{src}</code>
          <button type="button" onClick={() => onCopyText(src, "Avatar URL copied")}>
            <i className="ri-file-copy-line" aria-hidden="true" /> Copy URL
          </button>
        </div>

        <div className="api-snippet-box">
          <div className="api-snippet-header">
            <div className="style-filter-tabs" role="tablist" aria-label="Code snippet language">
              {[
                { id: "html", label: "HTML" },
                { id: "react", label: "React" },
                { id: "fetch", label: "JavaScript" },
                { id: "curl", label: "cURL" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={snippetTab === tab.id}
                  className={snippetTab === tab.id ? "is-active" : ""}
                  onClick={() => setSnippetTab(tab.id)}
                >
                  {tab.label}
                </button>
              ))}
            </div>
            <button
              type="button"
              className="toolbar-btn"
              onClick={() => onCopyText(snippets[snippetTab], `${snippetTab.toUpperCase()} snippet copied`)}
            >
              <i className="ri-file-copy-line" aria-hidden="true" /> Copy snippet
            </button>
          </div>
          <pre className="api-pre"><code>{snippets[snippetTab]}</code></pre>
        </div>
      </section>

      <div className="api-doc-grid">
        <article className="api-doc-card">
          <span className="api-card-icon"><i className="ri-shapes-line" aria-hidden="true" /></span>
          <h2>Illustrated avatars (DiceBear)</h2>
          <p>Deterministic SVG and raster avatars from any text seed. Supports custom background colors, radius, and horizontal flip.</p>
          <div className="api-template-row">
            <code>https://api.dicebear.com/11.x/{"{style}"}/{"{format}"}?seed={"{seed}"}&amp;size={"{size}"}</code>
            <button
              type="button"
              onClick={() => onCopyText(
                "https://api.dicebear.com/11.x/{style}/{format}?seed={seed}&size={size}",
                "DiceBear endpoint copied",
              )}
            >
              Copy
            </button>
          </div>
          <a href="https://www.dicebear.com/integrations/http-api/" target="_blank" rel="noreferrer">
            DiceBear API docs <i className="ri-arrow-up-right-line" aria-hidden="true" />
          </a>
        </article>

        <article className="api-doc-card">
          <span className="api-card-icon"><i className="ri-user-smile-line" aria-hidden="true" /></span>
          <h2>Portrait photos (Pravatar)</h2>
          <p>Real photographic portraits served as JPG. Pass any supported image ID and pixel size up to 1000px.</p>
          <div className="api-template-row">
            <code>https://i.pravatar.cc/{"{size}"}?img={"{id}"}</code>
            <button
              type="button"
              onClick={() => onCopyText("https://i.pravatar.cc/{size}?img={id}", "Pravatar endpoint copied")}
            >
              Copy
            </button>
          </div>
          <a href="https://pravatar.cc/" target="_blank" rel="noreferrer">
            Pravatar docs <i className="ri-arrow-up-right-line" aria-hidden="true" />
          </a>
        </article>
      </div>

      <section className="api-params-card" aria-labelledby="api-slugs-title">
        <div className="api-section-heading">
          <div>
            <span className="studio-kicker">STYLE DIRECTORY</span>
            <h2 id="api-slugs-title">Supported DiceBear style slugs</h2>
          </div>
        </div>
        <p className="api-description">Click any style slug below to copy it for use in your DiceBear API URLs.</p>
        <div className="slug-grid">
          {illustratedStyles.map((style) => (
            <button
              key={style.value}
              type="button"
              className="slug-chip"
              onClick={() => onCopyText(style.dicebearStyle, `Copied "${style.dicebearStyle}"`)}
              title={`Copy ${style.dicebearStyle}`}
            >
              <i className={style.icon} aria-hidden="true" />
              <span>{style.label}</span>
              <code>{style.dicebearStyle}</code>
            </button>
          ))}
        </div>
      </section>

      <p className="api-usage-note">
        <i className="ri-information-line" aria-hidden="true" />
        Public APIs are provided by third parties. Check their current terms and rate limits before using them in production.
      </p>
    </section>
  );
}

export default ApiPage;
