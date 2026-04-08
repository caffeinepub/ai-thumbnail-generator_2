import { useActor } from "@caffeineai/core-infrastructure";
import {
  type ReactNode,
  createContext,
  useCallback,
  useContext,
  useState,
} from "react";
import { createActor } from "../backend";
import type {
  Category,
  GeneratedThumbnail,
  Style,
  ThumbnailInput,
} from "../types/thumbnail";

// ---- Type helpers ----
type BackendCategory =
  | { "#tech": null }
  | { "#news": null }
  | { "#gaming": null }
  | { "#motivation": null };
type BackendStyle =
  | { "#bold": null }
  | { "#clickbait": null }
  | { "#dark": null }
  | { "#viral": null };

interface BackendGenerateResponse {
  id: bigint;
  title: string;
  category: BackendCategory;
  style: BackendStyle;
  image: { url: string };
  createdAt: bigint;
}

interface BackendActor {
  generateThumbnail: (req: {
    title: string;
    category: BackendCategory;
    style: BackendStyle;
  }) => Promise<BackendGenerateResponse>;
}

function toBackendCategory(cat: Category): BackendCategory {
  if (cat === "news") return { "#news": null };
  if (cat === "gaming") return { "#gaming": null };
  if (cat === "motivation") return { "#motivation": null };
  return { "#tech": null };
}

function toBackendStyle(s: Style): BackendStyle {
  if (s === "clickbait") return { "#clickbait": null };
  if (s === "dark") return { "#dark": null };
  if (s === "viral") return { "#viral": null };
  return { "#bold": null };
}

function categoryFromBackend(cat: BackendCategory): Category {
  if ("#news" in cat) return "news";
  if ("#gaming" in cat) return "gaming";
  if ("#motivation" in cat) return "motivation";
  return "tech";
}

function styleFromBackend(s: BackendStyle): Style {
  if ("#clickbait" in s) return "clickbait";
  if ("#dark" in s) return "dark";
  if ("#viral" in s) return "viral";
  return "bold";
}

// ---- Context ----
interface ThumbnailContextValue {
  generate: (input: ThumbnailInput) => Promise<void>;
  isGenerating: boolean;
  result: GeneratedThumbnail | null;
  error: string | null;
  clearResult: () => void;
}

const ThumbnailContext = createContext<ThumbnailContextValue | null>(null);

export function ThumbnailProvider({ children }: { children: ReactNode }) {
  const { actor } = useActor(createActor);
  const [isGenerating, setIsGenerating] = useState(false);
  const [result, setResult] = useState<GeneratedThumbnail | null>(null);
  const [error, setError] = useState<string | null>(null);

  const generate = useCallback(
    async (input: ThumbnailInput) => {
      setIsGenerating(true);
      setError(null);

      try {
        if (!actor) throw new Error("Backend not connected");

        const backendActor = actor as unknown as BackendActor;
        const response = await backendActor.generateThumbnail({
          title: input.title,
          category: toBackendCategory(input.category),
          style: toBackendStyle(input.style),
        });

        setResult({
          id: Number(response.id),
          imageUrl: response.image.url,
          title: response.title,
          category: categoryFromBackend(response.category),
          style: styleFromBackend(response.style),
          createdAt: Number(response.createdAt),
        });
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Failed to generate thumbnail",
        );
      } finally {
        setIsGenerating(false);
      }
    },
    [actor],
  );

  const clearResult = useCallback(() => {
    setResult(null);
    setError(null);
  }, []);

  const value: ThumbnailContextValue = {
    generate,
    isGenerating,
    result,
    error,
    clearResult,
  };

  return (
    <ThumbnailContext.Provider value={value}>
      {children}
    </ThumbnailContext.Provider>
  );
}

export function useThumbnail(): ThumbnailContextValue {
  const ctx = useContext(ThumbnailContext);
  if (!ctx)
    throw new Error("useThumbnail must be used within ThumbnailProvider");
  return ctx;
}
