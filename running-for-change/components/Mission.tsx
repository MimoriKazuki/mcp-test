'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import Image from 'next/image';

export default function Mission() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const textVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    }
  };

  const buttonVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.6,
        delay: 0.3,
        ease: "easeOut"
      }
    }
  };

  return (
    <section 
      ref={ref}
      className="w-full h-[700px] p-5 flex flex-col items-center justify-between"
      style={{
        backgroundColor: '#95FF8D'
      }}
    >
      <motion.div 
        className="max-w-[1600px] w-full flex flex-col gap-[477px]"
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
      >
        <motion.p 
          variants={textVariants}
          className="w-[1160px]"
          style={{
            fontFamily: 'var(--font-roboto-flex)',
            fontWeight: 600,
            fontSize: '48px',
            letterSpacing: '-1.44px',
            lineHeight: '1',
            color: '#202020'
          }}
        >
          Our mission is to improve suburban quality of life by reducing car dependency and promoting active transportation.
        </motion.p>
        
        <motion.a 
          href="#"
          variants={buttonVariants}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="px-[19px] py-3 rounded-[24.5px] h-9 flex items-center gap-2.5 w-fit"
          style={{
            backgroundColor: '#404040'
          }}
        >
          <span 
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
            REGISTER
          </span>
          <Image src="/assets/612d38721978884dd35be9ce01e6c75ee9d3a184.svg" alt="" width={11.28} height={11.28} />
        </motion.a>
      </motion.div>
    </section>
  );
}