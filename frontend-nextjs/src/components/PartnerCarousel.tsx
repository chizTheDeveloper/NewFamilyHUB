'use client';

import React, { useEffect, useRef } from 'react';
import Image from 'next/image';

const PartnerCarousel = () => {
  const carouselRef = useRef<HTMLDivElement>(null);

  const partners = [
    {
      name: 'Canada Virtuous Women',
      logo: '/assets/courasel/canada_virtuous_women.jpeg',
      alt: 'Canada Virtuous Women'
    },
    {
      name: 'Oxford York',
      logo: '/assets/courasel/oxford_york.jpg',
      alt: 'Oxford York'
    },
    {
      name: 'Service Canada',
      logo: '/assets/courasel/service-canada.jpeg',
      alt: 'Service Canada'
    },
    {
      name: 'Shades of Therapy',
      logo: '/assets/courasel/shadesoftheraphynew.png',
      alt: 'Shades of Therapy'
    },
    {
      name: 'Black Force',
      logo: '/assets/courasel/blackforce.jpg',
      alt: 'Black Force'
    },
    {
      name: 'Coach Olu',
      logo: '/assets/courasel/coach_olu.jpeg',
      alt: 'Coach Olu'
    },
    {
      name: 'Willmoon',
      logo: '/assets/courasel/willmoon_logo.jpg',
      alt: 'Willmoon'
    }
  ];

  useEffect(() => {
    const carousel = carouselRef.current;
    if (!carousel) return;

    let scrollAmount = 0;
    const scrollSpeed = 1;
    const maxScroll = carousel.scrollWidth - carousel.clientWidth;

    const scroll = () => {
      scrollAmount += scrollSpeed;
      if (scrollAmount >= maxScroll) {
        scrollAmount = 0;
      }
      carousel.scrollLeft = scrollAmount;
    };

    const interval = setInterval(scroll, 50);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-white py-8 border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-6">
        <div className="overflow-hidden">
          <div
            className="flex space-x-8 md:space-x-12 animate-scroll"
            style={{
              width: 'calc(200% + 6rem)',
              animation: 'scroll 30s linear infinite'
            }}
          >
            {/* First set of logos */}
            {partners.map((partner, index) => (
              <div
                key={`first-${index}`}
                className="flex-shrink-0 flex items-center justify-center"
                style={{ minWidth: '120px', height: '80px' }}
              >
                <Image
                  src={partner.logo}
                  alt={partner.alt}
                  width={100}
                  height={60}
                  className="max-w-full max-h-full object-contain filter grayscale hover:grayscale-0 transition-all duration-300"
                />
              </div>
            ))}
            {/* Duplicate set for seamless loop */}
            {partners.map((partner, index) => (
              <div
                key={`second-${index}`}
                className="flex-shrink-0 flex items-center justify-center"
                style={{ minWidth: '120px', height: '80px' }}
              >
                <Image
                  src={partner.logo}
                  alt={partner.alt}
                  width={100}
                  height={60}
                  className="max-w-full max-h-full object-contain filter grayscale hover:grayscale-0 transition-all duration-300"
                />
              </div>
            ))}
          </div>
        </div>
        
        {/* Copyright */}
        <div className="text-center mt-6 pt-6 border-t border-gray-200">
          <p className="text-gray-500 text-sm">
            © 2025 Family Hub Foundation. All rights reserved.
          </p>
        </div>
      </div>

      <style jsx>{`
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }

        .animate-scroll {
          animation: scroll 30s linear infinite;
        }
        
        .animate-scroll:hover {
          animation-play-state: paused;
        }
      `}</style>
    </div>
  );
};

export default PartnerCarousel;
