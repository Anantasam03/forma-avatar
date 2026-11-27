import { useCallback, useEffect, useRef, useState } from "react";
import "./App.css";
import "remixicon/fonts/remixicon.css";
import { toast, ToastContainer } from "react-toastify";
import {
  avatarStyles,
  createAvatarUrl,
  downloadAvatarUrl,
  favoritesStorageKey,
  getFavoriteKey,
  getNextSeed,
  isValidFavorite,
  maxFavorites,
  maxHistory,
} from "./data/avatarConfig";
import Header from "./components/Header";
import Footer from "./components/Footer";
import PreviewModal from "./components/PreviewModal";
import GeneratorPage from "./pages/GeneratorPage";
import SavedPage from "./pages/SavedPage";
import ApiPage from "./pages/ApiPage";

function App() {
  const [currentPage, setCurrentPage] = useState("generator");
  const [option, setOption] = useState("male");
  const [seed, setSeed] = useState(51);
  const [size, setSize] = useState(512);
  const [format, setFormat] = useState("jpg");
  const [bg, setBg] = useState("");
  const [radius, setRadius] = useState(32);
  const [flip, setFlip] = useState(false);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [favorites, setFavorites] = useState([]);
  const [favoritesReady, setFavoritesReady] = useState(false);
  const [canPersistFavorites, setCanPersistFavorites] = useState(true);
  const [history, setHistory] = useState([{ option: "male", seed: 51, bg: "", radius: 32, flip: false }]);
  const lastPortraitByStyle = useRef({ male: 51 });

  useEffect(() => {
    const syncPageFromHash = () => {
      const hash = window.location.hash.slice(1);
      setCurrentPage(hash === "api" ? "api" : hash === "saved" ? "saved" : "generator");
      const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
      window.setTimeout(() => window.scrollTo({ top: 0, behavior }), 0);
    };

    if (!window.location.hash) window.history.replaceState(null, "", "#generator");
    syncPageFromHash();
    window.addEventListener("hashchange", syncPageFromHash);
    return () => window.removeEventListener("hashchange", syncPageFromHash);
  }, []);

  const selectedStyle = avatarStyles.find((style) => style.value === option);
  const isPhotoStyle = Boolean(selectedStyle?.imageIds);
  const src = selectedStyle
    ? createAvatarUrl(selectedStyle, seed, size, format, { bg, radius, flip })
    : "";

  const pushHistory = useCallback((entry) => {
    setHistory((prev) => {
      const key = `${entry.option}-${entry.seed}-${entry.bg || ""}-${entry.radius ?? 0}-${Boolean(entry.flip)}`;
      const filtered = prev.filter(
        (item) => `${item.option}-${item.seed}-${item.bg || ""}-${item.radius ?? 0}-${Boolean(item.flip)}` !== key,
      );
      return [entry, ...filtered].slice(0, maxHistory);
    });
  }, []);

  useEffect(() => {
    try {
      const savedFavorites = localStorage.getItem(favoritesStorageKey);
      if (savedFavorites) {
        const parsedFavorites = JSON.parse(savedFavorites);
        if (!Array.isArray(parsedFavorites)) throw new Error("Saved favorites are not a list");

        const validFavorites = parsedFavorites
          .filter(isValidFavorite)
          .slice(0, maxFavorites)
          .map((favorite) => ({
            ...favorite,
            size: Number(favorite.size),
            bg: favorite.bg || "",
            radius: typeof favorite.radius === "number" ? favorite.radius : 0,
            flip: Boolean(favorite.flip),
          }));

        if (validFavorites.length !== parsedFavorites.length) {
          toast.info("Some saved avatars were skipped because their settings are no longer supported.");
        }
        setFavorites(validFavorites);
      }
    } catch (error) {
      console.error("Could not load saved avatars", error);
      setCanPersistFavorites(false);
      toast.error("Saved avatars could not be loaded from this browser.");
    }
    setFavoritesReady(true);
  }, []);

  useEffect(() => {
    if (!favoritesReady || !canPersistFavorites) return;

    try {
      localStorage.setItem(favoritesStorageKey, JSON.stringify(favorites));
    } catch (error) {
      console.error("Could not save avatars", error);
      setCanPersistFavorites(false);
      toast.error("Favorites will only be available until this page is closed.");
    }
  }, [favorites, favoritesReady, canPersistFavorites]);

  const selectStyle = (style) => {
    const nextSeed = getNextSeed(style, lastPortraitByStyle.current);
    setOption(style.value);
    setSeed(nextSeed);
    if (style.imageIds) {
      setFormat("jpg");
    } else {
      if (format === "jpg" && selectedStyle?.imageIds) {
        setFormat("svg");
      } else if (format !== "svg" && size > 256) {
        setSize(256);
      }
    }
    pushHistory({ option: style.value, seed: nextSeed, bg, radius, flip });
  };

  const generateAvatar = useCallback(() => {
    if (!selectedStyle) return;
    const nextSeed = getNextSeed(selectedStyle, lastPortraitByStyle.current);
    setSeed(nextSeed);
    pushHistory({ option: selectedStyle.value, seed: nextSeed, bg, radius, flip });
  }, [selectedStyle, bg, radius, flip, pushHistory]);

  useEffect(() => {
    if (currentPage !== "generator" || isPreviewOpen) return undefined;
    const handleKeyDown = (event) => {
      const tag = event.target?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || event.metaKey || event.ctrlKey || event.altKey) {
        return;
      }
      if (event.key === "r" || event.key === "R") {
        event.preventDefault();
        generateAvatar();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [currentPage, isPreviewOpen, generateAvatar]);

  const currentFavoriteKey = getFavoriteKey({ option, seed, size, format, bg, radius, flip });
  const isCurrentFavorite = favorites.some((favorite) => getFavoriteKey(favorite) === currentFavoriteKey);

  const toggleFavorite = () => {
    if (isCurrentFavorite) {
      setFavorites((current) => current.filter((favorite) => getFavoriteKey(favorite) !== currentFavoriteKey));
      return;
    }

    if (favorites.length >= maxFavorites) {
      toast.info(`You can save up to ${maxFavorites} avatars. Remove one to save another.`);
      return;
    }

    const nextFavorite = {
      option,
      seed,
      size,
      format,
      ...(isPhotoStyle ? {} : { bg, radius, flip }),
    };
    setFavorites((current) => [nextFavorite, ...current]);
    toast.success(canPersistFavorites ? "Avatar saved" : "Avatar saved for this session");
  };

  const loadFavorite = (favorite) => {
    if (!isValidFavorite(favorite)) {
      toast.error("This saved avatar is no longer available.");
      return;
    }
    setOption(favorite.option);
    setSeed(favorite.seed);
    setSize(Number(favorite.size));
    setFormat(favorite.format);
    setBg(favorite.bg || "");
    setRadius(typeof favorite.radius === "number" ? favorite.radius : 32);
    setFlip(Boolean(favorite.flip));
    pushHistory({
      option: favorite.option,
      seed: favorite.seed,
      bg: favorite.bg || "",
      radius: typeof favorite.radius === "number" ? favorite.radius : 32,
      flip: Boolean(favorite.flip),
    });
    window.location.hash = "#generator";
    toast.success("Loaded into studio");
  };

  const loadHistoryItem = (item) => {
    const itemStyle = avatarStyles.find((s) => s.value === item.option);
    if (!itemStyle) return;
    setOption(item.option);
    setSeed(item.seed);
    setBg(item.bg || "");
    setRadius(typeof item.radius === "number" ? item.radius : 32);
    setFlip(Boolean(item.flip));
    if (itemStyle.imageIds) {
      setFormat("jpg");
    } else if (format !== "svg" && size > 256) {
      setSize(256);
    }
  };

  const removeFavorite = (favoriteToRemove) => {
    const targetKey = getFavoriteKey(favoriteToRemove);
    setFavorites((current) => current.filter((favorite) => getFavoriteKey(favorite) !== targetKey));
  };

  const clearAllFavorites = () => {
    setFavorites([]);
    toast.info("Cleared all saved avatars");
  };

  const importFavorites = (parsed) => {
    if (!Array.isArray(parsed)) {
      toast.error("Invalid JSON file. Expected an array of saved avatars.");
      return;
    }
    const valid = parsed.filter(isValidFavorite).map((fav) => ({
      ...fav,
      size: Number(fav.size),
      bg: fav.bg || "",
      radius: typeof fav.radius === "number" ? fav.radius : 0,
      flip: Boolean(fav.flip),
    }));
    if (valid.length === 0) {
      toast.error("No valid avatars found in that file.");
      return;
    }
    setFavorites((current) => {
      const merged = [...current];
      const existingKeys = new Set(current.map(getFavoriteKey));
      for (const item of valid) {
        if (merged.length >= maxFavorites) break;
        const key = getFavoriteKey(item);
        if (!existingKeys.has(key)) {
          existingKeys.add(key);
          merged.push(item);
        }
      }
      return merged;
    });
    toast.success(`Imported avatars into your collection`);
  };

  const copyText = async (text, successMessage) => {
    try {
      await navigator.clipboard.writeText(text);
      toast.success(successMessage);
    } catch {
      toast.error("Could not access clipboard");
    }
  };

  const changeFormat = (event) => {
    const nextFormat = event.target.value;
    setFormat(nextFormat);
    if (!isPhotoStyle && nextFormat !== "svg" && size > 256) setSize(256);
  };

  const downloadAvatar = () => downloadAvatarUrl(
    src,
    `forma-${option}`,
    format,
    () => toast.info("Opened the image in a new tab to save"),
  );

  const copyAvatar = () => copyText(src, "Avatar link copied");

  const copyEmbedCode = () => {
    const embedCode = `<img src="${src}" alt="Avatar" width="${size}" height="${size}" />`;
    return copyText(embedCode, "Embed code copied");
  };

  const shareAvatar = async () => {
    if (!src) return;
    if (typeof navigator.share !== "function") {
      await copyAvatar();
      return;
    }
    try {
      await navigator.share({
        title: "My new avatar",
        text: "Check out my new avatar!",
        url: src,
      });
    } catch (error) {
      if (!(error instanceof Error && error.name === "AbortError")) {
        toast.error("Could not share this avatar");
      }
    }
  };

  return (
    <main className="avatar-app" id="top">
      <div className="background-grid" aria-hidden="true" />
      <div className="ambient-orb ambient-orb-one" aria-hidden="true" />
      <div className="ambient-orb ambient-orb-two" aria-hidden="true" />

      <div className="app-shell">
        <Header currentPage={currentPage} savedCount={favorites.length} />

        {currentPage === "generator" && (
          <GeneratorPage
            option={option}
            seed={seed}
            size={size}
            format={format}
            bg={bg}
            radius={radius}
            flip={flip}
            src={src}
            selectedStyle={selectedStyle}
            isPhotoStyle={isPhotoStyle}
            isCurrentFavorite={isCurrentFavorite}
            favoritesReady={favoritesReady}
            savedCount={favorites.length}
            history={history}
            onSelectStyle={selectStyle}
            onSeedChange={(nextSeed) => setSeed(nextSeed)}
            onSizeChange={setSize}
            onFormatChange={changeFormat}
            onBgChange={setBg}
            onRadiusChange={setRadius}
            onFlipToggle={() => setFlip((prev) => !prev)}
            onGenerate={generateAvatar}
            onToggleFavorite={toggleFavorite}
            onOpenPreview={() => setIsPreviewOpen(true)}
            onCopyUrl={copyAvatar}
            onCopyEmbed={copyEmbedCode}
            onDownload={downloadAvatar}
            onShare={shareAvatar}
            onLoadHistoryItem={loadHistoryItem}
          />
        )}

        {currentPage === "saved" && (
          <SavedPage
            favorites={favorites}
            onLoadFavorite={loadFavorite}
            onRemoveFavorite={removeFavorite}
            onCopyUrl={(url) => copyText(url, "Avatar link copied")}
            onDownloadFavorite={(url, styleSlug, favFormat) => downloadAvatarUrl(
              url,
              `forma-${styleSlug}`,
              favFormat,
              () => toast.info("Opened the image in a new tab to save"),
            )}
            onClearAll={clearAllFavorites}
            onImportFavorites={importFavorites}
          />
        )}

        {currentPage === "api" && (
          <ApiPage
            src={src}
            size={size}
            format={format}
            seed={seed}
            selectedStyle={selectedStyle}
            isPhotoStyle={isPhotoStyle}
            bg={bg}
            radius={radius}
            flip={flip}
            onCopyText={copyText}
          />
        )}

        <Footer currentPage={currentPage} />
      </div>

      <PreviewModal
        isOpen={isPreviewOpen}
        src={src}
        styleLabel={selectedStyle?.label || "Avatar"}
        size={size}
        format={format}
        onClose={() => setIsPreviewOpen(false)}
        onDownload={downloadAvatar}
        onCopyUrl={copyAvatar}
      />

      <ToastContainer position="top-center" theme="dark" />
    </main>
  );
}

export default App;
