import { u as useRouter, j as jsxRuntimeExports } from "./index-Cf7BkGNj.js";
import { c as createLucideIcon, L as Layout, S as Sparkles, B as Button } from "./Layout-CeUl9eAN.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "m12 5 7 7-7 7", key: "xquz4c" }]
];
const ArrowRight = createLucideIcon("arrow-right", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", ry: "2", key: "1m3agn" }],
  ["circle", { cx: "9", cy: "9", r: "2", key: "af1f0g" }],
  ["path", { d: "m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21", key: "1xmnt7" }]
];
const Image = createLucideIcon("image", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M16 7h6v6", key: "box55l" }],
  ["path", { d: "m22 7-8.5 8.5-5-5L2 17", key: "1t1m79" }]
];
const TrendingUp = createLucideIcon("trending-up", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",
      key: "1xq2db"
    }
  ]
];
const Zap = createLucideIcon("zap", __iconNode);
const features = [
  {
    icon: Sparkles,
    title: "AI-Powered",
    desc: "State-of-the-art diffusion models craft eye-catching thumbnails tailored to your content"
  },
  {
    icon: Zap,
    title: "Instant Results",
    desc: "Skip the design software. Get a professional thumbnail in seconds, not hours"
  },
  {
    icon: Image,
    title: "4 Unique Styles",
    desc: "Bold, Clickbait, Dark, or Viral — dial in exactly the energy your video needs"
  },
  {
    icon: TrendingUp,
    title: "CTR Optimized",
    desc: "Thumbnails engineered to stop the scroll and maximize your click-through rate"
  }
];
const mockThumbnails = [
  {
    label: "SHOCKING TRUTH",
    sub: "10 Things YouTube Won't Tell You",
    bgStyle: {
      background: "linear-gradient(135deg, oklch(0.22 0.12 25), oklch(0.35 0.18 30) 50%, oklch(0.45 0.15 40))"
    },
    delay: "0ms",
    accent: "bg-primary"
  },
  {
    label: "I BROKE THE",
    sub: "Algorithm — Here's How",
    bgStyle: {
      background: "linear-gradient(135deg, oklch(0.18 0.08 290), oklch(0.25 0.12 270) 50%, oklch(0.3 0.09 250))"
    },
    delay: "120ms",
    accent: "bg-accent"
  },
  {
    label: "LEVEL UP",
    sub: "The Ultimate Gaming Setup 2026",
    bgStyle: {
      background: "linear-gradient(135deg, oklch(0.18 0.08 160), oklch(0.28 0.12 155) 50%, oklch(0.35 0.1 150))"
    },
    delay: "240ms",
    accent: "bg-primary"
  }
];
function Home() {
  const router = useRouter();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Layout, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "relative flex-1 flex flex-col items-center justify-center px-4 pt-12 pb-8 text-center overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "pointer-events-none absolute inset-0 -z-10",
          "aria-hidden": "true",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[400px] rounded-full opacity-20 blur-[80px]",
                style: {
                  background: "radial-gradient(ellipse, oklch(0.62 0.28 25), transparent 70%)"
                }
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "absolute bottom-0 right-0 w-[300px] h-[300px] rounded-full opacity-10 blur-[60px]",
                style: {
                  background: "radial-gradient(ellipse, oklch(0.68 0.3 25), transparent 70%)"
                }
              }
            )
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "animate-slide-up inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/30 text-primary text-xs font-semibold uppercase tracking-wider mb-5",
          "data-ocid": "hero-badge",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { className: "w-3.5 h-3.5" }),
            "Replicate AI · Powered by Stable Diffusion"
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "animate-slide-up delay-100 font-display font-bold text-4xl sm:text-5xl lg:text-6xl leading-tight text-foreground max-w-2xl mx-auto mb-4", children: [
        "Create High-Performing ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("br", { className: "hidden sm:block" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gradient-red", children: "YouTube Thumbnails" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("br", { className: "hidden sm:block" }),
        " with AI."
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "animate-slide-up delay-200 text-muted-foreground text-base sm:text-lg max-w-md mx-auto leading-relaxed mb-8", children: "Enter your video title, pick a category and style — get a professional, click-optimized thumbnail in seconds." }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "animate-slide-up delay-300 flex flex-col sm:flex-row gap-3 items-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            variant: "hero",
            size: "xl",
            className: "w-full sm:w-auto min-w-[200px]",
            onClick: () => router.navigate({ to: "/create" }),
            leftIcon: /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { className: "w-5 h-5" }),
            "data-ocid": "cta-create-thumbnail",
            children: "Create Thumbnail"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            variant: "ghost",
            size: "lg",
            className: "text-muted-foreground",
            onClick: () => {
              var _a;
              return (_a = document.getElementById("features")) == null ? void 0 : _a.scrollIntoView({ behavior: "smooth" });
            },
            rightIcon: /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-4 h-4" }),
            children: "See how it works"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "animate-scale-pop delay-300 mt-12 w-full max-w-2xl mx-auto px-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 gap-3", children: mockThumbnails.map((t) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "relative aspect-video rounded-xl overflow-hidden border border-border/60 shadow-card group cursor-default",
            style: { animationDelay: t.delay },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0", style: t.bgStyle }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-1.5 left-1.5 flex items-center gap-1", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: `w-4 h-4 rounded-sm ${t.accent} flex items-center justify-center`,
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "svg",
                    {
                      viewBox: "0 0 24 24",
                      className: "w-2.5 h-2.5 fill-white",
                      "aria-label": "Play",
                      role: "img",
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M8 5v14l11-7z" })
                    }
                  )
                }
              ) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-1.5 right-1.5 bg-card/80 backdrop-blur-sm rounded px-1 py-0.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[8px] font-bold text-primary tracking-wider", children: "AI" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute inset-0 flex flex-col justify-end p-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-black text-white text-[10px] sm:text-xs leading-tight drop-shadow-lg", children: t.label }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/70 text-[8px] sm:text-[9px] leading-tight mt-0.5 line-clamp-1", children: t.sub })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-primary/0 group-hover:bg-primary/5 transition-colors duration-200" })
            ]
          },
          t.label
        )) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-xs text-center mt-3 opacity-60", children: "Sample thumbnails generated by AI" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        id: "features",
        className: "bg-muted/30 border-t border-border py-14 px-4",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-3xl mx-auto", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display font-bold text-center text-foreground text-xl sm:text-2xl mb-2", children: [
            "Why creators love",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gradient-red", children: "ThumbGenius AI" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm text-center mb-10 max-w-sm mx-auto", children: "Everything you need to make thumbnails that get clicked" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 sm:grid-cols-4 gap-4", children: features.map((f, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "card-base p-4 space-y-3 shadow-card animate-slide-up hover:border-primary/30 transition-colors duration-200",
              style: { animationDelay: `${i * 80}ms` },
              "data-ocid": `feature-card-${f.title.toLowerCase().replace(/\s+/g, "-")}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(f.icon, { className: "w-4.5 h-4.5 text-primary" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-sm text-foreground mb-1", children: f.title }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-xs leading-relaxed", children: f.desc })
                ] })
              ]
            },
            f.title
          )) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-10 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              variant: "hero",
              size: "lg",
              onClick: () => router.navigate({ to: "/create" }),
              leftIcon: /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { className: "w-4 h-4" }),
              "data-ocid": "cta-create-thumbnail-bottom",
              children: "Start Creating Free"
            }
          ) })
        ] })
      }
    )
  ] });
}
export {
  Home as default
};
