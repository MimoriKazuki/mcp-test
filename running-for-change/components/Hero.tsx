'use client';

import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <section 
      className="relative w-full h-[700px] flex flex-col items-center px-5 py-[30px]"
      style={{
        backgroundImage: `url('/assets/2500fa512f553793f43f7c10fdff0632a7d9ddcc.png')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundColor: 'rgba(0, 0, 0, 0.2)',
        backgroundBlendMode: 'overlay'
      }}
    >
      <div className="absolute inset-0 bg-black bg-opacity-20" style={{ mixBlendMode: 'overlay' }} />
      
      <div className="relative max-w-[1600px] w-full h-full flex flex-col gap-[540px]">
        {/* Navigation */}
        <nav className="flex justify-between items-start w-full">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="flex-1"
            style={{
              fontFamily: 'var(--font-righteous)',
              fontSize: '26px',
              letterSpacing: '-0.78px',
              lineHeight: '0.9'
            }}
          >
            Home
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex items-center gap-2.5"
          >
            <div 
              className="w-[93px]"
              style={{
                fontFamily: 'var(--font-righteous)',
                fontSize: '26px',
                letterSpacing: '-0.78px',
                lineHeight: '0.9'
              }}
            >
              Running for Change
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex-1 flex flex-col items-end gap-1 text-right"
          >
            <div 
              style={{
                fontFamily: 'var(--font-righteous)',
                fontSize: '26px',
                letterSpacing: '-0.78px',
                lineHeight: '0.9'
              }}
            >
              About Us
            </div>
            <div 
              className="underline"
              style={{
                fontFamily: 'var(--font-righteous)',
                fontSize: '26px',
                letterSpacing: '-0.78px',
                lineHeight: '0.9'
              }}
            >
              Events
            </div>
          </motion.div>
        </nav>
        
        {/* Base Section */}
        <div className="flex justify-between items-center w-full">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="p-4 rounded-lg flex gap-10"
            style={{
              backgroundColor: 'rgba(29, 29, 29, 0.9)'
            }}
          >
            <div className="flex flex-col gap-2.5" style={{ fontSize: '14px', letterSpacing: '-0.42px', lineHeight: '0.9' }}>
              <h2 style={{ fontWeight: 'normal' }}>Location:</h2>
              <p>Green Bay Trail, Glencoe, IL</p>
            </div>
            <div className="flex flex-col gap-2.5" style={{ fontSize: '14px', letterSpacing: '-0.42px', lineHeight: '0.9' }}>
              <h2 style={{ fontWeight: 'normal' }}>Date</h2>
              <p>May 12, 2025</p>
            </div>
            <div className="flex flex-col gap-2.5 w-[177px]" style={{ fontSize: '14px', letterSpacing: '-0.42px', lineHeight: '0.9' }}>
              <h2 style={{ fontWeight: 'normal' }}>Time</h2>
              <p>6AM - NOON</p>
            </div>
          </motion.div>
          
          <motion.button 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="px-[19px] py-3 rounded-[24.5px] h-9 flex items-center justify-center"
            style={{
              backgroundColor: '#95FF8D'
            }}
          >
            <span 
              className="text-black"
              style={{
                fontFamily: 'var(--font-roboto-mono)',
                fontWeight: 500,
                fontSize: '16px',
                textTransform: 'uppercase',
                letterSpacing: '-0.48px',
                lineHeight: '1.4',
                opacity: 0.6
              }}
            >
              REGISTER
            </span>
          </motion.button>
        </div>
      </div>
    </section>
  );
}