"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { FaBars, FaTimes } from "react-icons/fa";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const menuRef = useRef<HTMLDivElement>(null);

  const closeMenu = useCallback(() => {
    setIsOpen(false);
    document.body.style.overflow = '';
  }, []);

  const toggleMenu = () => {
    setIsOpen((prev) => {
      const next = !prev;
      document.body.style.overflow = next ? 'hidden' : '';
      return next;
    });
  };

  // Close on route change
  useEffect(() => {
    closeMenu();
  }, [pathname, closeMenu]);

  // Scroll listener, keyboard, click outside, cleanup
  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          setScrolled(window.scrollY > 20);
          ticking = false;
        });
        ticking = true;
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeMenu();
    };

    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        closeMenu();
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
      document.body.style.overflow = '';
    };
  }, [closeMenu]);

  const navLinks = [
    { name: "Startseite", href: "/" },
    { name: "Über mich", href: "/ueber-mich" },
    { name: "Kontakt", href: "/kontakt" },
  ];

  return (
    <header
      className={`fixed w-full z-50 transition-all duration-300 ${
        isOpen
          ? "bg-white shadow-soft"
          : scrolled
          ? "bg-white/95 shadow-soft backdrop-blur-sm"
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <Link
          href="/"
          className="flex items-center gap-2 text-primary hover:text-primary-dark transition-colors z-20"
          aria-label="Zur Startseite - Claudia Tiesler Heilpraktikerin"
        >
          <div className="relative h-12 w-12 sm:h-14 sm:w-14">
            <Image
              src="/images/claudia_tiesler.svg"
              alt="Claudia Tiesler Logo"
              fill
              sizes="56px"
              className="object-contain"
              priority
            />
          </div>
          <div>
            <span className="text-base sm:text-lg font-bold leading-tight block">
              Claudia Tiesler
            </span>
            <p className="text-xs text-text-light">Heilpraktikerin</p>
          </div>
        </Link>

        {/* Desktop Menu */}
        <nav className="hidden md:flex items-center gap-6" aria-label="Hauptnavigation">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className={`font-medium hover:text-primary transition-colors py-2 relative group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                pathname === link.href ? "text-primary" : "text-text"
              }`}
              aria-current={pathname === link.href ? "page" : undefined}
            >
              {link.name}
              <span
                className={`absolute bottom-0 left-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full ${
                  pathname === link.href ? "w-full" : "w-0"
                }`}
                aria-hidden="true"
              />
            </Link>
          ))}
          <Link
            href="/kontakt"
            className="ml-4 px-5 py-2 bg-primary text-white rounded-lg hover:bg-primary-dark transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Termin vereinbaren
          </Link>
        </nav>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-2xl z-30 p-3 rounded-md transition-colors
                    hover:text-primary hover:bg-gray-100
                    focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          onClick={toggleMenu}
          aria-label={isOpen ? "Menü schließen" : "Menü öffnen"}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
        >
          {isOpen ? <FaTimes aria-hidden="true" /> : <FaBars aria-hidden="true" />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        id="mobile-menu"
        ref={menuRef}
        className={`md:hidden fixed inset-0 z-20 transition-all duration-300 ${
          isOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none -translate-y-full"
        }`}
        aria-hidden={!isOpen}
        role="dialog"
        aria-modal="true"
        aria-label="Mobiles Navigationsmenü"
      >
        <div className="absolute inset-0 bg-white shadow-lg"></div>

        <nav
          className="relative z-10 container mx-auto py-4 pt-20 flex flex-col overflow-y-auto h-screen"
          aria-label="Mobile Navigation"
        >
          {navLinks.map((link) => (
            <div key={link.name} className="mb-2">
              <Link
                href={link.href}
                className={`py-5 px-5 text-lg border-b border-gray-100 block transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                  pathname === link.href ? "text-primary font-medium" : "text-gray-800"
                }`}
                aria-current={pathname === link.href ? "page" : undefined}
              >
                {link.name}
              </Link>
            </div>
          ))}

          <div className="px-5 mt-4">
            <Link
              href="/kontakt"
              className="w-full px-5 py-4 bg-primary text-white rounded-lg text-center hover:bg-primary-dark transition-colors block font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Termin vereinbaren
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Header;
