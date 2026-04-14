export interface AboutSectionProps {
  photoUrl?: string;
  name: string;
  paragraphs: string[];
  brandTag?: string;
}

export function AboutSection({
  photoUrl = 'https://picsum.photos/seed/avatar/400/400',
  name,
  paragraphs,
  brandTag = '赋才空间',
}: AboutSectionProps) {
  return (
    <section
      id="about"
      className="px-4 py-16 sm:px-6 sm:py-24 lg:py-24 bg-background dark:bg-background-dark"
      aria-labelledby="about-heading"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Title */}
        <h2 id="about-heading" className="sr-only">关于我</h2>

        {/* Grid Layout: Photo + Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left: Photo */}
          <div className="flex justify-center lg:justify-end">
            <div className="relative">
              <div className="w-48 h-48 sm:w-56 sm:h-56 lg:w-64 lg:h-64 rounded-full overflow-hidden border-4 border-primary/20 dark:border-primary-dark/20 shadow-xl">
                <img
                  src={photoUrl}
                  alt={name}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Decorative ring */}
              <div className="absolute inset-0 rounded-full border-2 border-primary/10 -m-2 -z-10" />
            </div>
          </div>

          {/* Right: Content */}
          <div className="text-center lg:text-left">
            {/* Name */}
            <h3 className="text-3xl sm:text-4xl font-bold text-foreground dark:text-foreground-dark mb-4">
              {name}
            </h3>

            {/* Paragraphs */}
            <div className="space-y-4 mb-8">
              {paragraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className="text-base sm:text-lg text-muted-foreground dark:text-muted-foreground-dark leading-relaxed"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Brand Tag */}
            <div className="inline-flex items-center">
              <span className="px-4 py-2 rounded-full bg-primary/10 dark:bg-primary-dark/20 text-primary dark:text-primary-dark text-sm font-medium">
                {brandTag}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
