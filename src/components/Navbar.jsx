import { useState } from 'react'
import { MenuIcon, XIcon } from 'lucide-react'
import { navLinks } from '../data/data'

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <>
      <nav className="fixed top-0 z-50 w-full bg-white/95 px-auto shadow-sm backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between py-4 font-medium">
          <a href="/" aria-label="Go to homepage">
            <img src="/assets/logo.svg" alt="Restaurant logo" className="h-10 w-auto" />
          </a>

          <div className="hidden items-center gap-10 md:flex">
            {navLinks.map((link) => (
              <a key={link.name} href={link.href} className="hover:text-orange-500 transition-colors">
                {link.name}
              </a>
            ))}
          </div>

          <a
            href="#booking-process"
            className="hidden rounded-full bg-orange-500 px-6 py-3 text-white transition hover:bg-orange-600 sm:block"
          >
            Book a Table
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="rounded-md bg-zinc-800 p-2 text-white md:hidden"
            aria-label="Open navigation menu"
            aria-expanded={mobileOpen}
          >
            <MenuIcon />
          </button>
        </div>
      </nav>

      <div
        className={`fixed inset-0 z-[60] flex flex-col items-center justify-center space-y-6 bg-white px-6 font-medium transition-transform duration-300 md:hidden ${
          mobileOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
        aria-hidden={!mobileOpen}
      >
        {navLinks.map((link) => (
          <a
            key={link.name}
            href={link.href}
            className="text-2xl text-zinc-800 transition hover:text-orange-500"
            onClick={() => setMobileOpen(false)}
          >
            {link.name}
          </a>
        ))}
        <a
          href="#booking-process"
          className="rounded-full bg-orange-500 px-6 py-3 text-white transition hover:bg-orange-600"
          onClick={() => setMobileOpen(false)}
        >
          Book a Table
        </a>
        <button
          type="button"
          onClick={() => setMobileOpen(false)}
          className="absolute right-6 top-6 rounded-md bg-zinc-800 p-2 text-white"
          aria-label="Close navigation menu"
        >
          <XIcon />
        </button>
      </div>
    </>
  )
}

export default Navbar
