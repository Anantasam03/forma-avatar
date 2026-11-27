import { useState } from "react";
import {
  avatarFormats,
  avatarSizes,
  avatarStyles,
  backgroundPresets,
  createAvatarUrl,
  radiusPresets,
} from "../data/avatarConfig";

function GeneratorPage({
  option,
  seed,
  size,
  format,
  bg,
  radius,
  flip,
  src,
  selectedStyle,
  isPhotoStyle,
  isCurrentFavorite,
  favoritesReady,
  savedCount,
  history,
  onSelectStyle,
  onSeedChange,
  onSizeChange,
  onFormatChange,
  onBgChange,
  onRadiusChange,
  onFlipToggle,
  onGenerate,
  onToggleFavorite,
  onOpenPreview,
  onCopyUrl,
  onCopyEmbed,
  onDownload,
  onShare,
  onLoadHistoryItem,
}) {
  const [styleFilter, setStyleFilter] = useState("all");
  const [loadedSrc, setLoadedSrc] = useState("");
  const isImageLoading = Boolean(src) && loadedSrc !== src;

  const availableFormats = isPhotoStyle
    ? avatarFormats.filter((item) => item.value === "jpg")
    : avatarFormats;
  const availableSizes = !isPhotoStyle && format !== "svg"
    ? avatarSizes.filter((avatarSize) => avatarSize <= 256)
    : avatarSizes;

  const filteredStyles = styleFilter === "all"
    ? avatarStyles
    : avatarStyles.filter((item) => item.category === styleFilter);

  const activeRadiusPreset = radiusPresets.find((item) => item.value === radius) || radiusPresets[2];

  return (
    <section className="hero-layout" id="generator" aria-labelledby="page-title">
      <div className="intro-panel">
        <div className="eyebrow">
          <span /> AVATAR STUDIO <span className="eyebrow-index">01 / 03</span>
        </div>
        <h1 id="page-title">A little more <span>you.</span></h1>
        <p className="intro-copy">
          Make a profile picture with personality. Pick a style, customize colors and shape, and take it wherever you go.
        </p>

        <div className="intro-features">
          <div className="intro-details">
            <div className="detail-icon"><i className="ri-magic-line" aria-hidden="true" /></div>
            <div>
              <strong>20 curated styles</strong>
              <span>Portraits, illustrations, pixel art, robots &amp; more.</span>
            </div>
          </div>
          <div className="intro-details">
            <div className="detail-icon"><i className="ri-palette-line" aria-hidden="true" /></div>
            <div>
              <strong>Custom seeds &amp; themes</strong>
              <span>Type your name, pick a backdrop, or press <kbd>R</kbd> to roll.</span>
            </div>
          </div>
        </div>

        <div className="intro-quick-links">
          <a className="intro-pill-link" href="#saved">
            <i className="ri-heart-line" aria-hidden="true" />
            <span>Saved collection ({savedCount})</span>
          </a>
          <a className="intro-pill-link" href="#api">
            <i className="ri-code-s-slash-line" aria-hidden="true" />
            <span>Developer API</span>
          </a>
        </div>

        <div className="intro-footer">
          <span>01</span><span className="footer-line" /><span>CREATE YOUR AVATAR</span>
        </div>
      </div>

      <section className="studio-card" aria-label="Avatar creator">
        <div className="studio-topline">
          <div>
            <span className="studio-kicker">THE CREATOR</span>
            <h2>Your new profile pic</h2>
          </div>
          <span className="studio-status">
            <span /> {isImageLoading ? "LOADING" : "READY"}
          </span>
        </div>

        <div className="preview-stage">
          <div className="preview-halo" aria-hidden="true" />
          <div className="preview-orbit preview-orbit-one" aria-hidden="true" />
          <div className="preview-orbit preview-orbit-two" aria-hidden="true" />
          <span className="orbit-spark orbit-spark-one" aria-hidden="true"><i className="ri-sparkling-2-fill" /></span>
          <span className="orbit-spark orbit-spark-two" aria-hidden="true"><i className="ri-asterisk" /></span>

          <button
            className={`favorite-toggle${isCurrentFavorite ? " is-favorite" : ""}`}
            type="button"
            onClick={onToggleFavorite}
            aria-pressed={isCurrentFavorite}
            disabled={!favoritesReady}
            aria-label={isCurrentFavorite ? "Remove avatar from saved" : "Save avatar"}
          >
            <i className={isCurrentFavorite ? "ri-heart-fill" : "ri-heart-line"} aria-hidden="true" />
            <span>{isCurrentFavorite ? "Saved" : "Save"}</span>
          </button>

          <button
            className="avatar-preview-trigger"
            type="button"
            onClick={onOpenPreview}
            aria-label="Open a larger avatar preview"
            disabled={!src}
          >
            <span
              className="avatar-frame"
              style={{
                borderRadius: isPhotoStyle ? "36px" : activeRadiusPreset.previewRadius,
              }}
            >
              {isImageLoading && (
                <span className="avatar-loader" aria-hidden="true">
                  <i className="ri-loader-4-line" />
                </span>
              )}
              <img
                key={src}
                src={src || "/avt.png"}
                alt={selectedStyle ? `${selectedStyle.label} avatar preview` : "Avatar preview"}
                className={`avatar-image${isImageLoading ? " is-loading" : ""}`}
                style={{
                  borderRadius: isPhotoStyle ? "30px" : activeRadiusPreset.previewRadius,
                }}
                onLoad={() => setLoadedSrc(src)}
                onError={() => setLoadedSrc(src)}
              />
            </span>
          </button>

          <div className="preview-caption"><span className="live-dot" /> CLICK TO PREVIEW</div>
        </div>

        {history.length > 1 && (
          <div className="history-strip" aria-label="Recent avatars">
            <span className="history-label">Recent</span>
            <div className="history-items">
              {history.map((item, idx) => {
                const itemStyle = avatarStyles.find((s) => s.value === item.option);
                if (!itemStyle) return null;
                const itemSrc = createAvatarUrl(itemStyle, item.seed, 128, itemStyle.imageIds ? "jpg" : "svg", {
                  bg: item.bg,
                  radius: item.radius,
                  flip: item.flip,
                });
                const isActive = item.option === option
                  && String(item.seed) === String(seed)
                  && (item.bg || "") === bg
                  && (item.radius ?? 0) === radius
                  && Boolean(item.flip) === flip;
                return (
                  <button
                    key={`${item.option}-${item.seed}-${idx}`}
                    type="button"
                    className={`history-thumb${isActive ? " is-active" : ""}`}
                    onClick={() => onLoadHistoryItem(item)}
                    title={`Restore ${itemStyle.label} (${item.seed})`}
                    aria-label={`Restore recent ${itemStyle.label} avatar`}
                  >
                    <img src={itemSrc} alt="" loading="lazy" />
                  </button>
                );
              })}
            </div>
          </div>
        )}

        <div className="controls">
          <div className="section-heading">
            <label id="style-label">Choose your style</label>
            <div className="style-filter-tabs" role="tablist" aria-label="Filter avatar styles">
              <button
                type="button"
                role="tab"
                aria-selected={styleFilter === "all"}
                className={styleFilter === "all" ? "is-active" : ""}
                onClick={() => setStyleFilter("all")}
              >
                All ({avatarStyles.length})
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={styleFilter === "illustrated"}
                className={styleFilter === "illustrated" ? "is-active" : ""}
                onClick={() => setStyleFilter("illustrated")}
              >
                Illustrated
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={styleFilter === "photo"}
                className={styleFilter === "photo" ? "is-active" : ""}
                onClick={() => setStyleFilter("photo")}
              >
                Photos
              </button>
            </div>
          </div>

          <div className="style-grid" role="group" aria-labelledby="style-label">
            {filteredStyles.map((style) => (
              <button
                key={style.value}
                type="button"
                className={`style-option${option === style.value ? " is-selected" : ""}`}
                onClick={() => onSelectStyle(style)}
                aria-pressed={option === style.value}
              >
                <i className={style.icon} aria-hidden="true" />
                <span>{style.label}</span>
                {option === style.value && <i className="ri-check-line selected-check" aria-hidden="true" />}
              </button>
            ))}
          </div>

          {!isPhotoStyle && (
            <div className="customizer-box">
              <div className="seed-row">
                <label className="export-field seed-field" htmlFor="avatar-seed">
                  <span>Custom seed (name or text)</span>
                  <div className="seed-input-wrap">
                    <input
                      id="avatar-seed"
                      type="text"
                      value={seed}
                      maxLength={48}
                      placeholder="e.g. alex, forma-studio"
                      onChange={(event) => onSeedChange(event.target.value)}
                    />
                    <button
                      type="button"
                      onClick={onGenerate}
                      title="Generate random seed (R)"
                      aria-label="Generate random seed"
                    >
                      <i className="ri-dice-line" aria-hidden="true" />
                    </button>
                  </div>
                </label>

                <div className="export-field flip-field">
                  <span>Orientation</span>
                  <button
                    type="button"
                    className={`flip-toggle${flip ? " is-active" : ""}`}
                    onClick={onFlipToggle}
                    aria-pressed={flip}
                  >
                    <i className="ri-arrow-left-right-line" aria-hidden="true" />
                    <span>{flip ? "Flipped" : "Normal"}</span>
                  </button>
                </div>
              </div>

              <div className="customizer-row">
                <div className="customizer-group">
                  <span className="customizer-label">Backdrop</span>
                  <div className="swatch-row" role="group" aria-label="Background color">
                    {backgroundPresets.map((preset) => (
                      <button
                        key={preset.label}
                        type="button"
                        className={`swatch-btn${bg === preset.value ? " is-selected" : ""}`}
                        onClick={() => onBgChange(preset.value)}
                        title={preset.label}
                        aria-label={`${preset.label} background`}
                        aria-pressed={bg === preset.value}
                      >
                        <span
                          className={`swatch-dot${preset.value === "" ? " is-none" : ""}`}
                          style={preset.value ? { backgroundColor: preset.swatch } : undefined}
                        />
                      </button>
                    ))}
                    <label className="swatch-picker" title="Custom background color">
                      <input
                        type="color"
                        value={bg ? `#${bg}` : "#d3f36b"}
                        onChange={(event) => onBgChange(event.target.value.replace("#", ""))}
                        aria-label="Pick custom background color"
                      />
                      <i className="ri-dropper-line" aria-hidden="true" />
                    </label>
                  </div>
                </div>

                <div className="customizer-group">
                  <span className="customizer-label">Shape</span>
                  <div className="shape-pills" role="group" aria-label="Avatar corner radius">
                    {radiusPresets.map((preset) => (
                      <button
                        key={preset.label}
                        type="button"
                        className={`shape-pill${radius === preset.value ? " is-selected" : ""}`}
                        onClick={() => onRadiusChange(preset.value)}
                        aria-pressed={radius === preset.value}
                      >
                        {preset.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          <div className="export-options">
            <label className="export-field" htmlFor="avatar-size">
              <span>Image size</span>
              <select id="avatar-size" value={size} onChange={(event) => onSizeChange(Number(event.target.value))}>
                {availableSizes.map((avatarSize) => (
                  <option key={avatarSize} value={avatarSize}>{avatarSize} × {avatarSize}px</option>
                ))}
              </select>
            </label>
            <label className="export-field" htmlFor="avatar-format">
              <span>File format</span>
              <select id="avatar-format" value={format} onChange={onFormatChange}>
                {availableFormats.map((item) => (
                  <option key={item.value} value={item.value}>{item.label}</option>
                ))}
              </select>
            </label>
          </div>
          <p className="export-note">
            {isPhotoStyle
              ? "Portrait photos export as JPG up to 1000px."
              : "SVG scales freely; raster formats support up to 256px."}
          </p>

          <label className="section-heading url-label" htmlFor="avatar-url">
            <span>YOUR AVATAR LINK</span><span>SHARE IT ANYWHERE</span>
          </label>
          <div className="url-field">
            <i className="ri-link-m" aria-hidden="true" />
            <input id="avatar-url" readOnly value={src} aria-label="Avatar image URL" />
            <button type="button" onClick={onCopyEmbed} disabled={!src} aria-label="Copy HTML embed tag" title="Copy <img> embed">
              <i className="ri-code-line" aria-hidden="true" />
            </button>
            <button type="button" onClick={onCopyUrl} disabled={!src} aria-label="Copy avatar URL" title="Copy URL">
              <i className="ri-file-copy-line" aria-hidden="true" />
            </button>
          </div>

          <div className="action-row">
            <button type="button" onClick={onGenerate} className="action-button generate-button">
              <i className="ri-refresh-line" aria-hidden="true" /> Make another
            </button>
            <button type="button" onClick={onDownload} className="action-button download-button" disabled={!src}>
              <i className="ri-download-2-line" aria-hidden="true" /> Download
            </button>
          </div>

          <button type="button" className="share-button" onClick={onShare} disabled={!src}>
            <i className="ri-share-line" aria-hidden="true" /> Share avatar
          </button>

          <div className="card-note">
            <i className="ri-shield-check-line" aria-hidden="true" /> Free to use <span /> No sign-up needed
          </div>
        </div>
      </section>
    </section>
  );
}

export default GeneratorPage;
