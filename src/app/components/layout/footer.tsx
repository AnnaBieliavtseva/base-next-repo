import { Container } from './container'
export function Footer() {
  return (
    <footer className="border-t border-white/10 py-8 text-sm text-right text-white/60">
      <Container>© {new Date().getFullYear()} Project Starter</Container>
    </footer>
  )
}
