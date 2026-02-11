'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';

export default function NextPage() {
  const [stars, setStars] = useState<Array<{ id: number; x: number; y: number; size: number; delay: number }>>([]);
  const [shootingStars, setShootingStars] = useState<Array<{ id: number; startX: number; startY: number }>>([]);
  const [noButtonPosition, setNoButtonPosition] = useState({ top: 65, left: 35 });
  const [yesButtonScale, setYesButtonScale] = useState(1);
  const [accepted, setAccepted] = useState(false);
  const [angryEmojis, setAngryEmojis] = useState<Array<{ id: number; x: number }>>([]);

  // Generate random stars on mount
  useEffect(() => {
    const generatedStars = Array.from({ length: 150 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 2 + 1,
      delay: Math.random() * 3,
    }));
    setStars(generatedStars);

    // Create shooting stars at random intervals
    const shootingStarInterval = setInterval(() => {
      const newShootingStar = {
        id: Date.now(),
        startX: Math.random() * 100,
        startY: Math.random() * 30,
      };
      
      setShootingStars((prev) => [...prev, newShootingStar]);

      setTimeout(() => {
        setShootingStars((prev) => prev.filter((star) => star.id !== newShootingStar.id));
      }, 2000);
    }, 3000);

    return () => clearInterval(shootingStarInterval);
  }, []);

  const handleNoHover = () => {
    const newTop = Math.random() * 60 + 10;
    const newLeft = Math.random() * 60 + 10;
    setNoButtonPosition({ top: newTop, left: newLeft });
    
    // Increase Yes button size
    setYesButtonScale((prev) => Math.min(prev + 0.15, 2.5));
    
    // Create angry emoji
    const newAngryEmoji = {
      id: Date.now(),
      x: Math.random() * 80 + 10,
    };
    setAngryEmojis((prev) => [...prev, newAngryEmoji]);
    
    // Remove emoji after animation
    setTimeout(() => {
      setAngryEmojis((prev) => prev.filter((emoji) => emoji.id !== newAngryEmoji.id));
    }, 2000);
  };

  const handleYesClick = () => {
    setAccepted(true);
  };

  return (
    <div className="relative w-full h-screen overflow-hidden bg-gradient-to-b from-black via-purple-950/20 to-black">
      {/* Back Button */}
      <Link href="/letter">
        <motion.button
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          className="absolute top-4 left-4 z-50 w-10 h-10 flex items-center justify-center rounded-full bg-white/10 backdrop-blur-sm border border-white/30 text-white hover:bg-white/20 transition-all"
        >
          ←
        </motion.button>
      </Link>

      {/* Twinkling Stars */}
      {stars.map((star) => (
        <motion.div
          key={star.id}
          className="absolute rounded-full bg-white"
          style={{
            left: `${star.x}%`,
            top: `${star.y}%`,
            width: `${star.size}px`,
            height: `${star.size}px`,
          }}
          animate={{
            opacity: [0.2, 1, 0.2],
            scale: [0.8, 1.2, 0.8],
          }}
          transition={{
            duration: 2 + Math.random() * 2,
            repeat: Infinity,
            delay: star.delay,
            ease: 'easeInOut',
          }}
        />
      ))}

      {/* Shooting Stars */}
      {shootingStars.map((star) => (
        <motion.div
          key={star.id}
          className="absolute w-1 h-1 bg-white rounded-full shadow-[0_0_10px_2px_rgba(255,255,255,0.8)]"
          style={{
            left: `${star.startX}%`,
            top: `${star.startY}%`,
          }}
          initial={{ opacity: 0, x: 0, y: 0 }}
          animate={{
            opacity: [0, 1, 1, 0],
            x: [0, -100, -200],
            y: [0, 100, 200],
          }}
          transition={{
            duration: 1.5,
            ease: 'easeOut',
          }}
        >
          <div className="absolute w-20 h-0.5 bg-gradient-to-r from-white to-transparent -rotate-45 origin-left" />
        </motion.div>
      ))}

      {/* Angry Emojis */}
      {angryEmojis.map((emoji) => (
        <motion.div
          key={emoji.id}
          className="absolute text-4xl pointer-events-none z-40"
          style={{
            left: `${emoji.x}%`,
            bottom: '0%',
          }}
          initial={{ opacity: 0, y: 0 }}
          animate={{
            opacity: [0, 1, 1, 0],
            y: -500,
          }}
          transition={{
            duration: 2,
            ease: 'easeOut',
          }}
        >
          😠
        </motion.div>
      ))}

      {/* Content */}
      <div className="relative z-10 flex items-center justify-center h-full px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="w-full max-w-md"
        >
          {/* Parchment Card */}
          <div 
            className="relative bg-[#f4e8d0] rounded-sm shadow-2xl p-8 sm:p-10 border-2 border-[#d4b896]"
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

            <div className="relative z-10">
              {!accepted ? (
                <>
                  {/* Question */}
                  <motion.h2
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="text-3xl sm:text-4xl text-center mb-8"
                    style={{
                      fontFamily: '"Shadows Into Light", cursive',
                      color: '#4a3a2a',
                    }}
                  >
                    Will you be my Valentine🥹???
                  </motion.h2>

                  {/* Buttons Container */}
                  <div className="flex gap-4 justify-center items-center mt-6">
                    {/* Yes Button - Growing */}
                    <motion.button
                      initial={{ opacity: 0 }}
                      animate={{ 
                        opacity: 1,
                        scale: yesButtonScale,
                      }}
                      transition={{ delay: 0.5, scale: { duration: 0.3 } }}
                      onClick={handleYesClick}
                      className="px-8 py-3 text-xl font-semibold bg-[#d4b896] text-[#4a3a2a] border-2 border-[#8b5a3c] rounded-full shadow-lg hover:shadow-xl transition-shadow"
                      style={{
                        fontFamily: '"Shadows Into Light", cursive',
                      }}
                    >
                      Yes!
                    </motion.button>

                    {/* No Button - Moving */}
                    <motion.button
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.5 }}
                      onMouseEnter={handleNoHover}
                      onTouchStart={handleNoHover}
                      className="px-6 py-2 text-lg font-semibold bg-[#e8dcc8] text-[#5a4a3a] border-2 border-[#d4b896] rounded-full shadow-lg transition-all duration-300"
                      style={{
                        fontFamily: '"Shadows Into Light", cursive',
                      }}
                    >
                      No
                    </motion.button>
                  </div>
                </>
              ) : (
                <>
                  {/* Success Message */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6 }}
                    className="text-center"
                  >
                    <h2 
                      className="text-4xl sm:text-5xl mb-4"
                      style={{
                        fontFamily: '"Shadows Into Light", cursive',
                        color: '#4a3a2a',
                      }}
                    >
                      Yay! 🎉
                    </h2>
                    <p 
                      className="text-2xl sm:text-3xl"
                      style={{
                        fontFamily: '"Shadows Into Light", cursive',
                        color: '#5a4a3a',
                      }}
                    >
                      I know you would say yes!hehehehe <br></br>
                      See you on the 14th! ❤️
                    </p>
                  </motion.div>
                </>
              )}
            </div>

            {/* Decorative corners */}
            <div className="absolute top-2 left-2 w-6 h-6 border-l-2 border-t-2 border-[#8b5a3c] opacity-30" />
            <div className="absolute top-2 right-2 w-6 h-6 border-r-2 border-t-2 border-[#8b5a3c] opacity-30" />
            <div className="absolute bottom-2 left-2 w-6 h-6 border-l-2 border-b-2 border-[#8b5a3c] opacity-30" />
            <div className="absolute bottom-2 right-2 w-6 h-6 border-r-2 border-b-2 border-[#8b5a3c] opacity-30" />
          </div>
        </motion.div>
      </div>
    </div>
  );
}
