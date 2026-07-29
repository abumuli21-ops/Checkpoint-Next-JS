import Link from 'next/link';

export default function Navbar() {
  return (
    <nav style={{ padding: '20px', background: '#333', color: '#fff', display: 'flex', gap: '20px' }}>
      <Link href="/" style={{ color: 'white', textDecoration: 'none' }}>Home</Link>
      <Link href="/about" style={{ color: 'white', textDecoration: 'none' }}>About</Link>
      <Link href="/projects" style={{ color: 'white', textDecoration: 'none' }}>Projects</Link>
      <Link href="/contact" style={{ color: 'white', textDecoration: 'none' }}>Contact</Link>
    </nav>
  );
}
