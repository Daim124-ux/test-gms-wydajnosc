"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Link } from '@/i18n/navigation';
import { useTranslations } from 'next-intl';

export default function HomeCTA() {
  const t = useTranslations('pages.home.cta');

  return (
    <section className="relative py-32 bg-[#050505] text-white overflow-hidden flex items-center justify-center border-t border-white/5">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#ffcc33]/10 pointer-events-none"></div>
      
      <div className="relative z-10 w-full max-w-4xl mx-auto px-4 text-center">
        <motion.h2 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="text-5xl md:text-7xl font-semibold tracking-tighter mb-8"
        >
          {t('title')} <span className="text-[#ffcc33]">{t('titleHighlight')}</span>
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-xl md:text-2xl text-gray-400 font-light mb-12 max-w-2xl mx-auto"
        >
          {t('description')}
        </motion.p>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-6"
        >
          <Link 
            href="/konfigurator"
            prefetch={false}
            className="w-full sm:w-auto px-10 py-4 bg-[#ffcc33] hover:bg-[#e6b800] text-white font-bold rounded-full transition-colors text-lg text-center"
          >
            {t('configBtn')}
          </Link>
          <Link 
            href="/kontakt"
            prefetch={false}
            className="w-full sm:w-auto px-10 py-4 bg-white/10 hover:bg-white/20 text-white font-bold rounded-full border border-white/20 transition-colors text-lg text-center"
          >
            {t('contactBtn')}
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
