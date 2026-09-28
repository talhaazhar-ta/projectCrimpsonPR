"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperType } from "swiper";
import { A11y, Autoplay, EffectFade, Keyboard } from "swiper/modules";
import "swiper/css/effect-fade";
import { contact, EXTERNAL, heroSlides, journals, outletLogos } from "@/data/crimson-home";

const DELAY = 6500;

const clippings = [
  { outlet: "The Business Review", kicker: "Founders", head: "Your Name: the founder redefining an industry", tilt: "-3deg" },
  { outlet: "Science & Society", kicker: "Research", head: "The researcher whose work is shaping the field", tilt: "2deg" },
  { outlet: "The Leadership Journal", kicker: "Interview", head: "Your story, told by the press in 3 days", tilt: "-1deg" },
];

const heroLogos = outletLogos.filter((l) =>
  ["Forbes", "Yahoo Finance", "Associated Press", "Business Insider", "MarketWatch", "USA Today",
    "Benzinga", "Nasdaq", "Digital Journal", "Entrepreneur", "Morningstar", "Google News"].includes(l.name),
);

function resolveHref(href: string) {
  if (href === "consult") return { href: contact.consultUrl, ...EXTERNAL };
  if (href === "order") return { href: contact.orderUrl };
  return { href };
}

function Visual({ kind }: { kind: string }) {
  if (kind === "clippings") {
    return (
      <div className="cr-clips" aria-hidden="true">
        {clippings.map((c, i) => (
          <article key={c.outlet} className="cr-clip" style={{ ["--tilt" as string]: c.tilt, ["--i" as string]: i }}>
            <div className="cr-clip__mast">{c.outlet}</div>
            <div className="cr-clip__kicker cr-mono">{c.kicker}</div>
            <div className="cr-clip__head">{c.head}</div>
            <div className="cr-clip__lines"><span /><span /><span /></div>
          </article>
        ))}
        <div className="cr-seal"><span>Featured</span><strong>3</strong><span>days</span></div>
      </div>
    );
  }
  if (kind === "logos") {
    return (
      <div className="cr-hero-logos">
        <p className="cr-hero-logos__mast cr-mono" aria-hidden="true">Example outlets</p>
        <ul className="cr-hero-logos__grid" aria-label="Examples of outlets">
          {heroLogos.map((l, i) => (
            <li key={l.name} style={{ ["--i" as string]: i }}>
              <Image src={l.src} alt={l.name} width={240} height={120} sizes="140px" />
            </li>
          ))}
        </ul>
      </div>
    );
  }
  return (
    <div className="cr-hero-academia">
      <div className="cr-hero-academia__frame">
        <Image
          src="/assets/img/crimson/pub-lady.jpg"
          alt="Graduate in cap and gown resting on a stack of books"
          width={400}
          height={560}
          sizes="(max-width: 991px) 70vw, 360px"
        />
      </div>
      <ul className="cr-hero-academia__badges" aria-label="Indexed publishers">
        {journals.slice(0, 3).map((j, i) => (
          <li key={j.name} style={{ ["--i" as string]: i }}>
            <Image src={j.src} alt={j.name} width={200} height={90} sizes="120px" />
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function HeroSlider() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const swiperRef = useRef<SwiperType | null>(null);
  const barRef = useRef<HTMLDivElement | null>(null);
  const rootRef = useRef<HTMLElement | null>(null);
  const pausedRef = useRef(false);
  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  // Stop autoplay while a *keyboard* user is inside the hero. Taps on phones
  // also focus buttons, so only :focus-visible (keyboard focus) counts.
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const onIn = (e: FocusEvent) => {
      if ((e.target as HTMLElement).matches?.(":focus-visible")) swiperRef.current?.autoplay?.pause();
    };
    const onOut = (e: FocusEvent) => {
      if (!root.contains(e.relatedTarget as Node) && !pausedRef.current) swiperRef.current?.autoplay?.resume();
    };
    root.addEventListener("focusin", onIn);
    root.addEventListener("focusout", onOut);
    return () => {
      root.removeEventListener("focusin", onIn);
      root.removeEventListener("focusout", onOut);
    };
  }, []);

  // Swiper reads `autoplay` only once, so drive it from state instead.
  useEffect(() => {
    const s = swiperRef.current;
    if (!s?.autoplay) return;
    if (paused) s.autoplay.stop();
    else s.autoplay.start();
  }, [paused]);

  return (
    <section ref={rootRef} className="cr-hero" aria-roledescription="carousel" aria-label="Highlights">
      <div className="container">
        <Swiper
          modules={[A11y, Autoplay, EffectFade, Keyboard]}
          effect="fade"
          fadeEffect={{ crossFade: true }}
          speed={800}
          rewind
          autoplay={{ delay: DELAY, pauseOnMouseEnter: true, disableOnInteraction: false }}
          keyboard={{ enabled: true, onlyInViewport: true }}
          a11y={{ enabled: true, slideRole: "group", slideLabelMessage: "{{index}} of {{slidesLength}}" }}
          onSwiper={(s) => { swiperRef.current = s; }}
          onSlideChange={(s) => setActive(s.realIndex)}
          onAutoplayTimeLeft={(_s, _t, progress) => {
            barRef.current?.style.setProperty("--progress", String(1 - progress));
          }}
          className="cr-hero__swiper"
        >
          {heroSlides.map((slide, i) => {
            const Heading = i === 0 ? "h1" : "h2";
            const primary = resolveHref(slide.primary.href);
            const secondary = resolveHref(slide.secondary.href);
            return (
              <SwiperSlide key={slide.id} className="cr-hero__slide">
                {/* Faded-out slides stay in the DOM; inert keeps their links out of the tab order. */}
                <div className="row align-items-center g-4 g-lg-5 cr-hero__row" inert={i !== active}>
                  <div className="col-lg-7">
                    <div className="cr-hero__copy">
                      <span className="cr-kicker cr-hero__anim" style={{ ["--d" as string]: 0 }}>{slide.kicker}</span>
                      <Heading className="cr-display cr-hero__anim" style={{ ["--d" as string]: 1 }}>
                        {slide.title}
                      </Heading>
                      <p className="cr-lead cr-hero__anim" style={{ ["--d" as string]: 2 }}>{slide.text}</p>
                      <div className="cr-hero__actions cr-hero__anim" style={{ ["--d" as string]: 3 }}>
                        <a {...primary} className="cr-btn cr-btn--primary">{slide.primary.label}</a>
                        <a {...secondary} className="cr-btn cr-btn--link">
                          {slide.secondary.label} <span aria-hidden="true">→</span>
                        </a>
                      </div>
                    </div>
                  </div>
                  <div className="col-lg-5">
                    <div className="cr-hero__visual">
                      <Visual kind={slide.visual} />
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            );
          })}
        </Swiper>

        <div className="cr-hero__controls">
          <div className={`cr-hero__tabs ${paused ? "is-static" : ""}`} ref={barRef}>
            {heroSlides.map((s, i) => (
              <button
                key={s.id}
                type="button"
                className={`cr-hero__tab ${i === active ? "is-active" : ""}`}
                aria-label={`Show slide ${i + 1}: ${s.title}`}
                aria-current={i === active ? "true" : undefined}
                onClick={() => swiperRef.current?.slideTo(i)}
              >
                <span className="cr-mono">0{i + 1}</span>
                <span className="cr-hero__bar" aria-hidden="true" />
              </button>
            ))}
          </div>
          <div className="cr-hero__arrows">
            <button type="button" className="cr-round-btn" onClick={() => setPaused((p) => !p)} aria-label={paused ? "Play slideshow" : "Pause slideshow"}>
              <i className={`fas ${paused ? "fa-play" : "fa-pause"}`} aria-hidden="true" />
            </button>
            <button type="button" className="cr-round-btn" onClick={() => swiperRef.current?.slidePrev()} aria-label="Previous slide">
              <span aria-hidden="true">←</span>
            </button>
            <button type="button" className="cr-round-btn" onClick={() => swiperRef.current?.slideNext()} aria-label="Next slide">
              <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>

        <ul className="cr-trust">
          <li><strong>800+</strong> media placements</li>
          <li><strong>Guaranteed</strong> coverage or money back</li>
          <li><strong>Trusted</strong> by founders, executives &amp; researchers</li>
        </ul>
      </div>
    </section>
  );
}
