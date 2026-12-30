import { useState, useRef } from 'react';
import { useIsMobile } from '@/hooks/use-mobile';
import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink, ChevronLeft, ChevronRight } from 'lucide-react';
import { PROJECT_CARDS } from '@/data/projects';
import { RightsNotice, useRightsToast } from '@/components/RightsNotice';
import CardSwap, { Card, CardSwapRef } from '@/components/ui/CardSwap';
import { Button } from '@/components/ui/button';
import { TextScrollTitle } from '@/components/ui/text-scroll-animation';

export const ProjectsSection = () => {
  const isMobile = useIsMobile();
  const sectionRef = useRightsToast<HTMLElement>();
  const swapRef = useRef<CardSwapRef>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section id="projects" ref={sectionRef} className="py-14 md:py-16 relative overflow-hidden scroll-mt-24">
      <div className="container mx-auto px-4 sm:px-6 max-w-6xl">
        {/* Centered Section Header */}
        <div className="text-center mb-8 sm:mb-12 max-w-3xl mx-auto">
          <div>
            <TextScrollTitle
              text="Featured Projects"
              className="font-display text-4xl md:text-5xl lg:text-6xl text-foreground"
            />
          </div>
          <p className="text-sm sm:text-base text-muted-foreground mt-2">
            Explore STEM innovations in Mechatronics, Robotics, AI and IoT
          </p>
        </div>

        {/* 3D CardSwap View with Project Visuals */}
        <div className="flex flex-col items-center">
          <div className="w-full h-[560px] sm:h-[660px] md:h-[710px] flex items-center justify-center my-2">
            <CardSwap
              ref={swapRef}
              width={isMobile ? 320 : 620}
              height={isMobile ? 510 : 520}
              cardDistance={isMobile ? 16 : 46}
              verticalDistance={isMobile ? 22 : 48}
              depth={75}
              skewAmount={isMobile ? 2 : 5}
              visibleCards={PROJECT_CARDS.length}
              delay={4500}
              autoplay={false}
              pauseOnHover={true}
              draggable={true}
              speed={1.1}
              bounce={0.35}
              hoverSpread={isMobile ? 0 : 0.14}
              parallax={0.08}
              cardRadius={24}
              onChange={(idx) => setActiveIndex(idx)}
              className="w-full h-full"
            >
              {PROJECT_CARDS.map((p, i) => (
                <Card
                  key={p.slug}
                  className="p-5 sm:p-6 md:p-7 flex flex-col justify-between h-full bg-gradient-to-br from-primary/20 to-background border border-primary/50 text-foreground shadow-[0_25px_60px_rgba(0,0,0,0.85)]"
                >
                  <div className="flex-1 flex flex-col min-h-0">
                    {/* Top bar */}
                    <div className="flex items-center justify-between gap-3 mb-3">
                      <span className="rounded-full bg-primary/25 border border-primary/60 px-3 py-0.5 text-xs font-mono text-accent">
                        0{i + 1} / 0{PROJECT_CARDS.length}
                      </span>
                      <span className="text-xs text-muted-foreground font-mono uppercase tracking-wider">
                        {p.tags[0]}
                      </span>
                    </div>

                    {/* Project 3D Preview Thumbnail */}
                    <div className="relative h-32 sm:h-36 w-full rounded-xl overflow-hidden border border-primary/35 bg-black/60 mb-3.5 shrink-0">
                      <img
                        src={p.cardImage.src}
                        alt={p.cardImage.alt}
                        loading="lazy"
                        decoding="async"
                        draggable={false}
                        className="w-full h-full object-cover"
                      />
                      <span className="absolute top-2 right-2 rounded-full bg-black/75 border border-primary/50 px-2.5 py-0.5 text-[10px] font-mono uppercase tracking-wider text-accent backdrop-blur-sm">
                        {p.cardImage.badge}
                      </span>
                    </div>

                    {/* Title & Subtitle */}
                    <h3 className="font-display text-2xl sm:text-3xl text-foreground mb-1 leading-tight">
                      {p.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-accent mb-2.5 font-medium">
                      {p.subtitle}
                    </p>

                    {/* Description */}
                    <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed line-clamp-3 sm:line-clamp-4 mb-3">
                      {p.desc}
                    </p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-1.5 mb-2 mt-auto">
                      {p.tags.slice(0, 4).map((t) => (
                        <span
                          key={t}
                          className="rounded-md bg-primary/20 border border-primary/40 px-2 py-0.5 text-[11px] text-foreground/90"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Bottom Actions */}
                  <div className="pt-3 border-t border-primary/25 flex items-center justify-between gap-3 mt-2 shrink-0">
                    <Link
                      to={`/projects/${p.slug}`}
                      aria-label={`View details for ${p.title}`}
                      className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-xs sm:text-sm font-medium text-primary-foreground transition-all hover:shadow-[0_0_25px_hsl(var(--primary)/0.7)] hover:scale-105"
                      onPointerDown={(e) => e.stopPropagation()}
                      onClick={(e) => e.stopPropagation()}
                    >
                      Explore Project <ArrowRight className="w-4 h-4" />
                    </Link>

                    {p.link && (
                      <a
                        href={p.link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-accent hover:underline px-3 py-1.5 rounded-full hover:bg-primary/10 transition-colors"
                        onPointerDown={(e) => e.stopPropagation()}
                        onClick={(e) => e.stopPropagation()}
                      >
                        {p.link.label} <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </Card>
              ))}
            </CardSwap>
          </div>

          {/* Controls & Indicator */}
          <div className="flex items-center justify-center gap-4 mt-6">
            <Button
              variant="outline"
              size="icon"
              onClick={() => swapRef.current?.prev()}
              className="h-10 w-10 rounded-full border-primary/60 hover:bg-primary/20 text-foreground"
              aria-label="Previous project"
            >
              <ChevronLeft className="w-5 h-5" />
            </Button>

            <div className="flex items-center gap-2">
              <span className="text-xs font-mono text-accent px-2.5 py-1 rounded-full bg-primary/15 border border-primary/40">
                0{activeIndex + 1} / 0{PROJECT_CARDS.length}
              </span>
              <div className="flex items-center gap-1.5">
                {PROJECT_CARDS.map((proj, i) => (
                  <button
                    key={proj.slug}
                    type="button"
                    onClick={() => swapRef.current?.goTo(i)}
                    aria-label={`Show project ${i + 1}: ${proj.title}`}
                    aria-pressed={i === activeIndex}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      i === activeIndex
                        ? 'w-6 bg-accent'
                        : 'w-2 bg-primary/30 hover:bg-primary/60'
                    }`}
                  />
                ))}
              </div>
            </div>

            <Button
              variant="outline"
              size="icon"
              onClick={() => swapRef.current?.next()}
              className="h-10 w-10 rounded-full border-primary/60 hover:bg-primary/20 text-foreground"
              aria-label="Next project"
            >
              <ChevronRight className="w-5 h-5" />
            </Button>
          </div>

          <p className="text-xs text-muted-foreground mt-3 flex items-center gap-1">
            <span>Drag or click cards to swap</span> · <span>Use arrow keys or buttons</span>
          </p>
        </div>

        <RightsNotice owner="Mohanad Abubaker & project teams" className="mt-12" />
      </div>
    </section>
  );
};
