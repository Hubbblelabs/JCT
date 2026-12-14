"use client";

import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { ArrowRight, BriefcaseBusiness, X } from "lucide-react";
import { Accreditations } from "@/components/layout/Accreditations";
import { getImageUrl } from "@/lib/utils";
import { useSiteConfig } from "@/lib/use-site-config";
import { readHeroOverlay } from "@/lib/hero-overlay";
import { HeroOverlay } from "@/components/ui/HeroOverlay";

type HeroCta = { label: string; href: string; primary: boolean };
type HeroCard = {
  title: string;
  description: string;
  href: string;
  icon: string;
  ctaLabel: string;
  highlights: string;
};

type HeroContent = {
  backgroundImages: string[];
  titleLines: string[];
  ctas: HeroCta[];
  cards: HeroCard[];
  tourVideoUrl: string;
  intervalMs: number;
  /** Admin-set darkness (%), or null for the original gradients. */
  overlay: number | null;
};

function normalizeHero(raw: unknown): HeroContent | null {
  if (!raw || typeof raw !== "object") return null;
  const r = raw as Record<string, unknown>;

  const backgroundImages = Array.isArray(r.backgroundImages)
    ? r.backgroundImages.filter(
        (x): x is string => typeof x === "string" && x.trim().length > 0,
      )
    : [];
  const titleLines = Array.isArray(r.titleLines)
    ? r.titleLines.filter(
        (x): x is string => typeof x === "string" && x.trim().length > 0,
      )
    : [];
  const ctas = Array.isArray(r.ctas)
    ? r.ctas
        .map((c) => {
          const o = (c ?? {}) as Record<string, unknown>;
          const label = typeof o.label === "string" ? o.label : null;
          const href = typeof o.href === "string" ? o.href : null;
          if (!label || !href) return null;
          return { label, href, primary: Boolean(o.primary) } satisfies HeroCta;
        })
        .filter((x): x is HeroCta => x !== null)
    : [];
  const INSTITUTION_HREFS = [
    "/institutions/engineering",
    "/institutions/arts-science",
    "/institutions/polytechnic",
  ];

  const cards = Array.isArray(r.cards)
    ? r.cards
        .map((c, index) => {
          const o = (c ?? {}) as Record<string, unknown>;
          const title = typeof o.title === "string" ? o.title : null;
          if (!title) return null;
          const storedHref =
            typeof o.href === "string" && o.href.trim() ? o.href.trim() : null;
          return {
            title,
            description: typeof o.description === "string" ? o.description : "",
            href: storedHref ?? INSTITUTION_HREFS[index] ?? "#",
            icon: typeof o.icon === "string" ? o.icon : "engineering",
            ctaLabel: typeof o.ctaLabel === "string" ? o.ctaLabel : "Explore",
            highlights: typeof o.highlights === "string" ? o.highlights : "",
          } satisfies HeroCard;
        })
        .filter((x): x is HeroCard => x !== null)
    : [];

  return {
    backgroundImages,
    titleLines,
    ctas,
    cards,
    tourVideoUrl:
      typeof r.tourVideoUrl === "string" ? r.tourVideoUrl.trim() : "",
    intervalMs:
      typeof r.intervalMs === "number" && r.intervalMs > 0
        ? r.intervalMs
        : 6000,
    overlay: readHeroOverlay(r.overlayOpacity),
  };
}

const BACKGROUND_MOTIONS = [
  {
    initial: { opacity: 0, x: -22, scale: 1.06 },
    animate: { opacity: 1, x: 0, scale: 1 },
    exit: { opacity: 0, x: 14, scale: 1.02 },
  },
  {
    initial: { opacity: 0, y: 14, scale: 1.05 },
    animate: { opacity: 1, y: 0, scale: 1 },
    exit: { opacity: 0, y: -10, scale: 1.015 },
  },
  {
    initial: { opacity: 0, x: 18, scale: 1.045 },
    animate: { opacity: 1, x: 0, scale: 1 },
    exit: { opacity: 0, x: -12, scale: 1.02 },
  },
] as const;

export function HomeHero() {
  const router = useRouter();
  const { data: heroData, loading } = useSiteConfig("home");
  const { data: prospectusData } = useSiteConfig<{ url?: string }>(
    "homeProspectus",
  );

  const hero = useMemo(() => normalizeHero(heroData), [heroData]);

  const [isTouchScreen, setIsTouchScreen] = useState(false);
  const [currentBackgroundIndex, setCurrentBackgroundIndex] = useState(0);
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);
  const [isVideoOpen, setIsVideoOpen] = useState(false);

  const prospectusUrl = useMemo(() => {
    const raw =
      typeof prospectusData?.url === "string" ? prospectusData.url.trim() : "";
    if (!raw) return "";
    return raw.startsWith("http://") ||
      raw.startsWith("https://") ||
      raw.startsWith("/")
      ? raw
      : `/api/public/images/${raw}`;
  }, [prospectusData]);

  const backgroundImages = useMemo(() => hero?.backgroundImages ?? [], [hero]);
  const titleLines = hero?.titleLines ?? [];
  const ctas = hero?.ctas ?? [];
  const cards = hero?.cards ?? [];
  const intervalMs = hero?.intervalMs ?? 6000;
  const overlay = hero?.overlay ?? null;

  useEffect(() => {
    const media = window.matchMedia("(hover: none), (pointer: coarse)");
    const update = () => setIsTouchScreen(media.matches);

    update();

    if (typeof media.addEventListener === "function") {
      media.addEventListener("change", update);
      return () => media.removeEventListener("change", update);
    }

    media.addListener(update);
    return () => media.removeListener(update);
  }, []);

  useEffect(() => {
    const len = backgroundImages.length;
    if (len === 0) return;
    const timer = window.setInterval(() => {
      setCurrentBackgroundIndex((currentIndex) => (currentIndex + 1) % len);
    }, intervalMs);

    return () => window.clearInterval(timer);
  }, [backgroundImages.length, intervalMs]);

  useEffect(() => {
    backgroundImages.forEach((src) => {
      const image = new window.Image();
      image.src = getImageUrl(src) ?? src;
    });
  }, [backgroundImages]);

  function isCardExpanded(index: number) {
    return hoveredCard === index;
  }

  const rawImageSrc = backgroundImages[currentBackgroundIndex]?.trim() || null;
  const currentImageSrc = rawImageSrc ? getImageUrl(rawImageSrc) : null;

  if (loading) {
    return (
      <section
        aria-busy="true"
        className="relative flex min-h-[102svh] w-full animate-pulse flex-col justify-center bg-[#081a34] pt-28 pb-40 lg:pt-32 lg:pb-24"
      />
    );
  }

  return (
    <section className="relative flex min-h-[102svh] w-full flex-col justify-center overflow-hidden pt-28 pb-40 lg:pt-32 lg:pb-24">
      <div className="absolute inset-0 bg-[#081a34]">
        <AnimatePresence mode="sync">
          {currentImageSrc && (
            <motion.div
              key={currentImageSrc}
              className="absolute inset-0"
              initial={{
                ...BACKGROUND_MOTIONS[
                  currentBackgroundIndex % BACKGROUND_MOTIONS.length
                ].initial,
                filter: "blur(10px)",
              }}
              animate={{
                ...BACKGROUND_MOTIONS[
                  currentBackgroundIndex % BACKGROUND_MOTIONS.length
                ].animate,
                filter: "blur(0px)",
              }}
              exit={{
                ...BACKGROUND_MOTIONS[
                  currentBackgroundIndex % BACKGROUND_MOTIONS.length
                ].exit,
                filter: "blur(5px)",
              }}
              transition={{
                duration: 1.05,
                ease: [0.22, 1, 0.36, 1],
                opacity: { duration: 0.85, ease: "easeInOut" },
              }}
            >
              <Image
                src={currentImageSrc}
                alt="JCT campus"
                fill
                priority={currentBackgroundIndex === 0}
                className="object-cover"
                sizes="100vw"
                quality={90}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {isVideoOpen && hero?.tourVideoUrl && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[99999] flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm md:p-10"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative aspect-video w-full max-w-6xl overflow-hidden rounded-2xl bg-black shadow-2xl"
            >
              <button
                onClick={() => setIsVideoOpen(false)}
                className="absolute top-4 right-4 z-50 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-md transition-colors hover:bg-white/20"
              >
                <X size={24} />
              </button>
              <iframe
                src={`${hero.tourVideoUrl}?autoplay=1`}
                title="JCT Campus Tour"
                className="h-full w-full border-none"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </motion.div>
            <div
              className="absolute inset-0 -z-10"
              onClick={() => setIsVideoOpen(false)}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Radial Gradient Noise Overlay - Masks transition artifacts */}
      <div
        className="absolute inset-0 opacity-30 mix-blend-overlay"
        style={{
          backgroundImage:
            "radial-gradient(circle at 35% 50%, rgba(255, 255, 255, 0.08) 0%, transparent 50%), radial-gradient(circle at 85% 20%, rgba(255, 255, 255, 0.05) 0%, transparent 60%)",
          pointerEvents: "none",
        }}
      />

      {overlay !== null ? (
        <HeroOverlay opacity={overlay} color="#081327" />
      ) : (
        <>
          {/* Primary overlay */}
          <div className="absolute inset-0 bg-[#081a34]/20" />

          {/* Gradient overlay with refined opacity */}
          <div className="absolute inset-0 bg-linear-to-r from-[#081327]/50 via-[#081327]/24 to-[#081327]/10" />
        </>
      )}

      <div className="relative z-10 mx-auto grid w-full max-w-352 grid-cols-1 items-center gap-10 px-4 md:px-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-12 lg:px-10 xl:gap-16">
        {/* Left Content */}
        <div className="flex w-full flex-col items-center text-center lg:items-start lg:text-left">
          <h1 className="max-w-3xl font-sans text-[2.5rem] leading-[1.05] font-extrabold tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl xl:text-[5.25rem]">
            {titleLines.map((line, index) => (
              <motion.span
                key={line}
                className="block"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.55,
                  delay: 0.08 * index,
                  ease: "easeOut",
                }}
              >
                {line}
              </motion.span>
            ))}
          </h1>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.18, ease: "easeOut" }}
            className="mt-8 flex flex-wrap items-center justify-center gap-4 lg:justify-start"
          >
            {ctas.map((cta) => {
              if (cta.label === "Take a Virtual Campus Tour") {
                return (
                  <button
                    key={cta.label}
                    onClick={() => setIsVideoOpen(true)}
                    className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-white/30 bg-transparent px-7 text-sm font-bold text-white shadow-lg backdrop-blur-sm transition-transform hover:scale-105 hover:bg-white/10 active:scale-95 sm:text-base"
                  >
                    {cta.label}
                  </button>
                );
              }
              const isProspectus =
                prospectusUrl && cta.label.toLowerCase().includes("prospectus");
              if (isProspectus) {
                return (
                  <a
                    key={cta.label}
                    href={prospectusUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex h-12 items-center justify-center gap-2 rounded-full px-7 text-sm font-bold shadow-lg transition-transform hover:scale-105 active:scale-95 sm:text-base ${
                      cta.primary
                        ? "bg-gold text-navy hover:bg-gold-light shadow-black/20"
                        : "border border-white/30 bg-transparent text-white backdrop-blur-sm hover:bg-white/10"
                    }`}
                  >
                    {cta.label}
                    {cta.primary && (
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    )}
                  </a>
                );
              }
              return (
                <Link
                  key={cta.label}
                  // An in-page anchor stays on the home page (the hero lives
                  // there). It used to be rewritten to /admissions, a route
                  // that does not exist, so every such CTA landed on a 404.
                  href={cta.href.startsWith("#") ? `/${cta.href}` : cta.href}
                  target={cta.href.startsWith("http") ? "_blank" : undefined}
                  rel={
                    cta.href.startsWith("http")
                      ? "noopener noreferrer"
                      : undefined
                  }
                  className={`inline-flex h-12 items-center justify-center gap-2 rounded-full px-7 text-sm font-bold shadow-lg transition-transform hover:scale-105 active:scale-95 sm:text-base ${
                    cta.primary
                      ? "bg-gold text-navy hover:bg-gold-light shadow-black/20"
                      : "border border-white/30 bg-transparent text-white backdrop-blur-sm hover:bg-white/10"
                  }`}
                >
                  {cta.label}
                  {cta.primary && (
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  )}
                </Link>
              );
            })}
            {/* Fixed, not CMS-driven: the home hero editor has no CTA fields.
                Skipped if a stored CTA already points at the Careers page. */}
            {!ctas.some(
              (cta) => cta.href.replace(/\/+$/, "") === "/careers",
            ) && (
              <Link
                href="/careers"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-white/30 bg-transparent px-7 text-sm font-bold text-white shadow-lg backdrop-blur-sm transition-transform hover:scale-105 hover:bg-white/10 active:scale-95 sm:text-base"
              >
                <BriefcaseBusiness className="h-4 w-4" aria-hidden="true" />
                Apply Job Now
              </Link>
            )}
          </motion.div>
        </div>

        {/* Right Content - Cards Box */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.65, delay: 0.35, ease: "easeOut" }}
          className="mx-auto flex w-full max-w-md flex-col items-center gap-4 sm:max-w-xl lg:max-w-none lg:translate-x-8 lg:items-end xl:translate-x-10"
        >
          <div className="flex w-full flex-col items-center gap-4 lg:items-end">
            {cards.map((card, index) => {
              const expanded = isCardExpanded(index);

              return (
                <motion.article
                  key={card.title}
                  onHoverStart={() => {
                    if (!isTouchScreen) {
                      setHoveredCard(index);
                    }
                  }}
                  onHoverEnd={() => {
                    if (!isTouchScreen) {
                      setHoveredCard(null);
                    }
                  }}
                  onClick={() => router.push(card.href)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      router.push(card.href);
                    }
                  }}
                  role="link"
                  tabIndex={0}
                  className={`w-full cursor-pointer overflow-hidden rounded-xl border border-[#f2d89a]/55 bg-[#ffffff]/92 shadow-md transition-all duration-300 ease-out sm:w-[24rem] sm:rounded-2xl ${expanded ? "px-5 py-4 shadow-lg" : "px-4 py-3 hover:shadow-lg"}`}
                  transition={{ duration: 0.28, ease: "easeOut" }}
                >
                  <div className="min-w-0">
                    <h3 className="font-sans text-[1.1rem] leading-tight font-bold tracking-tight text-[#0a1628]">
                      {card.title}
                    </h3>
                    <div className="mt-1.5 flex items-center gap-1.5 text-xs">
                      <span className="inline-flex items-center gap-1 font-bold text-[#d4a024]">
                        {card.ctaLabel}
                        <ArrowRight className="h-3 w-3" aria-hidden="true" />
                      </span>
                    </div>

                    <AnimatePresence initial={false}>
                      {expanded && (
                        <motion.div
                          key="expanded-content"
                          initial={{ height: 0, opacity: 0, y: 4 }}
                          animate={{ height: "auto", opacity: 1, y: 0 }}
                          exit={{ height: 0, opacity: 0, y: 4 }}
                          transition={{ duration: 0.26, ease: "easeOut" }}
                          className="overflow-hidden"
                        >
                          <p className="pt-2.5 text-[13px] leading-snug text-slate-600">
                            {card.description}
                          </p>
                          <div className="mt-2 flex flex-wrap items-center gap-1.5 text-xs">
                            <span className="text-[#d4a024]">|</span>
                            <span className="font-semibold text-slate-600">
                              {card.highlights}
                            </span>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </motion.div>
      </div>

      <div className="pointer-events-none absolute right-0 bottom-3 left-0 z-20 md:bottom-4">
        <div className="mx-auto w-full max-w-352 px-4 md:px-8 lg:px-10">
          <div className="flex flex-col items-center gap-2">
            <div className="w-full">
              <Accreditations variant="hero" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
