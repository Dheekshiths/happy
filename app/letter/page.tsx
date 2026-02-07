'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';

export default function LetterPage() {
  return (
    <div className="relative w-full min-h-screen overflow-auto bg-gradient-to-b from-amber-100 via-yellow-50 to-amber-100 pt-6 pb-8 px-4">
      {/* Back Button */}
      <Link href="/question">
        <motion.button
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          className="fixed top-4 left-4 z-50 w-10 h-10 flex items-center justify-center rounded-full bg-[#e8dcc8] border-2 border-[#d4b896] text-[#5a4a3a] hover:shadow-lg transition-all"
        >
          ←
        </motion.button>
      </Link>

      {/* Letter Container */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-2xl mx-auto"
      >
        {/* Parchment Paper Effect */}
        <div 
          className="relative bg-[#f4e8d0] rounded-sm shadow-2xl p-8 sm:p-12 border-2 border-[#d4b896]"
          style={{
            backgroundImage: `
              linear-gradient(to bottom, rgba(255,255,255,0.1), rgba(139,69,19,0.05)),
              repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(139,69,19,0.03) 2px, rgba(139,69,19,0.03) 4px)
            `,
            boxShadow: '0 10px 40px rgba(0,0,0,0.3), inset 0 0 20px rgba(139,69,19,0.1)',
          }}
        >
          {/* Aged edges effect */}
          <div className="absolute inset-0 pointer-events-none rounded-sm" 
            style={{
              boxShadow: 'inset 0 0 60px rgba(139,69,19,0.2)',
            }}
          />

          {/* Letter Content */}
          <div className="relative z-10">
            {/* Date */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-right text-sm sm:text-base mb-8 italic"
              style={{
                fontFamily: '"Shadows Into Light", cursive',
                color: '#5a4a3a',
              }}
            >
              February 7th, 2026
            </motion.p>

            {/* Salutation */}
            <motion.h2
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.7 }}
              className="text-2xl sm:text-3xl mb-6"
              style={{
                fontFamily: '"Shadows Into Light", cursive',
                color: '#4a3a2a',
              }}
            >
              My Dearest,
            </motion.h2>

            {/* Letter Body - Placeholder */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9 }}
              className="space-y-6 text-base sm:text-lg leading-relaxed"
              style={{
                fontFamily: '"Shadows Into Light", cursive',
                color: '#5a4a3a',
              }}
            >
              <p>
                [Your letter content will go here...]
              </p>
              
              <p>
                [Add your heartfelt message...]
              </p>
              
              <p>
                [Express your feelings...]
              </p>
              
              <p>
                [Continue your thoughts...]
              </p>
            </motion.div>

            {/* Signature */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2 }}
              className="mt-12 text-right"
            >
              <p 
                className="text-xl sm:text-2xl"
                style={{
                  fontFamily: '"Shadows Into Light", cursive',
                  color: '#4a3a2a',
                }}
              >
                With love,
              </p>
              <p 
                className="text-2xl sm:text-3xl mt-2"
                style={{
                  fontFamily: '"Shadows Into Light", cursive',
                  color: '#4a3a2a',
                }}
              >
                [Your Name]
              </p>
            </motion.div>

            {/* Image below letter */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.4 }}
              className="mt-10 relative w-full"
            >
              <div className="relative w-full aspect-[3/4] rounded-lg overflow-hidden shadow-lg">
                <Image
                  src="/my-photo.jpg"
                  alt="Special memory"
                  fill
                  className="object-contain"
                  style={{
                    objectFit: 'contain',
                  }}
                />
              </div>
            </motion.div>
          </div>

          {/* Decorative corners */}
          <div className="absolute top-2 left-2 w-8 h-8 border-l-2 border-t-2 border-[#8b5a3c] opacity-30" />
          <div className="absolute top-2 right-2 w-8 h-8 border-r-2 border-t-2 border-[#8b5a3c] opacity-30" />
          <div className="absolute bottom-2 left-2 w-8 h-8 border-l-2 border-b-2 border-[#8b5a3c] opacity-30" />
          <div className="absolute bottom-2 right-2 w-8 h-8 border-r-2 border-b-2 border-[#8b5a3c] opacity-30" />
        </div>

        {/* Next Button */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="text-center mt-8"
        >
          <Link href="/next-page">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-3 text-lg font-medium bg-[#e8dcc8] text-[#5a4a3a] border-2 border-[#d4b896] rounded-full shadow-lg hover:shadow-xl transition-all"
              style={{
                fontFamily: '"Shadows Into Light", cursive',
              }}
            >
              Next →
            </motion.button>
          </Link>
        </motion.div>
      </motion.div>
    </div>
  );
}
