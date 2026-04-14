import { ParticleBackground } from './ParticleBackground';

export interface HeroSectionProps {
  name: string;
  title: string;
  tagline: string;
  ctaText: string;
  ctaHref?: string;
}

export function HeroSection({
  name,
  title,
  tagline,
  ctaText,
  ctaHref = '#projects',
}: HeroSectionProps) {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16"
    >
      {/* Gradient background */}
      <div
        className="absolute inset-0 bg-gradient-to-br from-primary/20 via-background to-accent/20
                       dark:from-primary/30 dark:via-background dark:to-accent/30"
      />

      {/* Canvas particle background */}
      <ParticleBackground particleCount={60} />

      {/* Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 py-16 sm:py-24">
        {/* Name */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-foreground mb-4">
          {name}
        </h1>

        {/* Title */}
        <p className="text-lg sm:text-xl md:text-2xl font-medium text-primary mb-6">
          {title}
        </p>

        {/* Tagline */}
        <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
          {tagline}
        </p>

        {/* CTA Button */}
        <a
          href={ctaHref}
          className="inline-flex items-center justify-center px-8 py-3 rounded-full
                     bg-primary text-primary-foreground font-medium
                     hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/50
                     transition-all duration-200"
        >
          {ctaText}
        </a>
      </div>

      {/* Contact section placeholder */}
      <section id="contact" className="absolute bottom-0 left-0 right-0 h-20 bg-background" />
    </section>
  );
}
