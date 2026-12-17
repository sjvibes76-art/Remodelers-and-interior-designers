import { useState } from 'react';
import { Home } from 'lucide-react';

interface SiteImageProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  zoomOnHover?: boolean;
  loading?: 'eager' | 'lazy';
}

export function SiteImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  containerClassName = '',
  zoomOnHover = false,
  loading = 'lazy',
}: SiteImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#EDE6DA] text-[#3B4A2F] p-6 text-center ${containerClassName}`}
        role="img"
        aria-label={alt}
      >
        <Home className="w-7 h-7 text-[#C2603B] mb-2" strokeWidth={1.5} />
        <span className="font-display text-sm font-medium">{alt}</span>
      </div>
    );
  }

  return (
    <div className={`overflow-hidden bg-[#EDE6DA] ${containerClassName}`}>
      <img
        src={src}
        alt={alt}
        loading={loading}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={`${className} ${
          zoomOnHover
            ? 'transition-transform duration-700 ease-out group-hover:scale-[1.04]'
            : ''
        }`}
      />
    </div>
  );
}
