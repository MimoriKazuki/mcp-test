'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import Image from 'next/image';

export default function FiftyFifty() {
  const leftRef = useRef(null);
  const rightRef = useRef(null);
  const leftInView = useInView(leftRef, { once: true, amount: 0.3 });
  const rightInView = useInView(rightRef, { once: true, amount: 0.3 });

  return (
    <section className="flex w-full h-[800px]">
      {/* Left Section */}
      <div 
        ref={leftRef}
        className="flex-1 flex items-center justify-center px-[75px] py-6"
        style={{
          backgroundImage: `url('/assets/965068408d13b0ee5b5b9a0863a7d028453be398.png')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={leftInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center gap-[30px] text-center"
        >
          <div>
            <motion.h3 
              initial={{ opacity: 0, y: 20 }}
              animate={leftInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              style={{
                fontFamily: 'var(--font-righteous)',
                fontSize: '120px',
                letterSpacing: '-3.6px',
                lineHeight: '0.9'
              }}
            >
              30K Raised
            </motion.h3>
            <motion.p 
              initial={{ opacity: 0 }}
              animate={leftInView ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              style={{
                fontFamily: 'var(--font-roboto-flex)',
                fontWeight: 500,
                fontSize: '12px',
                letterSpacing: '-0.36px',
                lineHeight: '1.4'
              }}
            >
              By North Shore residents
            </motion.p>
          </div>
          
          <motion.button 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={leftInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="px-[19px] py-3 rounded-[24.5px] h-9 flex items-center"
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
              ABOUT US
            </span>
          </motion.button>
        </motion.div>
      </div>
      
      {/* Right Section */}
      <div 
        ref={rightRef}
        className="flex-1 flex items-center justify-center"
        style={{
          backgroundColor: '#202020'
        }}
      >
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          animate={rightInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center gap-[30px]"
        >
          <div className="flex flex-col items-center gap-[30px] text-center">
            <motion.h3 
              initial={{ opacity: 0, y: 20 }}
              animate={rightInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="w-[456px]"
              style={{
                fontFamily: 'var(--font-righteous)',
                fontSize: '120px',
                letterSpacing: '-3.6px',
                lineHeight: '0.9'
              }}
            >
              Don&apos;t Miss a Step
            </motion.h3>
            <motion.p 
              initial={{ opacity: 0 }}
              animate={rightInView ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="w-[290px]"
              style={{
                fontFamily: 'var(--font-roboto-flex)',
                fontWeight: 500,
                fontSize: '12px',
                letterSpacing: '-0.36px',
                lineHeight: '1.4',
                color: '#999999'
              }}
            >
              Get the latest updates and details about the event.
            </motion.p>
          </div>
          
          <motion.a 
            href="https://www.figma.com/sites"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={rightInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            transition={{ duration: 0.6, delay: 0.4 }}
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
      </div>
    </section>
  );
}