import { useEffect, useState } from 'react';
import { assetUrl } from '../utils/assets';

interface FederationLogoProps {
  /**
   * Путь к официальному логотипу федерации (по умолчанию /images/ipf-belarus-logo.png через assetUrl)
   */
  logoSrc?: string;
  width?: number;
  height?: number;
  compact?: boolean;
}

export function FederationLogo({
  logoSrc = assetUrl('images/ipf-belarus-logo.png'),
  width = 288,
  height = 240,
  compact = false,
}: FederationLogoProps) {
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [logoSrc]);

  return (
    <div className="flex items-center gap-3 min-w-0">
      {logoSrc && !imgFailed ? (
        <img
          src={logoSrc}
          alt="Логотип РОО «Федерация экипировочного и классического пауэрлифтинга» (IPF Беларусь)"
          width={width}
          height={height}
          decoding="async"
          onError={() => setImgFailed(true)}
          className={
            compact
              ? 'h-9 sm:h-10 w-auto max-w-[190px] object-contain shrink-0'
              : 'h-14 sm:h-[72px] w-auto object-contain shrink-0'
          }
        />
      ) : (
        <svg
          width="54"
          height="46"
          viewBox="0 0 64 54"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="shrink-0"
          aria-hidden="true"
        >
          <rect
            x="1"
            y="1"
            width="62"
            height="52"
            rx="4"
            fill="#FFFFFF"
            stroke="#111827"
            strokeWidth="2"
          />
          <rect x="2" y="2" width="60" height="4" fill="#C8102E" />
          <rect x="7" y="20" width="50" height="3.2" rx="1.6" fill="#111827" />
          <rect x="10" y="11" width="4.5" height="21" rx="1" fill="#C8102E" />
          <rect x="15.5" y="13.5" width="3.5" height="16" rx="1" fill="#111827" />
          <rect x="49.5" y="11" width="4.5" height="21" rx="1" fill="#C8102E" />
          <rect x="45" y="13.5" width="3.5" height="16" rx="1" fill="#111827" />
          <rect x="27" y="20" width="10" height="3.2" fill="#C8102E" />
          <text
            x="32"
            y="43"
            textAnchor="middle"
            fill="#111827"
            fontFamily="Oswald, sans-serif"
            fontSize="9.5"
            fontWeight="700"
            letterSpacing="0.8"
          >
            IPF · BY
          </text>
        </svg>
      )}

      {!compact && (
        <div className="hidden sm:block min-w-0 border-l border-[#E5E7EB] pl-3">
          <p className="text-xs font-semibold text-[#111827] leading-snug max-w-[235px]">
            РОО «Федерация экипировочного и классического пауэрлифтинга»
          </p>
        </div>
      )}
    </div>
  );
}
