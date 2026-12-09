import { Facebook, ArrowUp } from 'lucide-react';
import Logo from './Logo';
import { navItems, scrollToId } from './Navigation';

const productLinks = ['Dritare PVC', 'Dritare alumini', 'Dyer hyrëse', 'Dyer druri', 'Roletne alumini', 'Servis dhe riparime'];

const Footer = () => (
  <footer className="px-3 pb-3 sm:px-5 sm:pb-5">
    <div className="overflow-hidden rounded-[2rem] bg-charcoal text-charcoal-foreground">
      <div className="shell pt-16 md:pt-20">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Logo className="text-white" />
            <p className="mt-5 max-w-sm leading-relaxed text-white/55">
              Dritare, dyer dhe roletne të prodhuara dhe të montuara nga ekipi ynë. Udhëhequr nga Halil Habimi që nga viti 2005.
            </p>
            <a
              href="https://www.facebook.com/p/NTP-Dekori-100027125182546/"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex items-center gap-2.5 rounded-full bg-white/[0.07] py-2 pl-2 pr-5 text-white/80 transition-colors hover:bg-white hover:text-foreground"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#1877F2] text-white">
                <Facebook className="h-4 w-4" />
              </span>
              Na ndiqni në Facebook
            </a>
          </div>

          <div className="md:col-span-2">
            <h4 className="mb-5 text-sm font-normal tracking-normal text-white/40">Faqja</h4>
            <ul className="space-y-2.5">
              {navItems.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-white/75 transition-colors hover:text-white">{l.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <h4 className="mb-5 text-sm font-normal tracking-normal text-white/40">Produktet</h4>
            <ul className="space-y-2.5 text-white/75">
              {productLinks.map((p) => <li key={p}>{p}</li>)}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h4 className="mb-5 text-sm font-normal tracking-normal text-white/40">Kontakti</h4>
            <ul className="tabular space-y-2.5 text-white/75">
              <li><a href="tel:+38349257164" className="hover:text-white">+383 49 257 164</a></li>
              <li><a href="tel:+38344257164" className="hover:text-white">+383 44 257 164</a></li>
              <li><a href="mailto:halilhabimi@hotmail.com" className="break-all hover:text-white">halilhabimi@hotmail.com</a></li>
              <li>Fushë Kosovë</li>
              <li>Hën–Pre 08–18 · Sht 09–16</li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex items-center justify-between gap-4 border-t border-white/10 py-6 text-sm text-white/40">
          <p>
            © {new Date().getFullYear()} N.T.P Dekori. Të gjitha të drejtat e rezervuara. ·{' '}
            <a href="/privatesia.html" className="underline-offset-4 hover:text-white hover:underline">Privatësia</a>
          </p>
          <button
            onClick={() => scrollToId('#home')}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-white/[0.07] text-white/70 hover:bg-white hover:text-foreground"
            aria-label="Kthehu lart"
          >
            <ArrowUp className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Oversized wordmark */}
      <div aria-hidden="true" className="select-none overflow-hidden px-2 leading-none">
        <div className="translate-y-[18%] text-center text-[25vw] font-semibold leading-[0.8] tracking-[-0.07em] text-white/[0.06]">
          dekori
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
