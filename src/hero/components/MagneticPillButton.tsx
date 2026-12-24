import React, { useRef } from 'react';

interface MagneticPillButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: (event: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>) => void;
  className?: string;
  ariaLabel?: string;
  sheenRef?: React.RefObject<HTMLSpanElement | null>;
  buttonRef?: React.RefObject<HTMLAnchorElement | HTMLButtonElement | null>;
}

/**
 * Sleek glassmorphic pill button with dual-tone electric-blue to crimson-red neon border
 * and hover light-sweep sheen, remaining completely stationary under cursor movement.
 */
export const MagneticPillButton: React.FC<MagneticPillButtonProps> = ({
  children,
  href,
  onClick,
  className = '',
  ariaLabel,
  sheenRef,
  buttonRef,
}) => {
  const internalRef = useRef<HTMLAnchorElement | HTMLButtonElement | null>(null);
  const elRef = buttonRef ?? internalRef;

  const sharedClasses = `cyber-pill whitespace-nowrap shrink-0 select-none ${className}`;
  const innerContent = (
    <>
      <span ref={sheenRef} className="cyber-pill__sheen" aria-hidden="true" />
      <span className="relative z-[1] inline-flex items-center gap-2.5">{children}</span>
    </>
  );

  if (href) {
    return (
      <a
        ref={elRef as React.RefObject<HTMLAnchorElement>}
        href={href}
        onClick={onClick}
        aria-label={ariaLabel}
        className={sharedClasses}
      >
        {innerContent}
      </a>
    );
  }

  return (
    <button
      type="button"
      ref={elRef as React.RefObject<HTMLButtonElement>}
      onClick={onClick}
      aria-label={ariaLabel}
      className={sharedClasses}
    >
      {innerContent}
    </button>
  );
};
