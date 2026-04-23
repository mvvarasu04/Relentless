import ScrollReveal from '../components/animation/ScrollReveal';

const projects = [
  { title: "FinTech App", tech: "React & Node.js" },
  { title: "AI Dashboard", tech: "Python & TensorFlow" },
  { title: "SaaS Platform", tech: "Next.js & Supabase" },
];

export default function PortfolioPage() {
  return (
    <main className="pt-32 px-10">
      <h1 className="text-5xl font-bold text-red-400 mb-16">Our Portfolio</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {projects.map((p, i) => (
          <ScrollReveal key={i}>
            <div className="h-64 bg-gray-900 text-white rounded-2xl flex flex-col items-center justify-center">
              <h2 className="text-3xl font-bold">{p.title}</h2>
              <p className="text-gray-400">{p.tech}</p>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </main>
  );
}