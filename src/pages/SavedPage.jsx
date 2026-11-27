import { useRef, useState } from "react";
import { avatarStyles, createAvatarUrl, getFavoriteKey, maxFavorites } from "../data/avatarConfig";

function SavedPage({
  favorites,
  onLoadFavorite,
  onRemoveFavorite,
  onCopyUrl,
  onDownloadFavorite,
  onClearAll,
  onImportFavorites,
}) {
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [confirmClear, setConfirmClear] = useState(false);
  const fileInputRef = useRef(null);

  const filteredFavorites = favorites.filter((favorite) => {
    const style = avatarStyles.find((s) => s.value === favorite.option);
    if (!style) return false;
    if (categoryFilter !== "all" && style.category !== categoryFilter) return false;
    if (!searchQuery.trim()) return true;
    const query = searchQuery.trim().toLowerCase();
    return (
      style.label.toLowerCase().includes(query)
      || String(favorite.seed).toLowerCase().includes(query)
      || favorite.format.toLowerCase().includes(query)
    );
  });

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(favorites, null, 2)], { type: "application/json" });
    const objectUrl = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = objectUrl;
    link.download = `forma-saved-avatars-${Date.now()}.json`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(objectUrl);
  };

  const handleFileChange = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        onImportFavorites(parsed);
      } catch {
        onImportFavorites(null);
      }
    };
    reader.readAsText(file);
    event.target.value = "";
  };

  return (
    <section className="saved-page" id="saved" aria-labelledby="saved-title">
      <div className="page-intro">
        <div className="eyebrow">
          <span /> YOUR COLLECTION <span className="eyebrow-index">02 / 03</span>
        </div>
        <div className="saved-page-header">
          <div>
            <h1 id="saved-title">Saved <span>avatars.</span></h1>
            <p>Keep your favorite looks organized, download them anytime, or load one back into the studio.</p>
          </div>
          <div className="saved-header-actions">
            <span className="saved-total">{favorites.length} / {maxFavorites} saved</span>
            <a className="api-back-link" href="#generator">
              <i className="ri-add-line" aria-hidden="true" /> Create new
            </a>
          </div>
        </div>
      </div>

      {favorites.length > 0 && (
        <div className="saved-toolbar">
          <div className="saved-search">
            <i className="ri-search-line" aria-hidden="true" />
            <input
              type="search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search by style, seed, or format..."
              aria-label="Search saved avatars"
            />
          </div>

          <div className="saved-toolbar-right">
            <div className="style-filter-tabs" role="tablist" aria-label="Filter saved avatars">
              <button
                type="button"
                role="tab"
                aria-selected={categoryFilter === "all"}
                className={categoryFilter === "all" ? "is-active" : ""}
                onClick={() => setCategoryFilter("all")}
              >
                All
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={categoryFilter === "illustrated"}
                className={categoryFilter === "illustrated" ? "is-active" : ""}
                onClick={() => setCategoryFilter("illustrated")}
              >
                Illustrated
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={categoryFilter === "photo"}
                className={categoryFilter === "photo" ? "is-active" : ""}
                onClick={() => setCategoryFilter("photo")}
              >
                Photos
              </button>
            </div>

            <div className="saved-bulk-actions">
              <button type="button" className="toolbar-btn" onClick={handleExportJson} title="Export collection as JSON">
                <i className="ri-download-line" aria-hidden="true" />
                <span>Export</span>
              </button>
              <button
                type="button"
                className="toolbar-btn"
                onClick={() => fileInputRef.current?.click()}
                title="Import collection from JSON"
              >
                <i className="ri-upload-line" aria-hidden="true" />
                <span>Import</span>
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="application/json"
                onChange={handleFileChange}
                hidden
              />
              {confirmClear ? (
                <button
                  type="button"
                  className="toolbar-btn is-danger"
                  onClick={() => {
                    onClearAll();
                    setConfirmClear(false);
                  }}
                  onMouseLeave={() => setConfirmClear(false)}
                >
                  <i className="ri-check-line" aria-hidden="true" />
                  <span>Confirm clear</span>
                </button>
              ) : (
                <button
                  type="button"
                  className="toolbar-btn is-danger-ghost"
                  onClick={() => setConfirmClear(true)}
                  title="Clear all saved avatars"
                >
                  <i className="ri-delete-bin-line" aria-hidden="true" />
                  <span>Clear</span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {favorites.length === 0 ? (
        <div className="saved-empty saved-empty-large">
          <i className="ri-heart-add-line" aria-hidden="true" />
          <span>Your collection is waiting.</span>
          <p>Tap the heart on any avatar in the studio to save it here for quick access, or import an existing JSON backup.</p>
          <div className="saved-empty-actions">
            <a className="action-button generate-button saved-empty-cta" href="#generator">
              <i className="ri-magic-line" aria-hidden="true" /> Open generator
            </a>
            <button
              type="button"
              className="action-button download-button saved-empty-cta"
              onClick={() => fileInputRef.current?.click()}
            >
              <i className="ri-upload-line" aria-hidden="true" /> Import JSON
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="application/json"
              onChange={handleFileChange}
              hidden
            />
          </div>
        </div>
      ) : filteredFavorites.length === 0 ? (
        <div className="saved-empty">
          <i className="ri-filter-off-line" aria-hidden="true" />
          <span>No matching avatars</span>
          <p>Try clearing your search or switching category filters.</p>
        </div>
      ) : (
        <div className="saved-gallery-grid">
          {filteredFavorites.map((favorite) => {
            const favoriteStyle = avatarStyles.find((style) => style.value === favorite.option);
            if (!favoriteStyle) return null;

            const favoriteSrc = createAvatarUrl(favoriteStyle, favorite.seed, favorite.size, favorite.format, {
              bg: favorite.bg,
              radius: favorite.radius,
              flip: favorite.flip,
            });
            const favoriteKey = getFavoriteKey(favorite);

            return (
              <article className="saved-avatar-card" key={favoriteKey}>
                <button
                  type="button"
                  className="saved-avatar-open"
                  onClick={() => onLoadFavorite(favorite)}
                  aria-label={`Load saved ${favoriteStyle.label} avatar into generator`}
                >
                  <img src={favoriteSrc} alt={`${favoriteStyle.label} avatar`} loading="lazy" />
                  <span><i className="ri-edit-line" aria-hidden="true" /> Load in studio</span>
                </button>
                <div className="saved-avatar-info">
                  <div className="saved-avatar-title">
                    <strong>{favoriteStyle.label}</strong>
                    <span>{favorite.size}px · {favorite.format.toUpperCase()}</span>
                  </div>
                  <div className="saved-avatar-seed" title={String(favorite.seed)}>
                    Seed: {favorite.seed}
                  </div>
                </div>
                <div className="saved-avatar-actions">
                  <button
                    type="button"
                    onClick={() => onCopyUrl(favoriteSrc)}
                    aria-label={`Copy ${favoriteStyle.label} avatar URL`}
                    title="Copy URL"
                  >
                    <i className="ri-file-copy-line" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onDownloadFavorite(favoriteSrc, favorite.option, favorite.format)}
                    aria-label={`Download ${favoriteStyle.label} avatar`}
                    title="Download"
                  >
                    <i className="ri-download-2-line" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    className="is-remove"
                    onClick={() => onRemoveFavorite(favorite)}
                    aria-label={`Remove saved ${favoriteStyle.label} avatar`}
                    title="Remove"
                  >
                    <i className="ri-delete-bin-6-line" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}

export default SavedPage;
