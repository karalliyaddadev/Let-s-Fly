"use client";

import { getImageProps } from "next/image";
import { Fragment, useEffect, useState } from "react";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { useInquiry } from "@/components/inquiry/InquiryProvider";
import { heroSlides } from "@/data/home";
import type { AdminSlide } from "@/lib/hero-api";

const AUTOPLAY_MS = 2000;

type Slide = { desktop: string; mobile: string; title: string; link: string; optimized: boolean };

// The built-in slides: static image paths the Next optimizer can handle.
const staticSlides: Slide[] = heroSlides.map((s) => ({
  desktop: s.image,
  mobile: s.mobileImage,
  title: s.title,
  link: "",
  optimized: true,
}));

// R2 uploads go through the Next image optimizer too (allowed in next.config.ts), so phones get a small photo.
const optimizable = (src: string) => src.startsWith("/") || /^https:\/\/[^/]+\.r2\.dev\//.test(src);

const fromAdmin = (s: AdminSlide): Slide => ({
  desktop: s.desktop,
  mobile: s.mobile,
  title: s.title,
  link: s.link,
  optimized: optimizable(s.desktop) && optimizable(s.mobile),
});

/** `cmsSlides` come from the server (lib/hero-api.ts). With none, the built-in slides show. */
export function HeroSlider({ cmsSlides = [] }: { cmsSlides?: AdminSlide[] }) {
  const [index, setIndex] = useState(0);
  const slides = cmsSlides.length ? cmsSlides.map(fromAdmin) : staticSlides;
  const count = slides.length;
  const hasLinks = slides.some((s) => s.link);
  const { openInquiry } = useInquiry();

  // Slides change on their own; there are no controls.
  useEffect(() => {
    const t = setInterval(() => setIndex((i) => (i + 1) % count), AUTOPLAY_MS);
    return () => clearInterval(t);
  }, [count]);

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Featured holidays"
      className="on-dark relative overflow-hidden bg-navy-900 sm:h-[640px] lg:h-[660px]"
    >
      {slides.map((s, i) => {
        const first = i === 0;
        // The showing photo slowly zooms in (a gentle Ken Burns effect).
        const layer = `object-cover transition-[opacity,scale] ease-out ${
          i === index ? "scale-110 opacity-100 duration-[800ms,3000ms]" : "scale-100 opacity-0 duration-[800ms,0ms] [transition-delay:0ms,800ms]"
        }`;
        const content = s.optimized ? (
          (() => {
            // Art direction: phones get the portrait photo, `sm` (40rem) and up the landscape one.
            const common = {
              alt: "",
              fill: true,
              sizes: "100vw",
              loading: first ? "eager" : "lazy",
              fetchPriority: first ? "high" : "auto",
            } as const;
            const { props: { srcSet: landscape } } = getImageProps({ ...common, src: s.desktop });
            const { props: portrait } = getImageProps({ ...common, src: s.mobile });
            return (
              <picture>
                <source media="(min-width: 40rem)" srcSet={landscape} sizes="100vw" />
                {/* eslint-disable-next-line jsx-a11y/alt-text -- alt="" comes from getImageProps */}
                <img {...portrait} className={layer} />
              </picture>
            );
          })()
        ) : (
          // Admin uploads are R2 HTTPS URLs (or legacy base64 WebP), so both files are
          // stacked and swapped in CSS at the same 40rem breakpoint as <picture>.
          // Only data URLs (old base64 uploads) land here; see `optimizable` above.
          <>
            <img alt={s.title} className={`hidden min-[40rem]:block absolute inset-0 h-full w-full ${layer}`} loading={first ? "eager" : "lazy"} src={s.desktop} />
            <img alt={s.title} className={`block min-[40rem]:hidden absolute inset-0 h-full w-full ${layer}`} loading={first ? "eager" : "lazy"} src={s.mobile} />
          </>
        );
        return s.link ? (
          <a key={`${s.title}-${i}`} className="absolute inset-0" href={s.link} aria-label={s.title || "See this holiday"}>{content}</a>
        ) : (
          <Fragment key={`${s.title}-${i}`}>{content}</Fragment>
        );
      })}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(11,37,69,.5)_0%,rgba(11,37,69,.9)_100%)] sm:bg-[linear-gradient(90deg,rgba(11,37,69,.94)_0%,rgba(11,37,69,.78)_35%,rgba(19,87,155,.35)_70%,rgba(19,87,155,.1)_100%)]" />

      <Container className={`relative flex h-full flex-col justify-start gap-5 pt-6 pb-16 text-white sm:justify-center sm:gap-[22px] sm:pt-0${hasLinks ? " pointer-events-none" : ""}`}>
        <Eyebrow onDark className="animate-rise">
          Your journey · Our passion
        </Eyebrow>
        <h1 className="max-w-[18ch] animate-rise [animation-delay:120ms] text-display">
          Plan your next trip with us today
        </h1>
        <p className="max-w-[52ch] animate-rise text-lead [animation-delay:240ms] text-white/85">
          Discover cheap flights, visa assistance, customised holiday tours, and complete travel management
          solutions.
        </p>
        <div className="flex animate-rise items-center gap-2 text-small text-white/80 [animation-delay:340ms]">
          <Icon name="verified" size={20} fill className="text-sun-400" />
          Most trusted travel agency in Sri Lanka
        </div>
        <div className={`mt-1.5 flex animate-rise flex-col gap-3 *:w-full [animation-delay:440ms] sm:flex-row sm:flex-wrap sm:gap-3.5 sm:*:w-auto${hasLinks ? " pointer-events-auto" : ""}`}>
          <Button
            variant="primary"
            size="xl"
            icon="arrow_forward"
            className="px-[30px] shadow-[0_8px_24px_rgba(0,0,0,.25)]"
            onClick={() => openInquiry()}
          >
            Plan My Trip
          </Button>
          <ButtonLink href="/air-tickets" variant="ghostOnDark" size="xl" leadingIcon="flight">
            Book a Flight
          </ButtonLink>
        </div>
      </Container>

      <div className="pointer-events-none absolute inset-x-0 bottom-6 lg:bottom-9">
        <Container className="flex items-center">
          <div aria-hidden="true" className="flex items-center gap-2.5">
            {slides.map((s, i) => (
              <span
                key={`${s.title}-${i}`}
                className={`h-2 rounded-full transition-all duration-300 ${i === index ? "w-8 bg-sun-400" : "w-2 bg-white/50"}`}
              />
            ))}
          </div>
        </Container>
      </div>
    </section>
  );
}
