import { useState } from 'react';
import { BookOpen } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function SafeImage({
  src,
  alt,
  className = '',
  fallbackTitle = 'MI Nurul Furqon',
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-stone-100 via-[#F2EFE9] to-stone-200 text-stone-600 p-6 text-center ${className}`}
      >
        <div className="w-11 h-11 rounded-lg border border-stone-300 bg-white/80 flex items-center justify-center mb-3 text-emerald-900">
          <BookOpen className="w-5 h-5" aria-hidden="true" />
        </div>
        <span className="font-serif text-sm font-medium text-stone-800">{fallbackTitle}</span>
        <span className="text-xs text-stone-500 mt-1 max-w-xs line-clamp-2">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
