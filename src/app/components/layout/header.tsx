import Link from 'next/link'
import { Container } from './container'

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 backdrop-blur">
      <Container className="flex h-14 items-center justify-between text-sm">
        <Link
          href="/"
          aria-label="Go to home page"
          className="font-logo text-gradient hover:[background-position:100%_0] text-xl inline-block [background-size:200%_100%] md:text-2xl"
        >
          LOGO
        </Link>
        <nav className="flex items-center gap-4">
          <Link href="/about" className="hover:underline">
            About
          </Link>
        </nav>
      </Container>
    </header>
  )
}
