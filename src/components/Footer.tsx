import Link from "next/link";

export default function Footer() {
  return (
    <footer className="footer">
      <div>
        <strong>VORTEX.</strong>
        <p>نحو حماية أذكى. وأثر أخف.</p>
      </div>
      <Link href="https://www.instagram.com/vortex__om/" target="_blank" rel="noreferrer">
        INSTAGRAM ↗
      </Link>
      <small>© 2026 VORTEX · INJAZ OMAN</small>
    </footer>
  );
}
