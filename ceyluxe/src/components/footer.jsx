"use client"

import { Facebook, Instagram, Twitter, Youtube } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="relative mt-16 sm:mt-20 lg:mt-24">
      <div className="mx-4 sm:mx-6 lg:mx-8 mb-8">
        <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl">
          {/* Background Image */}
          <div className="relative h-[500px] sm:h-[500px] lg:h-[400px]">
            <img
              src="/images/f.jpg"
              alt="Tropical island paradise footer background"
              className="w-full h-full object-cover"
            />
            
            {/* Overlay for better text readability */}
            <div className="absolute inset-0 bg-black/20"></div>
            
            {/* Footer Content */}
            <div className="absolute inset-0 flex flex-col justify-between p-6 sm:p-8 lg:p-12">
              
              {/* Top Navigation */}
              <nav className="flex flex-wrap justify-center gap-4 sm:gap-6 lg:gap-8 mb-8">
                <a href="#" className="text-white text-sm sm:text-base font-medium hover:text-cyan-200 transition-colors">
                  Home
                </a>
                <span className="text-white/60 hidden sm:inline">•</span>
                <a href="#" className="text-white text-sm sm:text-base font-medium hover:text-cyan-200 transition-colors">
                  About us
                </a>
                <span className="text-white/60 hidden sm:inline">•</span>
                <a href="#" className="text-white text-sm sm:text-base font-medium hover:text-cyan-200 transition-colors">
                  Planning a trip
                </a>
                <span className="text-white/60 hidden sm:inline">•</span>
                <a href="#" className="text-white text-sm sm:text-base font-medium hover:text-cyan-200 transition-colors">
                  Destinations
                </a>
                <span className="text-white/60 hidden sm:inline">•</span>
                <a href="#" className="text-white text-sm sm:text-base font-medium hover:text-cyan-200 transition-colors">
                  Key Experiences
                </a>
                <span className="text-white/60 hidden sm:inline">•</span>
                <a href="#" className="text-white text-sm sm:text-base font-medium hover:text-cyan-200 transition-colors">
                  Contact us
                </a>
              </nav>

              {/* Center Content */}
              <div className="flex-1 flex flex-col items-center justify-center text-center px-4">
                <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 sm:mb-8 leading-tight drop-shadow-lg">
                  Get started on planning
                  <br />
                  the best trip ever.
                </h2>
                <p className="text-xl sm:text-2xl md:text-3xl font-semibold text-white drop-shadow-md tracking-wider">
                  SRI LANKA
                </p>
              </div>

              {/* Bottom Section */}
              <div className="flex flex-col -space-y-12">
                
                {/* Logo and Copyright Row */}
                <div className="flex flex-col sm:flex-row justify-between items-center gap-4 sm:gap-6">
                  {/* Logo */}
                  <div className="flex items-center">
                    <img 
                      src="/images/logo.png" 
                      alt="Ceyluxe Logo" 
                      className="h-20 w-auto object-contain drop-shadow-lg"
                    />
                  </div>

                  {/* Copyright and Credit */}
                  <div className="text-center sm:text-right">
                    <p className="text-white text-sm font-medium drop-shadow-md">
                      CONCEPT AND DESIGN BY <span className="font-bold">NextGen CodeX</span>
                    </p>
                    <p className="text-white/80 text-xs mt-1">
                      © {new Date().getFullYear()} Magic Island Tours. All rights reserved.
                    </p>
                  </div>
                </div>

                {/* Social Media Icons - Centered */}
                <div className="flex justify-center">
                  <div className="flex gap-4">
                    <a href="#" className="text-white hover:text-cyan-200 transition-colors">
                      <Facebook className="w-6 h-6" />
                    </a>
                    <a href="#" className="text-white hover:text-cyan-200 transition-colors">
                      <Instagram className="w-6 h-6" />
                    </a>
                    <a href="#" className="text-white hover:text-cyan-200 transition-colors">
                      <Twitter className="w-6 h-6" />
                    </a>
                    <a href="#" className="text-white hover:text-cyan-200 transition-colors">
                      <Youtube className="w-6 h-6" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}