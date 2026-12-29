import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { PROJECT_CARDS } from '@/data/projects';
import { RightsNotice, useRightsToast } from '@/components/RightsNotice';
import { TextScrollTitle } from '@/components/ui/text-scroll-animation';

export const ProjectsSection = () => {
  const sectionRef = useRightsToast<HTMLElement>();

  return (
    <section id="projects" ref={sectionRef} className="py-14 md:py-16 relative scroll-mt-24">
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

        {/* Clean Responsive Grid (no images, no 3D stack) */}
        <div className="grid md:grid-cols-2 gap-6">
          {PROJECT_CARDS.map((p, i) => (
            <motion.article
              key={p.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
              className="flex flex-col rounded-2xl border border-primary/50 bg-gradient-to-br from-[#1a060d]/90 via-[#120308]/90 to-[#080104]/90 p-6 sm:p-7 transition-all hover:-translate-y-1 hover:border-primary hover:shadow-[0_0_35px_hsl(var(--primary)/0.45)]"
            >
              <div className="flex items-center justify-between gap-3 mb-3">
                <span className="rounded-full bg-primary/25 border border-primary/60 px-3 py-0.5 text-xs font-mono text-accent">
                  0{i + 1} / 0{PROJECT_CARDS.length}
                </span>
                <span className="text-xs text-muted-foreground font-mono uppercase tracking-wider">
                  {p.tags[0]}
                </span>
              </div>

              <h3 className="font-display text-3xl text-foreground mb-1">{p.title}</h3>
              <p className="text-sm text-accent mb-3 font-medium">{p.subtitle}</p>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed mb-5 flex-1">
                {p.desc}
              </p>

              <div className="flex flex-wrap gap-2 mb-5">
                {p.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded-md bg-primary/20 border border-primary/40 px-2.5 py-0.5 text-xs text-foreground/90"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <div className="pt-4 border-t border-primary/25 flex flex-wrap gap-3">
                <Link
                  to={`/projects/${p.slug}`}
                  aria-label={`Explore ${p.title}`}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-shadow hover:shadow-[0_0_25px_hsl(var(--primary)/0.6)]"
                >
                  Explore Project <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                {p.link && (
                  <a
                    href={p.link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-primary px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
                  >
                    {p.link.label} <ExternalLink className="w-4 h-4" aria-hidden="true" />
                  </a>
                )}
              </div>
            </motion.article>
          ))}
        </div>

        <RightsNotice owner="Mohanad Abubaker & project teams" className="mt-10" />
      </div>
    </section>
  );
};
