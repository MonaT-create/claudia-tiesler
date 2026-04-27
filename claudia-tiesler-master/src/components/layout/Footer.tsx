import Link from 'next/link'
import { Container } from '@/components/ui/Container'

const navigation = {
  main: [
    { name: 'Startseite', href: '/' },
    { name: 'Über mich', href: '/ueber-mich' },
    { name: 'Kontakt', href: '/kontakt' },
  ],
  legal: [
    { name: 'Impressum', href: '/impressum' },
    { name: 'Datenschutz', href: '/datenschutz' },
  ],
}

export function Footer() {
  return (
    <footer className="bg-secondary-dark text-gray-100">
      <Container className="py-12 lg:py-16">
        <div className="xl:grid xl:grid-cols-3 xl:gap-8">
          <div className="space-y-8 xl:col-span-1">
            <div>
              <p className="text-xl font-semibold text-white">Claudia Tiesler</p>
              <p className="text-sm text-gray-300">Heilpraktikerin seit 1988</p>
            </div>
            <div className="text-gray-200 space-y-2">
              <p>
                <span aria-hidden="true">📍</span> Bahnhofstraße 21, 93437 Furth im Wald
              </p>
              <p>
                <span aria-hidden="true">📞</span>{" "}
                <a href="tel:+4917656928577" className="hover:text-white transition-colors">
                  0176 - 56 92 85 77
                </a>
              </p>
              <p>
                <span aria-hidden="true">📧</span>{" "}
                <a href="mailto:seelenreinigung@gmail.com" className="hover:text-white transition-colors">
                  seelenreinigung@gmail.com
                </a>
              </p>
              <p>
                <span aria-hidden="true">🌐</span> koerper-seele-gesundheit.com
              </p>
            </div>
          </div>
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-8 xl:col-span-2 xl:mt-0">
            <div>
              <h3 className="text-base font-semibold leading-6 text-white">Navigation</h3>
              <ul role="list" className="mt-4 space-y-4">
                {navigation.main.map((item) => (
                  <li key={item.name}>
                    <Link href={item.href} className="text-gray-200 hover:text-white transition-colors">
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-base font-semibold leading-6 text-white">Rechtliches</h3>
              <ul role="list" className="mt-4 space-y-4">
                {navigation.legal.map((item) => (
                  <li key={item.name}>
                    <Link href={item.href} className="text-gray-200 hover:text-white transition-colors">
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        <div className="mt-12 border-t border-gray-500 pt-8">
          <p className="text-center text-xs text-gray-300">
            &copy; {new Date().getFullYear()} Claudia Tiesler. Alle Rechte vorbehalten.
          </p>
        </div>
      </Container>
    </footer>
  )
}
