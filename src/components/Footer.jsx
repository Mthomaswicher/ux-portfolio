export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="footer">
      <span className="footer-logo">MTW.</span>
      <span>© {year} Matthew Thomas-Wicher. Built with React &amp; Framer Motion.</span>
      <span>Washington, D.C.</span>
    </footer>
  )
}
