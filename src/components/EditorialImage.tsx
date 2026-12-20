import {useState} from 'react';

interface EditorialImageProps {
  src?: string;
  alt: string;
  className?: string;
  label?: string;
}

export function EditorialImage({src, alt, className = '', label}: EditorialImageProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#181B22] text-white/80 p-6 ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="w-10 h-px bg-[#C1121F] mb-3" />
        <span className="font-display text-xl tracking-wide text-center text-white/90">
          {label || 'Sports Check'}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`object-cover ${className}`}
    />
  );
}
