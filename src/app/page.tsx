import Header from '@/components/landing/header';
import Hero from '@/components/landing/hero';
import Skills from '@/components/landing/skills';
import Projects from '@/components/landing/projects';
import Footer from '@/components/landing/footer';
import Learnings from '@/components/landing/learnings';

export default function Home() {
  return (
    <div className="flex min-h-dvh flex-col bg-background">
      <Header />
      <main className="flex-1">
        <Hero />
        <Skills />
        <Learnings />
        <Projects />
      </main>
      <Footer />
    </div>
  );
}
