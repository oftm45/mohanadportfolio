import { scrollToSection as goToSection } from '@/lib/scrollToSection';
import TextType from '@/components/ui/text-type/TextType';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { ArrowDown, Mail, FileDown } from 'lucide-react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import TechText from '@/components/ui/TechText';

export const HeroSection = () => {
  const { t } = useLanguage();
  const ref = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.8]);

  const scrollToSection = (sectionId: string) => {
    goToSection(sectionId);
  };

  const typingWords = ['Mechatronics & Robotics', 'Embedded IoT & AI', 'Grade 12 STEM Innovator', 'FIRST Global Gold Medalist', 'ICSC Ambassador'];

  return (
    <section ref={ref} id="hero" className="min-h-screen pt-28 pb-12 flex items-center justify-center relative overflow-hidden scroll-mt-24">
      <motion.div 
        style={{}}
        className="container mx-auto px-6 text-center relative z-10"
      >
        {/* Main Content */}
        <div className="max-w-4xl mx-auto">
          {/* Profile Photo */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="mb-8"
          >
            <div className="w-44 h-44 mx-auto rounded-full overflow-hidden border-2 border-primary shadow-[0_0_30px_hsl(var(--primary)/0.6)]">
              <img 
                src="/lovable-uploads/profile.webp"
                alt="Mohanad Abubaker"
                width={176}
                height={176}
                {...{ fetchpriority: "high" }}
                decoding="async"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>

          {/* Hero Text with high-contrast color and clean display */}
          <motion.h1 
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="mb-6 font-display text-accent"
          >
            <span className="sr-only">{t('heroTitle')}</span>
            <div aria-hidden="true" className="h-32 w-full md:h-40">
              <TechText
                text={t('heroTitle').trim()}
                fontWeight={400}
                fontSize={72}
                letterSpacing={0}
                color="hsl(345 78% 66%)"
                accentColor="hsl(345 85% 80%)"
                reveal="letter"
                dashLength={4}
                dashGap={2}
                specks={12}
                selection={false}
                labels={false}
                intro="none"
                sweep
                speed={1.2}
                clickKick
                guides={false}
              />
            </div>
          </motion.h1>

          {/* Typing Words Effect */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mb-4 flex h-10 items-center justify-center text-xl font-medium text-foreground md:text-2xl"
          >
            <TextType
              as="span"
              text={typingWords}
              typingSpeed={70}
              pauseDuration={1800}
              deletingSpeed={40}
              deleteMode="select"
              typeEffect="blur"
              mistakes={0.15}
              cursorStyle="bar"
              cursorColor="hsl(var(--primary))"
              cursorGlide
              showCursor
            />
          </motion.div>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-8 leading-relaxed"
          >
            {t('heroDescription')}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12"
          >
            <Button
              asChild
              size="lg"
              className="min-w-[200px] bg-primary text-primary-foreground hover:bg-primary/85 hover:shadow-[0_0_25px_hsl(var(--primary)/0.6)] transition-smooth"
            >
              <a href="/Mohanad-Abubaker-CV.pdf" download="Mohanad-Abubaker-CV.pdf">
                <FileDown className="w-5 h-5 mr-2" />
                Download CV
              </a>
            </Button>
            <Button
              onClick={() => scrollToSection('contact')}
              variant="outline"
              size="lg"
              className="group glass border-secondary/50 hover:border-secondary hover:bg-secondary/10 min-w-[200px] transition-smooth"
            >
              <Mail className="w-5 h-5 mr-2 group-hover:scale-110 transition-spring" />
              {t('contactMe')}
            </Button>
          </motion.div>

          {/* Scroll Indicator */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="flex flex-col items-center"
          >
            <p className="text-sm text-muted-foreground mb-2">
              Scroll to explore
            </p>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => scrollToSection('about')}
              aria-label="Scroll to about section"
              className="p-2 rounded-full glass hover:glow-primary transition-smooth animate-bounce"
            >
              <ArrowDown className="w-6 h-6 text-accent" />
            </motion.button>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};