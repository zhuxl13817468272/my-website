import { HeroSection } from './components/Hero';
import { Navbar } from './components/Navigation';
import { ThemeToggle } from './components/ThemeToggle';
import { ProjectSection, projects } from './components/Projects';
import { AboutSection } from './components/About';

function App() {
  const aboutParagraphs = [
    '我是一名热爱技术的全栈开发者，专注于构建现代化的 Web 应用程序。拥有多年的前端和后端开发经验，熟悉 React、TypeScript、Node.js 等技术栈。',
    '我相信代码不仅仅是功能的实现，更是艺术与工程的结合。每一个项目都是一次创新的机会，我始终追求在性能、可用性和美观之间找到最佳平衡点。',
    '工作之余，我喜欢探索新技术、参与开源项目，并与开发者社区分享我的经验和见解。让我一起创造令人惊叹的数字产品！',
  ];

  return (
    <>
      <ThemeToggle />
      <Navbar name="Your Name" />
      <main>
        <HeroSection
          name="Your Name"
          title="Full-Stack Developer"
          tagline="Building digital experiences with passion and precision"
          ctaText="View My Projects"
          ctaHref="#projects"
        />
        <ProjectSection projects={projects} title="My Projects" />
        <AboutSection
          name="Your Name"
          paragraphs={aboutParagraphs}
          brandTag="赋才空间"
        />
      </main>
      <footer className="py-8 text-center border-t border-primary/10 dark:border-primary-dark/10">
        <p className="text-sm text-muted-foreground dark:text-muted-foreground-dark">
          © 2024 Your Name. All rights reserved.
        </p>
      </footer>
    </>
  );
}

export default App;
