import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { useNavigate } from "@tanstack/react-router";
import {
  ArrowLeft,
  CheckCircle,
  Download,
  ImageOff,
  RefreshCw,
  Share2,
  Sparkles,
} from "lucide-react";
import { type CSSProperties, useEffect, useState } from "react";
import { toast } from "sonner";
import { Button } from "../components/Button";
import { Layout } from "../components/Layout";
import { LoadingSpinner } from "../components/LoadingSpinner";
import { useThumbnail } from "../hooks/useThumbnailContext";

// Category/style badge color map — inline oklch to avoid banned raw Tailwind palette classes
const CATEGORY_COLORS: Record<string, CSSProperties> = {
  tech: { borderColor: "oklch(0.6 0.18 240)", color: "oklch(0.72 0.18 240)" },
  news: { borderColor: "oklch(0.7 0.18 85)", color: "oklch(0.82 0.18 85)" },
  gaming: { borderColor: "oklch(0.6 0.2 295)", color: "oklch(0.72 0.2 295)" },
  motivation: {
    borderColor: "oklch(0.6 0.18 145)",
    color: "oklch(0.72 0.18 145)",
  },
};

const STYLE_COLORS: Record<string, CSSProperties> = {
  bold: { borderColor: "var(--primary)", color: "var(--primary)" },
  clickbait: { borderColor: "oklch(0.65 0.2 45)", color: "oklch(0.78 0.2 45)" },
  dark: { borderColor: "var(--border)", color: "var(--muted-foreground)" },
  viral: { borderColor: "oklch(0.6 0.22 340)", color: "oklch(0.72 0.22 340)" },
};

export default function Result() {
  const navigate = useNavigate();
  const { result, isGenerating, clearResult } = useThumbnail();

  const [imgLoaded, setImgLoaded] = useState(false);
  const [imgError, setImgError] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);

  // Reset image state when result changes - handled via key prop on img element

  // If no result and not generating, redirect to home
  useEffect(() => {
    if (!result && !isGenerating) {
      toast.error("No thumbnail found. Please generate one first.");
      navigate({ to: "/" });
    }
  }, [result, isGenerating, navigate]);

  async function handleDownload() {
    if (!result) return;
    setIsDownloading(true);
    try {
      const response = await fetch(result.imageUrl);
      const blob = await response.blob();
      const objectUrl = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = objectUrl;
      a.download = `thumbnail-${result.title.replace(/\s+/g, "-").toLowerCase()}.png`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(objectUrl);
      toast.success("Thumbnail downloaded!");
    } catch {
      // Fallback: open in new tab
      window.open(result.imageUrl, "_blank");
      toast.info("Opened in new tab — right-click to save");
    } finally {
      setIsDownloading(false);
    }
  }

  async function handleShare() {
    if (!result) return;
    if (navigator.share) {
      try {
        await navigator.share({
          title: result.title,
          text: `Check out my AI-generated YouTube thumbnail: "${result.title}"`,
          url: result.imageUrl,
        });
      } catch {
        // User cancelled share — no-op
      }
    } else {
      try {
        await navigator.clipboard.writeText(result.imageUrl);
        toast.success("Link copied to clipboard!");
      } catch {
        toast.error("Could not copy link");
      }
    }
  }

  function handleGenerateAnother() {
    clearResult();
    navigate({ to: "/create" });
  }

  function handleBackHome() {
    clearResult();
    navigate({ to: "/" });
  }

  // Show full-screen generating state
  if (isGenerating && !result) {
    return (
      <Layout>
        <div
          className="flex-1 flex flex-col items-center justify-center gap-6 px-4 py-16"
          data-ocid="generating-state"
        >
          <div className="relative">
            <div className="w-20 h-20 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center">
              <Sparkles className="w-8 h-8 text-primary animate-pulse" />
            </div>
            <span className="absolute inset-0 rounded-full border-2 border-t-primary border-primary/10 animate-spin-fast" />
          </div>
          <div className="text-center space-y-2">
            <h2 className="font-display font-bold text-2xl text-foreground">
              Generating your thumbnail…
            </h2>
            <p className="text-muted-foreground text-sm max-w-xs">
              AI is crafting a high-CTR thumbnail for your video. This usually
              takes 10–20 seconds.
            </p>
          </div>
          {/* Animated progress bar */}
          <div className="w-full max-w-xs h-1.5 bg-muted rounded-full overflow-hidden">
            <div className="h-full bg-primary rounded-full animate-[progress_3s_ease-in-out_infinite]" />
          </div>
        </div>
      </Layout>
    );
  }

  if (!result) return null;

  return (
    <Layout>
      <div className="flex-1 flex flex-col max-w-2xl mx-auto w-full px-4 py-8 gap-6">
        {/* Success header */}
        <div
          className="flex items-center gap-3 animate-slide-up"
          data-ocid="result-header"
        >
          <div className="w-9 h-9 rounded-full bg-primary/15 border border-primary/25 flex items-center justify-center flex-shrink-0">
            <CheckCircle className="w-4 h-4 text-primary" />
          </div>
          <div className="min-w-0">
            <h1 className="font-display font-bold text-xl text-foreground leading-tight">
              Thumbnail Generated!
            </h1>
            <p className="text-muted-foreground text-sm">
              Your AI thumbnail is ready to download
            </p>
          </div>
        </div>

        {/* Thumbnail preview card */}
        <div
          className="card-base shadow-glow-red overflow-hidden animate-scale-pop"
          data-ocid="thumbnail-card"
        >
          {/* Aspect-ratio image container */}
          <div
            className="relative aspect-video bg-muted overflow-hidden"
            data-ocid="thumbnail-preview"
          >
            {/* Skeleton shown while image loads */}
            {!imgLoaded && !imgError && (
              <Skeleton className="absolute inset-0 w-full h-full rounded-none" />
            )}

            {/* Error state */}
            {imgError && (
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-muted">
                <ImageOff className="w-10 h-10 text-muted-foreground" />
                <p className="text-muted-foreground text-sm">
                  Image could not be loaded
                </p>
              </div>
            )}

            {/* Actual image - key resets load state when URL changes */}
            {!imgError && (
              <img
                key={result.imageUrl}
                src={result.imageUrl}
                alt={result.title}
                crossOrigin="anonymous"
                className={`w-full h-full object-cover transition-opacity duration-500 ${
                  imgLoaded ? "opacity-100" : "opacity-0"
                }`}
                onLoad={() => setImgLoaded(true)}
                onError={() => {
                  setImgError(true);
                  setImgLoaded(true);
                }}
              />
            )}

            {/* Loading spinner overlay (shown until image loads) */}
            {!imgLoaded && !imgError && (
              <div className="absolute inset-0 flex items-center justify-center">
                <LoadingSpinner size="lg" />
              </div>
            )}
          </div>

          {/* Metadata bar */}
          <div className="px-4 py-3 border-t border-border bg-card/80 flex items-center gap-2 flex-wrap">
            <p className="font-medium text-foreground text-sm truncate flex-1 min-w-0">
              {result.title}
            </p>
            <Badge
              variant="outline"
              className="text-xs capitalize flex-shrink-0"
              style={CATEGORY_COLORS[result.category] ?? {}}
            >
              {result.category}
            </Badge>
            <Badge
              variant="outline"
              className="text-xs capitalize flex-shrink-0"
              style={STYLE_COLORS[result.style] ?? {}}
            >
              {result.style}
            </Badge>
          </div>
        </div>

        {/* Primary actions */}
        <div
          className="grid grid-cols-2 gap-3 animate-slide-up delay-100"
          data-ocid="primary-actions"
        >
          <Button
            variant="hero"
            size="lg"
            className="w-full"
            onClick={handleDownload}
            isLoading={isDownloading}
            loadingText="Downloading…"
            leftIcon={<Download className="w-4 h-4" />}
            disabled={!imgLoaded || imgError}
            data-ocid="btn-download"
          >
            Download
          </Button>
          <Button
            variant="secondary"
            size="lg"
            className="w-full"
            onClick={handleShare}
            leftIcon={<Share2 className="w-4 h-4" />}
            disabled={!result}
            data-ocid="btn-share"
          >
            Share
          </Button>
        </div>

        {/* Secondary actions */}
        <div
          className="grid grid-cols-2 gap-3 animate-slide-up delay-200"
          data-ocid="secondary-actions"
        >
          <Button
            variant="outline"
            size="md"
            className="w-full"
            onClick={handleGenerateAnother}
            leftIcon={<RefreshCw className="w-4 h-4" />}
            data-ocid="btn-generate-another"
          >
            Generate Another
          </Button>
          <Button
            variant="ghost"
            size="md"
            className="w-full"
            onClick={handleBackHome}
            leftIcon={<ArrowLeft className="w-4 h-4" />}
            data-ocid="btn-back-home"
          >
            Back to Home
          </Button>
        </div>

        {/* Timestamp footer */}
        <p
          className="text-xs text-muted-foreground text-center animate-slide-up delay-300"
          data-ocid="result-timestamp"
        >
          Generated {new Date(result.createdAt).toLocaleString()}
        </p>
      </div>
    </Layout>
  );
}
