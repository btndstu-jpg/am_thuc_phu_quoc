import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ChevronLeft,
  ChevronRight,
  Clock,
  MapPin,
  X,
} from 'lucide-react';
import { CATEGORIES, CulinaryPlace } from '../data/phuQuocData';
import { AppLang } from '../utils/placesFilter';
import { SmartImage } from './SmartImage';

interface PlaceDetailModalProps {
  lang: AppLang;
  place: CulinaryPlace | null;
  onClose: () => void;
  onFocusOnMap: (place: CulinaryPlace) => void;
}

export function PlaceDetailModal({
  lang,
  place,
  onClose,
  onFocusOnMap,
}: PlaceDetailModalProps) {
  const [photoIdx, setPhotoIdx] = useState(0);

  useEffect(() => {
    setPhotoIdx(0);
  }, [place?.id]);

  useEffect(() => {
    if (!place) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [place, onClose]);

  if (!place) return null;

  const cat = CATEGORIES[place.category];
  const totalPhotos = place.images.length;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-50 bg-[#162E35]/45 flex items-end sm:items-center justify-center sm:p-6"
      >
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          onClick={(e) => e.stopPropagation()}
          role="dialog"
          aria-modal="true"
          aria-labelledby="place-detail-heading"
          className="bg-white text-[#162E35] w-full sm:max-w-3xl max-h-[92vh] sm:max-h-[88vh] rounded-t-3xl sm:rounded-3xl overflow-y-auto shadow-2xl border border-[#162E35]/10"
        >
          <div className="relative aspect-[16/10] sm:aspect-[16/9] bg-[#F4FAF8]">
            <SmartImage
              src={place.images[photoIdx]}
              alt={`${place.name} - Ảnh ${photoIdx + 1}`}
              accent={cat.color}
              loading="eager"
              className="w-full h-full"
            />

            <button
              type="button"
              onClick={onClose}
              aria-label={lang === 'vi' ? 'Đóng chi tiết' : 'Close details'}
              className="absolute top-3.5 right-3.5 w-10 h-10 rounded-full bg-white/95 text-[#162E35] hover:bg-[#FFCC00] flex items-center justify-center shadow-md transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {totalPhotos > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => setPhotoIdx((i) => (i - 1 + totalPhotos) % totalPhotos)}
                  aria-label={lang === 'vi' ? 'Ảnh trước' : 'Previous photo'}
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 hover:bg-white text-[#162E35] flex items-center justify-center shadow-md transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() => setPhotoIdx((i) => (i + 1) % totalPhotos)}
                  aria-label={lang === 'vi' ? 'Ảnh tiếp theo' : 'Next photo'}
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 hover:bg-white text-[#162E35] flex items-center justify-center shadow-md transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </>
            )}

            <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs">
              <span className="bg-white/95 text-[#162E35] font-medium px-3 py-1 rounded-lg shadow-xs">
                {place.imageCredit ?? 'Ảnh tư liệu Phú Quốc'}
              </span>
              {totalPhotos > 1 && (
                <span className="bg-white/95 text-[#162E35] font-extrabold tabular-nums px-2.5 py-1 rounded-lg shadow-xs">
                  {photoIdx + 1} / {totalPhotos}
                </span>
              )}
            </div>
          </div>

          {totalPhotos > 1 && (
            <div className="px-6 pt-3 flex items-center gap-2 overflow-x-auto pq-scroll">
              {place.images.map((imgUrl, idx) => (
                <button
                  key={imgUrl}
                  type="button"
                  onClick={() => setPhotoIdx(idx)}
                  aria-label={`${lang === 'vi' ? 'Xem ảnh' : 'View photo'} ${idx + 1}`}
                  className={`w-16 h-12 rounded-xl overflow-hidden shrink-0 border-2 transition-all cursor-pointer ${
                    photoIdx === idx
                      ? 'border-[#E1674C] opacity-100'
                      : 'border-transparent opacity-60 hover:opacity-100'
                  }`}
                >
                  <SmartImage
                    src={imgUrl}
                    alt={`${place.shortName} ${idx + 1}`}
                    accent={cat.color}
                    loading="eager"
                    className="w-full h-full"
                  />
                </button>
              ))}
            </div>
          )}

          <div className="p-6 sm:p-8">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#516B73] mb-2">
              {place.rank && (
                <>
                  <span className="font-extrabold text-[#162E35] tabular-nums">
                    Top #{place.rank}
                  </span>
                  <span aria-hidden="true">·</span>
                </>
              )}
              <span
                className="font-extrabold"
                style={{ color: cat.color === '#FFCC00' ? '#AD8900' : cat.color }}
              >
                {cat.label}
              </span>
              <span aria-hidden="true">·</span>
              <span>{place.zoneLabel}</span>
            </div>

            <h2
              id="place-detail-heading"
              className="text-2xl sm:text-3xl font-extrabold text-[#162E35] leading-tight mb-4"
            >
              {place.name}
            </h2>

            <p className="text-[15px] sm:text-base text-[#516B73] leading-[1.8] mb-6">
              {place.story}
            </p>

            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-5 border-y border-[#162E35]/10 mb-6 text-sm">
              <div>
                <dt className="text-xs font-bold text-[#516B73] mb-1">
                  {lang === 'vi' ? 'Địa chỉ chính' : 'Address'}
                </dt>
                <dd className="font-bold text-[#162E35] flex items-start gap-1.5">
                  <MapPin className="w-4 h-4 text-[#E1674C] shrink-0 mt-0.5" />
                  <span>{place.address}</span>
                </dd>
              </div>
              {place.hours && (
                <div>
                  <dt className="text-xs font-bold text-[#516B73] mb-1">
                    {lang === 'vi' ? 'Giờ mở cửa' : 'Opening hours'}
                  </dt>
                  <dd className="font-bold text-[#162E35] flex items-center gap-1.5 tabular-nums">
                    <Clock className="w-4 h-4 text-[#E1674C] shrink-0" />
                    <span>{place.hours}</span>
                  </dd>
                </div>
              )}
              <div className="sm:col-span-2">
                <dt className="text-xs font-bold text-[#516B73] mb-1">
                  {lang === 'vi' ? 'Món đặc sắc nên thử' : 'Signature dishes'}
                </dt>
                <dd className="font-bold text-[#162E35]">
                  {place.signatureDishes.join(' · ')}
                </dd>
              </div>
              {place.branches && place.branches.length > 0 && (
                <div className="sm:col-span-2">
                  <dt className="text-xs font-bold text-[#516B73] mb-1.5">
                    {lang === 'vi' ? 'Hệ thống chi nhánh tại Phú Quốc' : 'Branches in Phú Quốc'}
                  </dt>
                  <dd className="space-y-1 text-xs sm:text-sm text-[#516B73]">
                    {place.branches.map((branch) => (
                      <p key={branch}>· {branch}</p>
                    ))}
                  </dd>
                </div>
              )}
            </dl>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onFocusOnMap(place);
                }}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#E1674C] hover:bg-[#cc553b] text-white text-sm font-bold transition-colors cursor-pointer"
              >
                <MapPin className="w-4 h-4" />
                <span>
                  {lang === 'vi' ? 'Định vị trên bản đồ ẩm thực' : 'Locate on food map'}
                </span>
              </button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
