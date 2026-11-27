import { useState } from 'react';
import { Compass } from 'lucide-react';

interface EditorialImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export function EditorialImage({
  src,
  alt,
  className = '',
  fallbackLabel = '인생2막 나침반',
}: EditorialImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#F4F1EC] text-[#9B111E] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Compass className="w-10 h-10 mb-3 opacity-80" strokeWidth={1.5} />
        <p className="font-editorial text-lg font-semibold text-[#181615]">{fallbackLabel}</p>
        <p className="text-sm text-[#76706A] mt-1">{alt}</p>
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
