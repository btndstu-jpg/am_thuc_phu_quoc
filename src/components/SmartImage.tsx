import { useEffect, useRef, useState } from 'react';
import { Utensils } from 'lucide-react';

interface SmartImageProps {
  src: string;
  alt: string;
  className?: string;
  accent?: string;
  fallbackTitle?: string;
  loading?: 'lazy' | 'eager';
}

export function SmartImage({
  src,
  alt,
  className = '',
  accent = '#42AE85',
  fallbackTitle,
  loading = 'lazy',
}: SmartImageProps) {
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const imgRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    setFailed(false);
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth > 0) {
      setLoaded(true);
    } else {
      setLoaded(false);
    }
  }, [src]);

  if (failed || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center p-6 text-center select-none ${className}`}
        style={{
          background: `linear-gradient(135deg, ${accent}22 0%, #14212612 100%)`,
        }}
        role="img"
        aria-label={alt}
      >
        <Utensils className="w-7 h-7 mb-2 opacity-60" style={{ color: accent }} />
        <span className="text-xs font-medium text-[#142126]/70 max-w-[180px] line-clamp-2">
          {fallbackTitle || alt}
        </span>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#E9EFEE] ${className}`}>
      {!loaded && (
        <div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(120deg, ${accent}14 0%, #E9EFEE 50%, ${accent}10 100%)`,
          }}
        />
      )}
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        loading={loading}
        referrerPolicy="no-referrer"
        onLoad={() => setLoaded(true)}
        onError={() => setFailed(true)}
        className={`w-full h-full object-cover transition-opacity duration-150 ${
          loaded ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  );
}
