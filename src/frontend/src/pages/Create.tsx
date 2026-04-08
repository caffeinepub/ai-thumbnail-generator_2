import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";
import { useNavigate } from "@tanstack/react-router";
import { AlertCircle, ChevronLeft, RefreshCw, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "../components/Button";
import { Layout } from "../components/Layout";
import { GeneratingOverlay } from "../components/LoadingSpinner";
import { useThumbnail } from "../hooks/useThumbnailContext";
import {
  CATEGORIES,
  type Category,
  STYLES,
  type Style,
} from "../types/thumbnail";

const MAX_TITLE = 100;

export default function Create() {
  const navigate = useNavigate();
  const { generate, isGenerating, result, error, clearResult } = useThumbnail();

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState<Category>("tech");
  const [style, setStyle] = useState<Style>("bold");

  // Navigate to result page once result is ready
  useEffect(() => {
    if (result) {
      navigate({ to: "/result" });
    }
  }, [result, navigate]);

  const titleTrimmed = title.trim();
  const charCount = title.length;
  const isOverLimit = charCount > MAX_TITLE;
  const isValid = titleTrimmed.length > 0 && !isOverLimit;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!isValid || isGenerating) return;
    clearResult();
    await generate({ title: titleTrimmed, category, style });
  }

  async function handleRetry() {
    if (!isValid || isGenerating) return;
    clearResult();
    await generate({ title: titleTrimmed, category, style });
  }

  return (
    <Layout>
      {/* Generating modal overlay */}
      {isGenerating && (
        <div
          className="fixed inset-0 z-50 bg-background/85 backdrop-blur-sm flex items-center justify-center p-4"
          aria-live="assertive"
          data-ocid="generating-overlay"
        >
          <div className="card-base shadow-glow-red w-full max-w-sm animate-scale-pop">
            <GeneratingOverlay message="Generating your thumbnail…" />
          </div>
        </div>
      )}

      <div className="flex-1 flex flex-col max-w-2xl mx-auto w-full px-4 py-8">
        {/* Page header */}
        <div className="flex items-center gap-3 mb-7 animate-slide-up">
          <button
            type="button"
            onClick={() => navigate({ to: "/" })}
            className="flex items-center gap-1 text-muted-foreground hover:text-foreground transition-colors-fast rounded-lg px-2 py-1.5 -ml-2 hover:bg-muted"
            aria-label="Back to home"
            data-ocid="back-btn"
          >
            <ChevronLeft size={18} />
            <span className="text-sm font-medium">Back</span>
          </button>
          <div className="w-px h-4 bg-border" />
          <div>
            <h1 className="font-display font-bold text-xl text-foreground leading-tight">
              Create Thumbnail
            </h1>
            <p className="text-muted-foreground text-xs mt-0.5">
              Fill in the details to generate your AI thumbnail
            </p>
          </div>
        </div>

        {/* Form card */}
        <form
          onSubmit={handleSubmit}
          className="card-base shadow-card animate-slide-up delay-100"
          data-ocid="create-form"
        >
          {/* Card header accent strip */}
          <div className="flex items-center gap-3 px-6 pt-5 pb-5 border-b border-border">
            <div className="w-8 h-8 rounded-lg bg-primary/15 border border-primary/25 flex items-center justify-center flex-shrink-0">
              <Sparkles size={14} className="text-primary" />
            </div>
            <div>
              <p className="font-display font-semibold text-foreground text-sm leading-tight">
                Input Thumbnail
              </p>
              <p className="text-muted-foreground text-xs">
                Powered by AI image generation
              </p>
            </div>
          </div>

          <div className="px-6 py-6 space-y-5">
            {/* Thumbnail Title */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <Label
                  htmlFor="thumb-title"
                  className="text-sm font-medium text-foreground"
                >
                  Thumbnail Title
                  <span className="text-primary ml-1" aria-hidden="true">
                    *
                  </span>
                </Label>
                <span
                  id="title-counter"
                  aria-live="polite"
                  className={cn(
                    "text-xs tabular-nums font-medium transition-colors-fast",
                    isOverLimit
                      ? "text-destructive"
                      : charCount > 80
                        ? "text-primary"
                        : "text-muted-foreground",
                  )}
                >
                  {charCount}/{MAX_TITLE}
                </span>
              </div>
              <Input
                id="thumb-title"
                placeholder="e.g. I Tried Every AI Tool for 30 Days"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className={cn(
                  "input-base w-full text-sm",
                  isOverLimit && "border-destructive focus:ring-destructive/50",
                )}
                maxLength={MAX_TITLE + 10}
                aria-describedby="title-counter title-hint"
                aria-invalid={isOverLimit}
                data-ocid="input-title"
                required
              />
              {isOverLimit ? (
                <p className="text-xs text-destructive" role="alert">
                  Title must be {MAX_TITLE} characters or fewer
                </p>
              ) : (
                <p id="title-hint" className="text-xs text-muted-foreground">
                  Use a compelling, specific title — same as your video title
                </p>
              )}
            </div>

            {/* Category */}
            <div className="space-y-1.5">
              <Label
                htmlFor="thumb-category"
                className="text-sm font-medium text-foreground"
              >
                Category
              </Label>
              <Select
                value={category}
                onValueChange={(v) => setCategory(v as Category)}
              >
                <SelectTrigger
                  id="thumb-category"
                  className="input-base w-full text-sm"
                  data-ocid="trigger-category"
                >
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent className="bg-popover border-border">
                  {CATEGORIES.map((c) => (
                    <SelectItem
                      key={c.value}
                      value={c.value}
                      className="text-sm"
                      data-ocid={`cat-${c.value}`}
                    >
                      {c.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Style */}
            <div className="space-y-1.5">
              <Label
                htmlFor="thumb-style"
                className="text-sm font-medium text-foreground"
              >
                Style
              </Label>
              <Select value={style} onValueChange={(v) => setStyle(v as Style)}>
                <SelectTrigger
                  id="thumb-style"
                  className="input-base w-full text-sm"
                  data-ocid="trigger-style"
                >
                  <SelectValue placeholder="Select style" />
                </SelectTrigger>
                <SelectContent className="bg-popover border-border">
                  {STYLES.map((s) => (
                    <SelectItem
                      key={s.value}
                      value={s.value}
                      className="text-sm"
                      data-ocid={`style-${s.value}`}
                    >
                      <span className="font-medium">{s.label}</span>
                      <span className="text-muted-foreground ml-2">
                        — {s.description}
                      </span>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              {/* Quick-select style badges */}
              <fieldset className="flex flex-wrap gap-2 pt-1 border-0 p-0 m-0">
                <legend className="sr-only">Quick style selection</legend>
                {STYLES.map((s) => (
                  <button
                    key={s.value}
                    type="button"
                    onClick={() => setStyle(s.value)}
                    className={cn(
                      "text-xs px-2.5 py-1 rounded-full border transition-colors-fast",
                      style === s.value
                        ? "bg-primary/15 border-primary/40 text-primary font-semibold"
                        : "bg-muted/60 border-border text-muted-foreground hover:text-foreground hover:border-border/60",
                    )}
                    aria-pressed={style === s.value}
                    data-ocid={`style-badge-${s.value}`}
                  >
                    {s.label}
                  </button>
                ))}
              </fieldset>
            </div>

            {/* Error state */}
            {error && (
              <div
                className="rounded-xl bg-destructive/10 border border-destructive/25 px-4 py-3 animate-slide-up"
                role="alert"
                data-ocid="error-message"
              >
                <div className="flex items-start gap-2.5">
                  <AlertCircle
                    size={16}
                    className="text-destructive mt-0.5 flex-shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-destructive leading-tight">
                      Generation failed
                    </p>
                    <p className="text-xs text-destructive/80 mt-0.5 break-words">
                      {error}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleRetry}
                  disabled={!isValid || isGenerating}
                  className="mt-2.5 flex items-center gap-1.5 text-xs text-destructive/90 hover:text-destructive font-medium transition-colors-fast disabled:opacity-50 disabled:pointer-events-none"
                  data-ocid="retry-btn"
                >
                  <RefreshCw size={12} />
                  Try again
                </button>
              </div>
            )}

            {/* Generate button */}
            <div className="pt-1">
              <Button
                type="submit"
                variant="hero"
                size="lg"
                className="w-full"
                isLoading={isGenerating}
                loadingText="Generating…"
                leftIcon={<Sparkles className="w-4 h-4" />}
                disabled={!isValid}
                data-ocid="btn-generate"
              >
                Generate Thumbnail
              </Button>
              {!isValid && titleTrimmed.length === 0 && (
                <p className="text-center text-xs text-muted-foreground mt-2">
                  Enter a title to enable generation
                </p>
              )}
            </div>
          </div>
        </form>
      </div>
    </Layout>
  );
}
