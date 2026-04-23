import ScrollReveal from '../components/animation/ScrollReveal';

export default function Home() {
  return (
    <main className="min-h-screen py-20">
      <section className="h-screen flex items-center justify-center">
        <h1 className="text-6xl font-bold">Innovation at Scale</h1>
      </section>
      
      <div className="p-20 space-y-40">
        <ScrollReveal>
          <h2 className="text-4xl">We build custom software solutions.</h2>
        </ScrollReveal>
        <ScrollReveal>
          <h2 className="text-4xl">Cloud infrastructure that never sleeps.</h2>
        </ScrollReveal>
      </div>
    </main>
  );
}