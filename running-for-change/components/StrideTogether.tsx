'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import Image from 'next/image';

export default function StrideTogether() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section 
      ref={ref}
      className="relative w-full h-[700px] flex items-center justify-center py-[30px]"
      style={{
        backgroundImage: `url('/assets/c914322f6591b1ed705dd6c4371211ab4bc30da7.png')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundColor: 'rgba(0, 0, 0, 0.2)',
        backgroundBlendMode: 'overlay'
      }}
    >
      <div className="absolute inset-0 bg-black bg-opacity-20" style={{ mixBlendMode: 'overlay' }} />
      
      <div className="relative max-w-[1600px] w-full flex flex-col items-center justify-center flex-1">
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.8 }}
          className="px-4 py-8 w-full flex flex-col items-center gap-[15px]"
          style={{
            backgroundColor: 'rgba(29, 29, 29, 0.9)'
          }}
        >
          <motion.h3 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-center"
            style={{
              fontFamily: 'var(--font-righteous)',
              fontSize: '120px',
              letterSpacing: '-3.6px',
              lineHeight: '0.9'
            }}
          >
            Stride Together, Shape Tomorrow.
          </motion.h3>
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-center w-[318px]"
            style={{
              fontFamily: 'var(--font-roboto-flex)',
              fontWeight: 500,
              fontSize: '12px',
              letterSpacing: '-0.36px',
              lineHeight: '1.4'
            }}
          >
            Ditch the gridlock and embrace the open road. Run, donate, or bring the vibe as we create pathways for a healthier, more connected community, one step at a time.
          </motion.p>
          
          <motion.a 
            href="https://www.figma.com/sites"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="px-[19px] py-3 rounded-[24.5px] h-9 flex items-center gap-2.5"
            style={{
              backgroundColor: '#404040'
            }}
          >
            <span 
              className="underline"
              style={{
                color: '#95FF8D',
                fontFamily: 'var(--font-roboto-mono)',
                fontWeight: 500,
                fontSize: '16px',
                textTransform: 'uppercase',
                letterSpacing: '-0.48px',
                lineHeight: '1.4'
              }}
            >
              NEWSLETTER
            </span>
            <Image src="/assets/612d38721978884dd35be9ce01e6c75ee9d3a184.svg" alt="" width={11.28} height={11.28} />
          </motion.a>
        </motion.div>
        
        <div className="h-9 w-full" />
      </div>
    </section>
  );
}