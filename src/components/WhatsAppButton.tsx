import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';

const WhatsAppButton = () => (
  <motion.a
    href="https://wa.me/38349257164"
    target="_blank"
    rel="noopener noreferrer"
    initial={{ scale: 0.8, opacity: 0 }}
    animate={{ scale: 1, opacity: 1 }}
    transition={{ delay: 1.2, duration: 0.4 }}
    aria-label="Bisedoni në WhatsApp"
    className="fixed bottom-5 right-5 z-50 flex h-14 items-center gap-2 rounded-full bg-[#25D366] pl-4 pr-5 text-[0.92rem] font-medium text-white shadow-[var(--shadow-elegant)] transition-transform hover:-translate-y-0.5"
  >
    <MessageCircle className="h-5 w-5" />
    <span className="hidden sm:inline">WhatsApp</span>
  </motion.a>
);

export default WhatsAppButton;
