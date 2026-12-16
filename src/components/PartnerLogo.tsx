import { useEffect, useState } from 'react';
import { PartnerItem } from '../types/federation';

interface PartnerLogoProps {
  partner: PartnerItem;
  size?: 'sm' | 'md';
}

export function PartnerLogo({ partner, size = 'md' }: PartnerLogoProps) {
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [partner.logoSrc]);

  const showImage = Boolean(partner.logoSrc && !imgFailed);
  const useDarkSurface = showImage && partner.logoTheme === 'dark';

  const containerSize =
    size === 'sm' ? 'h-20 px-4 py-2.5' : 'h-24 px-6 py-3';
  const imgSize = size === 'sm' ? 'max-h-14' : 'max-h-16';
  const monogramSize =
    size === 'sm' ? 'h-12 px-4 text-lg' : 'h-14 px-5 text-xl';
  const surfaceClasses = useDarkSurface
    ? 'bg-[#111827] border-[#1F2937]'
    : 'bg-white border-[#F3F4F6]';

  return (
    <div
      className={`w-full rounded-md border flex items-center justify-center ${containerSize} ${surfaceClasses}`}
    >
      {showImage ? (
        <img
          src={partner.logoSrc}
          alt={`Логотип ${partner.name}`}
          width={partner.logoWidth}
          height={partner.logoHeight}
          loading="lazy"
          decoding="async"
          onError={() => setImgFailed(true)}
          className={`${imgSize} max-w-full w-auto h-auto object-contain`}
        />
      ) : (
        <div
          className={`${monogramSize} rounded-md flex items-center justify-center font-display font-bold text-white`}
          style={{ backgroundColor: partner.accentColor }}
          aria-hidden="true"
        >
          {partner.monogram}
        </div>
      )}
    </div>
  );
}
