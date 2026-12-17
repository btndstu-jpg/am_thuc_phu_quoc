import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, ChevronDown, Globe, Menu, X } from 'lucide-react';
import { useI18n } from '../i18n/I18nContext';
import { LANG_OPTIONS, getLangOption } from '../i18n/localeHelpers';
import type { AppLang } from '../i18n/types';
import { FOLDER_ITEMS, FolderId } from '../utils/placesFilter';

interface NavbarProps {
  activeFolder: FolderId;
  onSelectFolder: (folder: FolderId) => void;
}

export function Navbar({ activeFolder, onSelectFolder }: NavbarProps) {
  const { lang, setLang, dict } = useI18n();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const langMenuRef = useRef<HTMLDivElement | null>(null);

  const currentLangOption = getLangOption(lang);

  useEffect(() => {
    if (!langMenuOpen) return;
    const handlePointerDown = (e: PointerEvent) => {
      if (langMenuRef.current && !langMenuRef.current.contains(e.target as Node)) {
        setLangMenuOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLangMenuOpen(false);
      }
    };
    window.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [langMenuOpen]);

  const handleSelect = (id: FolderId) => {
    onSelectFolder(id);
    setMobileOpen(false);
  };

  const handleSelectLang = (nextLang: AppLang) => {
    setLang(nextLang);
    setLangMenuOpen(false);
  };

  return (
    <header className="sticky top-0 inset-x-0 z-40 bg-[#FAF8F2] border-b border-[#162E35]/10 text-[#162E35]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3 sm:gap-5">
        <button
          type="button"
          onClick={() => handleSelect('ban-do-am-thuc')}
          className="text-sm sm:text-base lg:text-lg font-extrabold tracking-tight text-[#E1674C] truncate min-w-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#E1674C] rounded-sm text-left"
        >
          {dict.nav.brand}
        </button>

        <nav
          aria-label={dict.nav.navAriaLabel}
          className="hidden md:flex items-center gap-4 lg:gap-7 text-xs lg:text-sm font-semibold min-w-0"
        >
          {FOLDER_ITEMS.map((item) => {
            const isActive = activeFolder === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`whitespace-nowrap shrink-0 py-1.5 border-b-2 transition-colors duration-150 cursor-pointer ${
                  isActive
                    ? 'text-[#E1674C] font-bold border-[#E1674C]'
                    : 'text-[#516B73] border-transparent hover:text-[#162E35] hover:border-[#E1674C]/45'
                }`}
              >
                {dict.nav.folders[item.id]}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <div className="relative" ref={langMenuRef}>
            <button
              type="button"
              data-testid="lang-switcher-btn"
              onClick={() => setLangMenuOpen((prev) => !prev)}
              aria-label={dict.nav.langButtonAria}
              aria-haspopup="menu"
              aria-expanded={langMenuOpen}
              className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-2 rounded-xl bg-white border border-[#162E35]/14 hover:border-[#E1674C]/60 text-xs font-bold text-[#162E35] transition-colors cursor-pointer whitespace-nowrap"
            >
              <Globe className="w-4 h-4 text-[#E1674C] shrink-0" />
              <span className="tabular-nums">{currentLangOption.shortCode}</span>
              <ChevronDown
                className={`w-3.5 h-3.5 text-[#516B73] transition-transform duration-150 ${
                  langMenuOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            <AnimatePresence>
              {langMenuOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 6, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 4, scale: 0.98 }}
                  transition={{ duration: 0.14 }}
                  role="menu"
                  aria-label={dict.nav.langMenuAria}
                  className="absolute right-0 mt-2 w-48 rounded-2xl bg-white border border-[#162E35]/12 shadow-xl py-1.5 z-50"
                >
                  {LANG_OPTIONS.map((option) => {
                    const isSelected = option.code === lang;
                    return (
                      <button
                        key={option.code}
                        type="button"
                        role="menuitemradio"
                        aria-checked={isSelected}
                        data-lang-option={option.code}
                        onClick={() => handleSelectLang(option.code)}
                        className={`w-full px-3.5 py-2 text-left text-xs flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                          isSelected
                            ? 'bg-[#FFF5F2] text-[#E1674C] font-extrabold'
                            : 'text-[#162E35] font-semibold hover:bg-[#FAF8F2]'
                        }`}
                      >
                        <span className="flex items-center gap-2 min-w-0">
                          <span className="inline-block w-6 text-[11px] font-extrabold text-[#516B73] shrink-0">
                            {option.shortCode}
                          </span>
                          <span className="truncate">{option.nativeName}</span>
                        </span>
                        {isSelected && <Check className="w-3.5 h-3.5 text-[#E1674C] shrink-0" />}
                      </button>
                    );
                  })}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? dict.nav.closeMenuAria : dict.nav.openMenuAria}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl text-[#162E35] hover:bg-white transition-colors cursor-pointer shrink-0"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.16 }}
            aria-label={dict.nav.mobileNavAriaLabel}
            className="md:hidden bg-[#FAF8F2] border-b border-[#162E35]/10 px-4 py-2 shadow-lg"
          >
            <div className="flex flex-col divide-y divide-[#162E35]/8">
              {FOLDER_ITEMS.map((item) => {
                const isActive = activeFolder === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelect(item.id)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`py-3 text-left text-sm transition-colors cursor-pointer ${
                      isActive
                        ? 'font-extrabold text-[#E1674C]'
                        : 'font-semibold text-[#162E35] hover:text-[#E1674C]'
                    }`}
                  >
                    {dict.nav.folders[item.id]}
                  </button>
                );
              })}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
