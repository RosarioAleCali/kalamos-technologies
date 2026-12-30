"use client";

import { useRef, useState, type CSSProperties } from 'react';
import Image from "next/image";
import Link from 'next/link';
import { useClickOutside } from '@/hooks/useClickOutside';

const routes = ['consulting', 'websites', 'about'];

const MenuIcon = ({ open }: { open: boolean }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    width="24"
    height="24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    aria-hidden="true"
  >
    {open ? (
      <path d="M5 5l14 14M19 5L5 19" />
    ) : (
      <path d="M3 6h18M3 12h18M3 18h18" />
    )}
  </svg>
);

const Navbar = () => {
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);
  const menuRef = useRef<HTMLElement>(null);

  const toggleMobileMenu = () => setMobileMenuOpen(!isMobileMenuOpen);
  const closeMobileMenu = () => setMobileMenuOpen(false);

  useClickOutside(menuRef, closeMobileMenu);

  return (
    <nav
      ref={menuRef}
      className="reveal fixed top-0 left-0 w-full px-8 py-4 z-50 bg-gray-900 text-white shadow-lg"
      style={
        { '--reveal-y': '-72px', '--reveal-duration': '1s' } as CSSProperties
      }
    >
      <div className="flex items-center justify-between sm:justify-center">
        <Link href="/" className="flex items-center sm:mr-6" onClick={closeMobileMenu}>
          <Image
            src="/images/company-logo.svg"
            alt="Kalamos Technologies home"
            width={40}
            height={21}
            style={{ height: 'auto' }}
            priority
            unoptimized
          />
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-6 items-center">
          {routes.map((route) => (
            <Link
              key={route}
              href={`/${route}`}
              className="hover:text-primary-brand transition-all capitalize"
            >
              {route}
            </Link>
          ))}
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={toggleMobileMenu}
          aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isMobileMenuOpen}
          aria-controls="mobile-menu"
          className="md:hidden focus:outline-none hover:text-primary-brand"
        >
          <MenuIcon open={isMobileMenuOpen} />
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div
          id="mobile-menu"
          className="reveal mt-4 space-y-4 md:hidden"
          style={
            { '--reveal-y': '-32px', '--reveal-duration': '1s' } as CSSProperties
          }
        >
          {routes.map((route) => (
            <Link
              key={route}
              href={`/${route}`}
              onClick={closeMobileMenu}
              className="block hover:text-primary-brand transition-all capitalize text-center"
            >
              {route}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
