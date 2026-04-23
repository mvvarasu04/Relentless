import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="fixed w-full p-6 flex justify-between bg-white/80 backdrop-blur z-50">
      <Link href="/" className="text-xl font-bold">Company</Link>
      <div className="space-x-6">
        <Link href="/about">About</Link>
        <Link href="/portfolio">Portfolio</Link>
        <Link href="/services">Services</Link>
        <Link href="/contact" >Contact</Link>
      </div>
    </nav>
  );
}