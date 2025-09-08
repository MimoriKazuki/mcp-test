'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import Image from 'next/image';

export default function Footer() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.6,
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5
      }
    }
  };

  const titleVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.8,
        delay: 0.3,
        ease: "easeOut"
      }
    }
  };

  return (
    <footer 
      ref={ref}
      className="relative w-full h-[700px] px-5 py-[30px] flex items-center justify-center"
      style={{
        backgroundImage: `url('/assets/6da9db10e7b7ebe34bc0f07c9a79a95b93b84cc7.png')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundColor: 'rgba(0, 0, 0, 0.6)',
        backgroundBlendMode: 'overlay'
      }}
    >
      <div className="absolute inset-0 bg-black bg-opacity-60" style={{ mixBlendMode: 'overlay' }} />
      
      <motion.div 
        className="relative max-w-[1600px] w-full h-[640px] flex flex-col justify-between"
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
      >
        <div className="flex justify-between w-full">
          {/* Lead Section */}
          <motion.div 
            variants={itemVariants}
            className="flex-1 flex flex-col gap-5"
          >
            <div className="flex flex-col gap-2.5 w-[200px]" style={{ fontSize: '14px', letterSpacing: '-0.42px', lineHeight: '0.9' }}>
              <p>Email</p>
              <a href="mailto:hello@figma.com" className="underline">
                hello@figma.com
              </a>
            </div>
            <div className="flex flex-col gap-2.5 w-[200px]" style={{ fontSize: '14px', letterSpacing: '-0.42px', lineHeight: '0.9' }}>
              <p>Sponsorship</p>
              <a href="mailto:hello@figma.com" className="underline">
                hello@figma.com
              </a>
            </div>
          </motion.div>
          
          {/* Trail Section */}
          <motion.div 
            variants={itemVariants}
            className="flex-1 flex flex-col gap-5"
          >
            <div className="relative h-[47px]">
              <p className="absolute top-[6.5px] transform -translate-y-1/2" style={{ fontSize: '14px', letterSpacing: '-0.42px', lineHeight: '0.9' }}>
                Socials
              </p>
              <div className="absolute top-[23px] flex gap-2">
                <motion.a 
                  href="https://www.instagram.com/figma/"
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.9 }}
                  className="block w-6 h-6"
                >
                  <Image src="/assets/0ff2341d8a05352dabfa97d6a575df1eea98fb09.svg" alt="Instagram" width={24} height={24} />
                </motion.a>
                <motion.a 
                  href="https://x.com/figma"
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.9 }}
                  className="block w-6 h-6"
                >
                  <Image src="/assets/b09f53cd3db7e2e2e76c56e974685552c62e4f47.svg" alt="X" width={24} height={24} />
                </motion.a>
                <motion.a 
                  href="https://www.facebook.com/figmadesign/"
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.9 }}
                  className="block w-6 h-6"
                >
                  <Image src="/assets/e520c7a3cbcb333b09ba843a772ee256c3595de8.svg" alt="Facebook" width={24} height={24} />
                </motion.a>
              </div>
            </div>
            <div className="flex flex-col gap-2.5" style={{ fontSize: '14px', letterSpacing: '-0.42px', lineHeight: '0.9' }}>
              <p>New Fundraiser</p>
              <p className="w-[367px]">
                Running for Change is a 501(c)(3) non-profit organization. Contributions are tax-deductible to the extent permitted by law.
              </p>
            </div>
          </motion.div>
        </div>
        
        <motion.div 
          variants={titleVariants}
          className="whitespace-nowrap"
          style={{
            fontFamily: 'var(--font-righteous)',
            fontSize: '131.5px',
            letterSpacing: '-3.945px',
            lineHeight: '0.9'
          }}
        >
          Running For Change
        </motion.div>
      </motion.div>
    </footer>
  );
}