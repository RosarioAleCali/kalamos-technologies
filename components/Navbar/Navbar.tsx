"use client";

import { useRef, useState } from 'react';
import Image from "next/image";
import Link from 'next/link';
import { motion } from "motion/react"
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBars, faTimes } from '@fortawesome/free-solid-svg-icons';
import { useClickOutside } from '@/hooks/useClickOutside';

const Navbar = () => {
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  const toggleMobileMenu = () => setMobileMenuOpen(!isMobileMenuOpen);

  useClickOutside(menuRef, () => setMobileMenuOpen(false));

  const routes = ['consulting', 'websites', 'about'];

  return (
    <motion.nav
      ref={menuRef}
      className={`fixed top-0 left-0 w-full px-8 py-4 z-50 bg-gray-900 text-white shadow-lg`}
      initial={{ opacity: 0, y: -72 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
    >
      <div className="flex items-center justify-between sm:justify-center">
        <Link href="/" className="flex items-center sm:mr-6">
          <Image
            src="/images/company-logo.svg"
            alt="Company Logo"
            width={40}
            height={21}
            style={{ height: 'auto' }}
            priority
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
        <button onClick={toggleMobileMenu} className="md:hidden focus:outline-none hover:text-primary-brand">
          <FontAwesomeIcon icon={isMobileMenuOpen ? faTimes : faBars} size="lg" />
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <motion.div
          className="mt-4 space-y-4 md:hidden"
          initial={{ opacity: 0, y: -32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          {routes.map((route) => (
            <Link
              key={route}
              href={`/${route}`}
              className="block hover:text-primary-brand transition-all capitalize text-center"
            >
              {route}
            </Link>
          ))}
        </motion.div>
      )}
    </motion.nav>
  );
};

export default Navbar;
