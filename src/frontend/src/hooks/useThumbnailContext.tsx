import { useActor } from "@caffeineai/core-infrastructure";
import {
  type ReactNode,
  createContext,
  useCallback,
  useContext,
  useState,
} from "react";
import { createActor } from "../backend";
import type { Category, Style } from "../backend.d";
import type { GeneratedThumbnail, ThumbnailInput } from "../types/thumbnail";

// ---- Context ----
export interface ThumbnailContextValue {
  generate: (input: ThumbnailInput) => Promise<void>;
  isGenerating: boolean;
  result: GeneratedThumbnail | null;
  error: string | null;
  clearResult: () => void;
}

export const ThumbnailContext = createContext<ThumbnailContextValue | null>(
  null,
);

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

        const response = await actor.generateThumbnail({
          title: input.title,
          category: input.category as unknown as Category,
          style: input.style as unknown as Style,
        });

        if (response.__kind__ === "err") {
          const e = response.err;
          if (e.__kind__ === "invalidInput") throw new Error(e.invalidInput);
          if (e.__kind__ === "apiError") throw new Error(e.apiError);
          throw new Error("Request timed out. Please try again.");
        }

        const rec = response.ok;
        setResult({
          id: Number(rec.id),
          imageUrl: rec.imageUrl,
          title: rec.title,
          category: rec.category as unknown as ThumbnailInput["category"],
          style: rec.style as unknown as ThumbnailInput["style"],
          createdAt: Number(rec.createdAt),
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
