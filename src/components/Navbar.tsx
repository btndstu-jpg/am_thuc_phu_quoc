import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { FOLDER_ITEMS, FolderId } from '../utils/placesFilter';

interface NavbarProps {
  activeFolder: FolderId;
  onSelectFolder: (folder: FolderId) => void;
}

export function Navbar({ activeFolder, onSelectFolder }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSelect = (id: FolderId) => {
    onSelectFolder(id);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 inset-x-0 z-40 bg-[#FAF8F2] border-b border-[#162E35]/10 text-[#162E35]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-6">
        <button
          type="button"
          onClick={() => handleSelect('ban-do-am-thuc')}
          className="text-base sm:text-lg font-extrabold tracking-tight text-[#E1674C] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#E1674C] rounded-sm"
        >
          Ẩm thực Phú Quốc
        </button>

        <nav
          aria-label="Danh mục thư mục"
          className="hidden md:flex items-center gap-7 text-sm font-semibold"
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
                {item.labelVi}
              </button>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Đóng menu' : 'Mở menu điều hướng'}
          aria-expanded={mobileOpen}
          className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl text-[#162E35] hover:bg-white transition-colors cursor-pointer shrink-0"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.16 }}
            aria-label="Điều hướng di động"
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
                    {item.labelVi}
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
