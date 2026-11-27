export const avatarStyles = [
  { label: "Male", value: "male", category: "photo", icon: "ri-user-3-line", url: "https://i.pravatar.cc/", imageIds: [51, 52, 53, 54, 55, 56, 57, 59, 60, 61, 63, 65, 67, 68, 69, 70] },
  { label: "Female", value: "female", category: "photo", icon: "ri-user-smile-line", url: "https://i.pravatar.cc/", imageIds: [25, 26, 27, 28, 30, 31, 32, 34, 35, 36, 38, 39, 41, 42, 43, 44, 45, 47, 48, 49] },
  { label: "Illustration", value: "illustration", category: "illustrated", icon: "ri-palette-line", dicebearStyle: "avataaars" },
  { label: "Cartoon", value: "cartoon", category: "illustrated", icon: "ri-emotion-happy-line", dicebearStyle: "adventurer" },
  { label: "Sketchy", value: "sketchy", category: "illustrated", icon: "ri-pencil-line", dicebearStyle: "croodles" },
  { label: "Robots", value: "robots", category: "illustrated", icon: "ri-robot-2-line", dicebearStyle: "bottts" },
  { label: "Pixel art", value: "art", category: "illustrated", icon: "ri-gamepad-line", dicebearStyle: "pixel-art" },
  { label: "Adventurer", value: "adventurer-neutral", category: "illustrated", icon: "ri-compass-3-line", dicebearStyle: "adventurer-neutral" },
  { label: "Big ears", value: "big-ears", category: "illustrated", icon: "ri-user-voice-line", dicebearStyle: "big-ears" },
  { label: "Big smile", value: "big-smile", category: "illustrated", icon: "ri-emotion-line", dicebearStyle: "big-smile" },
  { label: "Lorelei", value: "lorelei", category: "illustrated", icon: "ri-user-heart-line", dicebearStyle: "lorelei" },
  { label: "Micah", value: "micah", category: "illustrated", icon: "ri-brush-line", dicebearStyle: "micah" },
  { label: "Notionists", value: "notionists", category: "illustrated", icon: "ri-quill-pen-line", dicebearStyle: "notionists" },
  { label: "Open Peeps", value: "open-peeps", category: "illustrated", icon: "ri-group-line", dicebearStyle: "open-peeps" },
  { label: "Shapes", value: "shapes", category: "illustrated", icon: "ri-shapes-line", dicebearStyle: "shapes" },
  { label: "Fun emoji", value: "fun-emoji", category: "illustrated", icon: "ri-emotion-laugh-line", dicebearStyle: "fun-emoji" },
  { label: "Toon head", value: "toon-head", category: "illustrated", icon: "ri-user-smile-line", dicebearStyle: "toon-head" },
  { label: "Thumbs", value: "thumbs", category: "illustrated", icon: "ri-thumb-up-line", dicebearStyle: "thumbs" },
  { label: "Personas", value: "personas", category: "illustrated", icon: "ri-user-star-line", dicebearStyle: "personas" },
  { label: "Identicon", value: "identicon", category: "illustrated", icon: "ri-qr-code-line", dicebearStyle: "identicon" },
];

export const avatarSizes = [128, 256, 512, 1000];

export const avatarFormats = [
  { value: "svg", label: "SVG" },
  { value: "png", label: "PNG" },
  { value: "jpg", label: "JPG" },
  { value: "webp", label: "WebP" },
  { value: "avif", label: "AVIF" },
];

export const backgroundPresets = [
  { label: "Default", value: "", swatch: "transparent" },
  { label: "Lime", value: "d3f36b", swatch: "#d3f36b" },
  { label: "Paper", value: "f3f0e8", swatch: "#f3f0e8" },
  { label: "Sky", value: "b6e3f4", swatch: "#b6e3f4" },
  { label: "Lavender", value: "c0aede", swatch: "#c0aede" },
  { label: "Peach", value: "ffd5dc", swatch: "#ffd5dc" },
  { label: "Slate", value: "1b201a", swatch: "#1b201a" },
];

export const radiusPresets = [
  { label: "Square", value: 0, previewRadius: "8px" },
  { label: "Soft", value: 18, previewRadius: "20px" },
  { label: "Squircle", value: 32, previewRadius: "34px" },
  { label: "Circle", value: 50, previewRadius: "999px" },
];

export const favoritesStorageKey = "forma-avatar-favorites";
export const maxFavorites = 24;
export const maxHistory = 6;

/**
 * Build the avatar image URL for either Pravatar portraits or DiceBear illustrations.
 */
export const createAvatarUrl = (style, seed, size, format, customizations = {}) => {
  if (!style) return "";
  if (style.imageIds) return `${style.url}${size}?img=${seed}`;

  const params = new URLSearchParams({
    seed: String(seed || "forma"),
    size: String(size),
  });

  if (customizations.bg) {
    params.set("backgroundColor", customizations.bg.replace(/^#/, ""));
  }
  if (typeof customizations.radius === "number" && customizations.radius > 0) {
    params.set("radius", String(customizations.radius));
  }
  if (customizations.flip) {
    params.set("flip", "true");
  }

  return `https://api.dicebear.com/11.x/${style.dicebearStyle}/${format}?${params.toString()}`;
};

/**
 * Generate a fresh random seed or portrait ID for a given style.
 */
export const getNextSeed = (style, lastPortraitMap = {}) => {
  if (style.imageIds) {
    const lastId = lastPortraitMap[style.value];
    const pool = style.imageIds.filter((id) => id !== lastId);
    const nextId = pool[Math.floor(Math.random() * pool.length)];
    lastPortraitMap[style.value] = nextId;
    return nextId;
  }
  return Math.random().toString(36).slice(2, 10);
};

/**
 * Validate a saved favorite object loaded from localStorage or JSON import.
 */
export const isValidFavorite = (favorite) => {
  if (!favorite || typeof favorite !== "object") return false;
  const style = avatarStyles.find((item) => item.value === favorite.option);
  const favoriteSize = Number(favorite.size);
  if (!style || !avatarSizes.includes(favoriteSize)) return false;

  const validSeed = style.imageIds
    ? style.imageIds.includes(Number(favorite.seed))
    : typeof favorite.seed === "string" && favorite.seed.trim().length > 0 && favorite.seed.length <= 64;
  const validFormat = style.imageIds
    ? favorite.format === "jpg"
    : avatarFormats.some((item) => item.value === favorite.format);
  const validRasterSize = style.imageIds || favorite.format === "svg" || favoriteSize <= 256;

  return validSeed && validFormat && validRasterSize;
};

/**
 * Normalize a favorite entry for consistent comparison and storage.
 */
export const getFavoriteKey = (fav) => (
  `${fav.option}-${fav.seed}-${fav.size}-${fav.format}-${fav.bg || ""}-${fav.radius ?? 0}-${Boolean(fav.flip)}`
);

/**
 * Trigger a browser download for an avatar URL, falling back to a new tab if CORS blocks fetch.
 */
export const downloadAvatarUrl = async (url, filenamePrefix = "avatar", format = "png", onFallback) => {
  if (!url) return;
  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error("Download failed");
    const blob = await response.blob();
    const objectUrl = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = objectUrl;
    link.download = `${filenamePrefix}-${Date.now()}.${format}`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(objectUrl);
  } catch {
    window.open(url, "_blank", "noopener,noreferrer");
    if (onFallback) onFallback();
  }
};
