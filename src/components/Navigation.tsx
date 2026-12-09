import { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Logo from './Logo';

export const navItems = [
  { href: '#products', label: 'Produktet' },
  { href: '#process', label: 'Procesi' },
  { href: '#projects', label: 'Projektet' },
  { href: '#about', label: 'Rreth nesh' },
  { href: '#faq', label: 'Pyetje' },
];

export const scrollToId = (href: string) =>
  document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const go = (href: string) => {
    setIsOpen(false);
    scrollToId(href);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-5">
      <motion.nav
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        aria-label="Navigimi kryesor"
        className={`mx-auto flex h-14 max-w-[1100px] items-center justify-between rounded-full border pl-5 pr-2 transition-colors duration-500 ${
          scrolled || isOpen
            ? 'border-black/5 bg-white/80 text-foreground shadow-[var(--shadow-soft)] backdrop-blur-xl'
            : 'border-white/15 bg-white/10 text-white backdrop-blur-md'
        }`}
      >
        <button onClick={() => go('#home')} aria-label="DEKORI, ballina">
          <Logo />
        </button>

        <div className="hidden items-center gap-0.5 md:flex">
          {navItems.map((item) => (
            <button
              key={item.href}
              onClick={() => go(item.href)}
              className={`rounded-full px-4 py-2 text-[0.92rem] transition-colors ${
                scrolled ? 'text-foreground/70 hover:bg-black/5 hover:text-foreground' : 'text-white/80 hover:bg-white/10 hover:text-white'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1">
          <button
            onClick={() => go('#contact')}
            className={`group hidden items-center gap-2 rounded-full py-1.5 pl-5 pr-1.5 text-[0.92rem] font-medium transition-colors sm:flex ${
              scrolled ? 'bg-foreground text-background' : 'bg-white text-foreground'
            }`}
          >
            Merr ofertë
            <span className={`flex h-8 w-8 items-center justify-center rounded-full transition-transform duration-300 group-hover:rotate-45 ${scrolled ? 'bg-white/15' : 'bg-foreground text-white'}`}>
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </button>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="flex h-10 w-10 items-center justify-center rounded-full md:hidden"
            aria-label={isOpen ? 'Mbyll menunë' : 'Hap menunë'}
            aria-expanded={isOpen}
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.25 }}
            className="mx-auto mt-2 max-w-[1100px] rounded-3xl bg-white p-3 shadow-[var(--shadow-elegant)] md:hidden"
          >
            {navItems.map((item) => (
              <button
                key={item.href}
                onClick={() => go(item.href)}
                className="block w-full rounded-2xl px-4 py-3.5 text-left text-lg font-medium hover:bg-secondary"
              >
                {item.label}
              </button>
            ))}
            <button
              onClick={() => go('#contact')}
              className="mt-2 w-full rounded-full bg-foreground py-4 font-medium text-background"
            >
              Merr ofertë falas
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navigation;
