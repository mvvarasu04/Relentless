import ScrollReveal from '../components/animation/ScrollReveal';

export default function Contact() {
  return (
    <main className="min-h-screen pt-32 px-10 max-w-2xl mx-auto">
      <ScrollReveal>
        <h1 className="text-5xl font-bold text-red-900">Get In Touch</h1>
        <p className="mt-6 text-lg text-gray-600">
          Ready to start your next project? Let’s talk about your requirements.
        </p>
        
        <form className="mt-10 space-y-6">
          <div>
            <label className="block text-sm font-medium">Name</label>
            <input type="text" className="w-full mt-2 p-3 border rounded-xl" placeholder="John Doe" />
          </div>
          <div>
            <label className="block text-sm font-medium">Email</label>
            <input type="email" className="w-full mt-2 p-3 border rounded-xl" placeholder="john@company.com" />
          </div>
          <div>
            <label className="block text-sm font-medium">Message</label>
            <textarea rows={4} className="w-full mt-2 p-3 border rounded-xl" placeholder="Tell us about your project..." />
          </div>
          <button type="submit" className="w-full bg-black text-white p-4 rounded-xl font-bold hover:bg-gray-800 transition">
            Send Message
          </button>
        </form>
      </ScrollReveal>
    </main>
  );
}