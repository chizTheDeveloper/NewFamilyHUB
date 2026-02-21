'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Image from 'next/image';

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isEventsDropdownOpen, setIsEventsDropdownOpen] = useState(false);
  const [isResourcesDropdownOpen, setIsResourcesDropdownOpen] = useState(false);
  // Mobile menu dropdown states
  const [isMobileEventsOpen, setIsMobileEventsOpen] = useState(false);
  const [isMobileResourcesOpen, setIsMobileResourcesOpen] = useState(false);
  const pathname = usePathname();

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
    // Reset dropdown states when closing mobile menu
    if (isMobileMenuOpen) {
      setIsMobileEventsOpen(false);
      setIsMobileResourcesOpen(false);
    }
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
    setIsMobileEventsOpen(false);
    setIsMobileResourcesOpen(false);
  };

  const toggleMobileEvents = () => {
    setIsMobileEventsOpen(!isMobileEventsOpen);
  };

  const toggleMobileResources = () => {
    setIsMobileResourcesOpen(!isMobileResourcesOpen);
  };

  const isActive = (path: string) => {
    return pathname === path;
  };

  // Hide header on admin pages
  if (pathname?.startsWith('/admin')) {
    return null;
  }

  return (
    <header className="sticky top-0 z-50 bg-familyhub-orange shadow-md">
      <div className="flex justify-between items-center px-6 py-4 w-full relative">
        {/* Logo */}
        <Link href="/" className="flex items-center">
          <Image
            src="/assets/images/logo.png"
            alt="The FamilyHUB Foundation Logo"
            width={200}
            height={60}
            className="h-14 w-auto brightness-0 invert"
          />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center space-x-6 whitespace-nowrap absolute left-1/2 transform -translate-x-1/2">
          <Link
            href="/"
            className={`text-white px-4 py-2 rounded transition-colors font-medium ${isActive('/') ? 'bg-black bg-opacity-20' : 'hover:bg-black hover:bg-opacity-20'
              }`}
          >
            Home
          </Link>

          <Link
            href="/about_us"
            className={`text-white px-4 py-2 rounded transition-colors font-medium ${isActive('/about_us') ? 'bg-black bg-opacity-20' : 'hover:bg-black hover:bg-opacity-20'
              }`}
          >
            About Us
          </Link>

          <Link
            href="/careers"
            className={`text-white px-4 py-2 rounded transition-colors font-medium ${isActive('/careers') ? 'bg-black bg-opacity-20' : 'hover:bg-black hover:bg-opacity-20'
              }`}
          >
            Careers
          </Link>

          {/* Events Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setIsEventsDropdownOpen(true)}
            onMouseLeave={() => setIsEventsDropdownOpen(false)}
          >
            <button className="text-white px-4 py-2 rounded transition-colors font-medium hover:bg-black hover:bg-opacity-20 flex items-center">
              Events
              <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            {isEventsDropdownOpen && (
              <div className="absolute top-full left-0 w-48 bg-familyhub-orange rounded-md shadow-lg py-1 z-50">
                <Link href="/upcoming" className="block px-4 py-2 text-sm text-white hover:bg-black hover:bg-opacity-20">
                  Upcoming Events
                </Link>
                <Link href="/event-gallery" className="block px-4 py-2 text-sm text-white hover:bg-black hover:bg-opacity-20">
                  Event Gallery
                </Link>
                <Link href="/calendar" className="block px-4 py-2 text-sm text-white hover:bg-black hover:bg-opacity-20">
                  Calender
                </Link>
                <Link href="/newsletters" className="block px-4 py-2 text-sm text-white hover:bg-black hover:bg-opacity-20">
                  Newsletter
                </Link>
              </div>
            )}
          </div>

          {/* Resources Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setIsResourcesDropdownOpen(true)}
            onMouseLeave={() => setIsResourcesDropdownOpen(false)}
          >
            <button className="text-white px-4 py-2 rounded transition-colors font-medium hover:bg-black hover:bg-opacity-20 flex items-center">
              Resources
              <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            {isResourcesDropdownOpen && (
              <div className="absolute top-full left-0 w-48 bg-familyhub-orange rounded-md shadow-lg py-1 z-50">
                <Link href="/what-to-know" className="block px-4 py-2 text-sm text-white hover:bg-black hover:bg-opacity-20">
                  What to Know
                </Link>
                <Link href="/scholarships" className="block px-4 py-2 text-sm text-white hover:bg-black hover:bg-opacity-20">
                  Scholarships
                </Link>
                <Link href="/tutoring" className="block px-4 py-2 text-sm text-white hover:bg-black hover:bg-opacity-20">
                  Tutoring
                </Link>
                <Link href="/blog" className="block px-4 py-2 text-sm text-white hover:bg-black hover:bg-opacity-20">
                  Blog
                </Link>


              </div>
            )}
          </div>

          <Link
            href="/get-involved"
            className={`text-white px-4 py-2 rounded transition-colors font-medium ${isActive('/get-involved') ? 'bg-black bg-opacity-20' : 'hover:bg-black hover:bg-opacity-20'
              }`}
          >
            Our Programs
          </Link>

          <Link
            href="/contact_us"
            className={`text-white px-4 py-2 rounded transition-colors font-medium ${isActive('/contact_us') ? 'bg-black bg-opacity-20' : 'hover:bg-black hover:bg-opacity-20'
              }`}
          >
            Contact Us
          </Link>

          <Link
            href="/donate"
            className={`text-white px-4 py-2 rounded transition-colors font-medium ${isActive('/donate') ? 'bg-black bg-opacity-20' : 'hover:bg-black hover:bg-opacity-20'
              }`}
          >
            Donate
          </Link>
        </nav>

        {/* Mobile Menu Button */}
        <button
          className="lg:hidden text-white p-2"
          onClick={toggleMobileMenu}
          aria-label="Toggle mobile menu"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {isMobileMenuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-familyhub-orange border-t border-black border-opacity-20">
          <div className="space-y-0">
            {/* Home */}
            <Link
              href="/"
              className="block text-white py-4 px-6 hover:bg-black hover:bg-opacity-20 border-b border-black border-opacity-10"
              onClick={closeMobileMenu}
            >
              Home
            </Link>

            {/* About Us */}
            <Link
              href="/about_us"
              className="block text-white py-4 px-6 hover:bg-black hover:bg-opacity-20 border-b border-black border-opacity-10"
              onClick={closeMobileMenu}
            >
              About Us
            </Link>

            {/* Careers */}
            <Link
              href="/careers"
              className="block text-white py-4 px-6 hover:bg-black hover:bg-opacity-20 border-b border-black border-opacity-10"
              onClick={closeMobileMenu}
            >
              Careers
            </Link>

            {/* Events Section */}
            <div className="border-b border-black border-opacity-10">
              <button
                onClick={toggleMobileEvents}
                className="w-full flex items-center justify-between text-white py-4 px-6 hover:bg-black hover:bg-opacity-20"
              >
                <span>Events</span>
                <svg
                  className={`w-4 h-4 transition-transform ${isMobileEventsOpen ? 'rotate-180' : ''}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {isMobileEventsOpen && (
                <div className="bg-gray-800">
                  <Link
                    href="/upcoming"
                    className="block text-white py-3 px-8 hover:bg-gray-700"
                    onClick={closeMobileMenu}
                  >
                    Events
                  </Link>
                  <Link
                    href="/event-gallery"
                    className="block text-white py-3 px-8 hover:bg-gray-700"
                    onClick={closeMobileMenu}
                  >
                    Gallery
                  </Link>
                  <Link
                    href="/calendar"
                    className="block text-white py-3 px-8 hover:bg-gray-700"
                    onClick={closeMobileMenu}
                  >
                    Calendar
                  </Link>
                </div>
              )}
            </div>

            {/* Resources Section */}
            <div className="border-b border-black border-opacity-10">
              <button
                onClick={toggleMobileResources}
                className="w-full flex items-center justify-between text-white py-4 px-6 hover:bg-black hover:bg-opacity-20"
              >
                <span>Resources</span>
                <svg
                  className={`w-4 h-4 transition-transform ${isMobileResourcesOpen ? 'rotate-180' : ''}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {isMobileResourcesOpen && (
                <div className="bg-gray-800">
                  <Link
                    href="/newsletters"
                    className="block text-white py-3 px-8 hover:bg-gray-700"
                    onClick={closeMobileMenu}
                  >
                    Newsletters
                  </Link>
                  <Link
                    href="/tutoring"
                    className="block text-white py-3 px-8 hover:bg-gray-700"
                    onClick={closeMobileMenu}
                  >
                    Tutoring
                  </Link>
                  <Link
                    href="/what-to-know"
                    className="block text-white py-3 px-8 hover:bg-gray-700"
                    onClick={closeMobileMenu}
                  >
                    What To Know
                  </Link>
                  <Link
                    href="/scholarships"
                    className="block text-white py-3 px-8 hover:bg-gray-700"
                    onClick={closeMobileMenu}
                  >
                    Scholarships
                  </Link>

                </div>
              )}
            </div>

            {/* Our Programs */}
            <Link
              href="/get-involved"
              className="block text-white py-4 px-6 hover:bg-black hover:bg-opacity-20 border-b border-black border-opacity-10"
              onClick={closeMobileMenu}
            >
              Our Programs
            </Link>

            {/* Contact Us */}
            <Link
              href="/contact_us"
              className="block text-white py-4 px-6 hover:bg-black hover:bg-opacity-20 border-b border-black border-opacity-10"
              onClick={closeMobileMenu}
            >
              Contact Us
            </Link>

            {/* Donate */}
            <Link
              href="/donate"
              className="block text-white py-4 px-6 hover:bg-black hover:bg-opacity-20"
              onClick={closeMobileMenu}
            >
              Donate
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
