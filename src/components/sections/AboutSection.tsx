import { SectionHeading } from '../ui';
import { useIntersectionObserver } from '../../hooks/useIntersectionObserver';
import { aboutBio } from '../../data/content';

export function AboutSection() {
  const { ref, isVisible } = useIntersectionObserver();

  return (
    <section id="about" className="py-12 sm:py-16 md:py-24 px-4 sm:px-6" ref={ref}>
      <div className="max-w-4xl mx-auto">
        <SectionHeading>about_me</SectionHeading>

        <div
          className={`
            bg-[var(--color-bg-card)]
            backdrop-blur-sm
            border border-[var(--color-neon-cyan)]/20
            rounded-lg
            p-6 sm:p-8
            flex flex-col md:flex-row gap-6 md:gap-8 items-center md:items-start
            transition-all duration-700
            ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}
          `}
        >
          <img
            src={aboutBio.photo.src}
            alt={aboutBio.photo.alt}
            width={160}
            height={160}
            loading="lazy"
            className="w-32 h-32 sm:w-40 sm:h-40 shrink-0 rounded-lg object-cover border border-[var(--color-neon-cyan)]/40 shadow-[0_0_20px_rgba(0,245,255,0.15)]"
          />

          <div className="font-mono text-sm sm:text-base leading-relaxed">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-[var(--color-terminal-prompt)]">$</span>
              <span className="text-[var(--color-text-primary)]">cat about.md</span>
            </div>

            <p className="text-[var(--color-neon-cyan)] text-lg sm:text-xl font-semibold mb-4 ml-3 sm:ml-4">
              {aboutBio.greeting}
            </p>

            {aboutBio.paragraphs.map((paragraph, index) => (
              <p
                key={index}
                className="text-[var(--color-text-secondary)] mb-4 last:mb-0 ml-3 sm:ml-4"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
