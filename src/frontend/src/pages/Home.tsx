import { useRouter } from "@tanstack/react-router";
import { ArrowRight, Image, Sparkles, TrendingUp, Zap } from "lucide-react";
import { Button } from "../components/Button";
import { Layout } from "../components/Layout";

const features = [
  {
    icon: Sparkles,
    title: "AI-Powered",
    desc: "State-of-the-art diffusion models craft eye-catching thumbnails tailored to your content",
  },
  {
    icon: Zap,
    title: "Instant Results",
    desc: "Skip the design software. Get a professional thumbnail in seconds, not hours",
  },
  {
    icon: Image,
    title: "4 Unique Styles",
    desc: "Bold, Clickbait, Dark, or Viral — dial in exactly the energy your video needs",
  },
  {
    icon: TrendingUp,
    title: "CTR Optimized",
    desc: "Thumbnails engineered to stop the scroll and maximize your click-through rate",
  },
];

const mockThumbnails = [
  {
    label: "SHOCKING TRUTH",
    sub: "10 Things YouTube Won't Tell You",
    bgStyle: {
      background:
        "linear-gradient(135deg, oklch(0.22 0.12 25), oklch(0.35 0.18 30) 50%, oklch(0.45 0.15 40))",
    },
    delay: "0ms",
    accent: "bg-primary",
  },
  {
    label: "I BROKE THE",
    sub: "Algorithm — Here's How",
    bgStyle: {
      background:
        "linear-gradient(135deg, oklch(0.18 0.08 290), oklch(0.25 0.12 270) 50%, oklch(0.3 0.09 250))",
    },
    delay: "120ms",
    accent: "bg-accent",
  },
  {
    label: "LEVEL UP",
    sub: "The Ultimate Gaming Setup 2026",
    bgStyle: {
      background:
        "linear-gradient(135deg, oklch(0.18 0.08 160), oklch(0.28 0.12 155) 50%, oklch(0.35 0.1 150))",
    },
    delay: "240ms",
    accent: "bg-primary",
  },
];

export default function Home() {
  const router = useRouter();

  return (
    <Layout>
      {/* Hero */}
      <section className="relative flex-1 flex flex-col items-center justify-center px-4 pt-12 pb-8 text-center overflow-hidden">
        {/* Ambient glow */}
        <div
          className="pointer-events-none absolute inset-0 -z-10"
          aria-hidden="true"
        >
          <div
            className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[400px] rounded-full opacity-20 blur-[80px]"
            style={{
              background:
                "radial-gradient(ellipse, oklch(0.62 0.28 25), transparent 70%)",
            }}
          />
          <div
            className="absolute bottom-0 right-0 w-[300px] h-[300px] rounded-full opacity-10 blur-[60px]"
            style={{
              background:
                "radial-gradient(ellipse, oklch(0.68 0.3 25), transparent 70%)",
            }}
          />
        </div>

        {/* Badge */}
        <div
          className="animate-slide-up inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/30 text-primary text-xs font-semibold uppercase tracking-wider mb-5"
          data-ocid="hero-badge"
        >
          <Sparkles className="w-3.5 h-3.5" />
          Replicate AI · Powered by Stable Diffusion
        </div>

        {/* Headline */}
        <h1 className="animate-slide-up delay-100 font-display font-bold text-4xl sm:text-5xl lg:text-6xl leading-tight text-foreground max-w-2xl mx-auto mb-4">
          Create High-Performing <br className="hidden sm:block" />
          <span className="text-gradient-red">YouTube Thumbnails</span>
          <br className="hidden sm:block" /> with AI.
        </h1>

        {/* Subheadline */}
        <p className="animate-slide-up delay-200 text-muted-foreground text-base sm:text-lg max-w-md mx-auto leading-relaxed mb-8">
          Enter your video title, pick a category and style — get a
          professional, click-optimized thumbnail in seconds.
        </p>

        {/* CTA */}
        <div className="animate-slide-up delay-300 flex flex-col sm:flex-row gap-3 items-center">
          <Button
            variant="hero"
            size="xl"
            className="w-full sm:w-auto min-w-[200px]"
            onClick={() => router.navigate({ to: "/create" })}
            leftIcon={<Sparkles className="w-5 h-5" />}
            data-ocid="cta-create-thumbnail"
          >
            Create Thumbnail
          </Button>
          <Button
            variant="ghost"
            size="lg"
            className="text-muted-foreground"
            onClick={() =>
              document
                .getElementById("features")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            rightIcon={<ArrowRight className="w-4 h-4" />}
          >
            See how it works
          </Button>
        </div>

        {/* Thumbnail previews */}
        <div className="animate-scale-pop delay-300 mt-12 w-full max-w-2xl mx-auto px-2">
          <div className="grid grid-cols-3 gap-3">
            {mockThumbnails.map((t) => (
              <div
                key={t.label}
                className="relative aspect-video rounded-xl overflow-hidden border border-border/60 shadow-card group cursor-default"
                style={{ animationDelay: t.delay }}
              >
                <div className="absolute inset-0" style={t.bgStyle} />
                {/* YouTube play icon watermark */}
                <div className="absolute top-1.5 left-1.5 flex items-center gap-1">
                  <div
                    className={`w-4 h-4 rounded-sm ${t.accent} flex items-center justify-center`}
                  >
                    <svg
                      viewBox="0 0 24 24"
                      className="w-2.5 h-2.5 fill-white"
                      aria-label="Play"
                      role="img"
                    >
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                </div>
                {/* AI badge */}
                <div className="absolute top-1.5 right-1.5 bg-card/80 backdrop-blur-sm rounded px-1 py-0.5">
                  <span className="text-[8px] font-bold text-primary tracking-wider">
                    AI
                  </span>
                </div>
                {/* Text overlay */}
                <div className="absolute inset-0 flex flex-col justify-end p-2">
                  <p className="font-display font-black text-white text-[10px] sm:text-xs leading-tight drop-shadow-lg">
                    {t.label}
                  </p>
                  <p className="text-white/70 text-[8px] sm:text-[9px] leading-tight mt-0.5 line-clamp-1">
                    {t.sub}
                  </p>
                </div>
                {/* Hover shimmer */}
                <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/5 transition-colors duration-200" />
              </div>
            ))}
          </div>
          <p className="text-muted-foreground text-xs text-center mt-3 opacity-60">
            Sample thumbnails generated by AI
          </p>
        </div>
      </section>

      {/* Features */}
      <section
        id="features"
        className="bg-muted/30 border-t border-border py-14 px-4"
      >
        <div className="max-w-3xl mx-auto">
          <h2 className="font-display font-bold text-center text-foreground text-xl sm:text-2xl mb-2">
            Why creators love{" "}
            <span className="text-gradient-red">ThumbGenius AI</span>
          </h2>
          <p className="text-muted-foreground text-sm text-center mb-10 max-w-sm mx-auto">
            Everything you need to make thumbnails that get clicked
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {features.map((f, i) => (
              <div
                key={f.title}
                className="card-base p-4 space-y-3 shadow-card animate-slide-up hover:border-primary/30 transition-colors duration-200"
                style={{ animationDelay: `${i * 80}ms` }}
                data-ocid={`feature-card-${f.title.toLowerCase().replace(/\s+/g, "-")}`}
              >
                <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center">
                  <f.icon className="w-4.5 h-4.5 text-primary" />
                </div>
                <div>
                  <p className="font-display font-semibold text-sm text-foreground mb-1">
                    {f.title}
                  </p>
                  <p className="text-muted-foreground text-xs leading-relaxed">
                    {f.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom CTA strip */}
          <div className="mt-10 text-center">
            <Button
              variant="hero"
              size="lg"
              onClick={() => router.navigate({ to: "/create" })}
              leftIcon={<Sparkles className="w-4 h-4" />}
              data-ocid="cta-create-thumbnail-bottom"
            >
              Start Creating Free
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
}
