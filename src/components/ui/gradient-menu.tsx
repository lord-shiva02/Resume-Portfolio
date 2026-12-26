import React from 'react';
import {
  IoHomeOutline,
  IoVideocamOutline,
  IoCameraOutline,
  IoShareSocialOutline,
  IoHeartOutline,
} from 'react-icons/io5';

export interface GradientMenuItem {
  title: string;
  href?: string;
  icon: React.ReactNode;
  gradientFrom: string;
  gradientTo: string;
  download?: string | boolean;
  active?: boolean;
}

interface GradientMenuProps {
  items?: GradientMenuItem[];
  onItemClick?: (e: React.MouseEvent<HTMLAnchorElement>, item: GradientMenuItem) => void;
  compact?: boolean;
  className?: string;
}

const defaultMenuItems: GradientMenuItem[] = [
  { title: 'Home', href: '#home', icon: <IoHomeOutline />, gradientFrom: '#a955ff', gradientTo: '#ea51ff' },
  { title: 'Video', href: '#video', icon: <IoVideocamOutline />, gradientFrom: '#56CCF2', gradientTo: '#2F80ED' },
  { title: 'Photo', href: '#photo', icon: <IoCameraOutline />, gradientFrom: '#FF9966', gradientTo: '#FF5E62' },
  { title: 'Share', href: '#share', icon: <IoShareSocialOutline />, gradientFrom: '#80FF72', gradientTo: '#7EE8FA' },
  { title: 'Tym', href: '#tym', icon: <IoHeartOutline />, gradientFrom: '#ffa9c6', gradientTo: '#f434e2' },
];

export default function GradientMenu({
  items = defaultMenuItems,
  onItemClick,
  compact = false,
  className = '',
}: GradientMenuProps) {
  return (
    <nav aria-label="Primary Navigation" className={className}>
      <ul className={`flex items-center ${compact ? 'gap-1.5' : 'gap-6'}`}>
        {items.map((item, idx) => {
          const { title, href = '#', icon, gradientFrom, gradientTo, download, active } = item;
          const sizeClasses = compact
            ? 'w-[38px] h-[38px] hover:w-[128px]'
            : 'w-[60px] h-[60px] hover:w-[180px]';

          return (
            <li key={`${title}-${idx}`}>
              <a
                href={href}
                download={download}
                aria-label={title}
                title={title}
                onClick={(e) => onItemClick?.(e, item)}
                style={{ '--gradient-from': gradientFrom, '--gradient-to': gradientTo } as React.CSSProperties}
                className={`relative ${sizeClasses} rounded-full flex items-center justify-center transition-all duration-500 hover:shadow-none group cursor-pointer ${
                  active
                    ? 'bg-[#1a1812] border border-[#D4AF37]/80 shadow-[0_0_15px_rgba(212,175,55,0.35)]'
                    : 'bg-[#101014]/90 border border-white/10 shadow-lg hover:border-transparent'
                }`}
              >
                {/* Gradient background on hover */}
                <span className="absolute inset-0 rounded-full bg-[linear-gradient(45deg,var(--gradient-from),var(--gradient-to))] opacity-0 transition-all duration-500 group-hover:opacity-100" />
                {/* Blur glow */}
                <span className="absolute top-[6px] inset-x-0 h-full rounded-full bg-[linear-gradient(45deg,var(--gradient-from),var(--gradient-to))] blur-[12px] opacity-0 -z-10 transition-all duration-500 group-hover:opacity-60" />

                {/* Icon */}
                <span className="relative z-10 transition-all duration-500 group-hover:scale-0 delay-0 flex items-center justify-center">
                  <span
                    className={`${compact ? 'text-base' : 'text-2xl'} ${
                      active ? 'text-[#D4AF37]' : 'text-zinc-300'
                    }`}
                  >
                    {icon}
                  </span>
                </span>

                {/* Title */}
                <span
                  className={`absolute z-10 text-[#050505] font-semibold uppercase tracking-wide whitespace-nowrap transition-all duration-500 scale-0 group-hover:scale-100 delay-150 ${
                    compact ? 'text-[10px]' : 'text-sm'
                  }`}
                >
                  {title}
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
