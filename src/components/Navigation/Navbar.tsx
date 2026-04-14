export interface NavLink {
  label: string;
  href: string;
}

export interface NavbarProps {
  name: string;
  links?: NavLink[];
}

const defaultLinks: NavLink[] = [
  { label: '首页', href: '#hero' },
  { label: '项目', href: '#projects' },
  { label: '联系我', href: '#contact' },
];

export function Navbar({ name, links = defaultLinks }: NavbarProps) {
  return (
    <header>
      <nav
        className="fixed top-0 left-0 right-0 z-50 h-16
                   backdrop-blur-md bg-background/80
                   border-b border-primary/10
                   dark:bg-background-dark/80 dark:border-b dark:border-primary-dark/10"
        aria-labelledby="nav-heading"
      >
        <h2 id="nav-heading" className="sr-only">主导航</h2>
        <div className="flex items-center justify-between h-full px-4 sm:px-6">
          {/* Left: Logo / Name */}
          <a
            href="#hero"
            className="text-xl font-bold text-foreground
                       dark:text-foreground-dark
                       hover:text-primary dark:hover:text-primary-dark
                       transition-colors duration-200"
          >
            {name}
          </a>

          {/* Right: Navigation Links */}
          <div className="flex items-center gap-4 sm:gap-8">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-base font-medium text-foreground
                           dark:text-foreground-dark
                           hover:text-primary dark:hover:text-primary-dark
                           transition-colors duration-200"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </nav>
    </header>
  );
}