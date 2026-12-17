import { useEffect, useRef } from 'react';
import { useGetScreenSize } from '../../../../hooks/useGetScreenSize';
import Link from 'next/link';
import LinkNavigate from './LinkNavigate';
import { useAppsStore } from '../../../../infrastructure/stores/useAppStore';

interface Props {
  href: string;
  holdTime?: number;
  children?: React.ReactNode;
  onHold: (e: React.MouseEvent | React.TouchEvent) => void;
  onCancelHold?: () => void;
  className?: string;
  maxWidth?: number;
  setIsHolding?: (isHolding: boolean) => void;
  onNavigate?: () => void;
}

export const HoldableLink = ({
  href,
  holdTime = 1000,
  children,
  onHold,
  onCancelHold,
  className,
  maxWidth,
  setIsHolding,
  onNavigate,
}: Props) => {
  const { width } = useGetScreenSize();
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const holdTriggeredRef = useRef(false);
  const startPointRef = useRef({ x: 0, y: 0 });
  const { masonryMobileStopScrolling } = useAppsStore();

  const clearHoldTimer = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = null;
  };

  useEffect(() => clearHoldTimer, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLAnchorElement>) => {
    if (!masonryMobileStopScrolling || (e.pointerType === 'mouse' && e.button !== 0)) return;
    clearHoldTimer();
    holdTriggeredRef.current = false;
    startPointRef.current = { x: e.clientX, y: e.clientY };
    timerRef.current = setTimeout(() => {
      holdTriggeredRef.current = true;
      onHold(e);
      setIsHolding?.(true);
    }, holdTime);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLAnchorElement>) => {
    if (Math.abs(e.clientX - startPointRef.current.x) > 10 || Math.abs(e.clientY - startPointRef.current.y) > 10) {
      clearHoldTimer();
    }
  };

  const handlePointerUp = () => {
    clearHoldTimer();
    setIsHolding?.(false);
    if (holdTriggeredRef.current) {
      return;
    }
    onCancelHold?.();
  };

  const handlePointerCancel = () => {
    clearHoldTimer();
    holdTriggeredRef.current = false;
    setIsHolding?.(false);
    onCancelHold?.();
  };

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (holdTriggeredRef.current) {
      e.preventDefault();
      holdTriggeredRef.current = false;
      return;
    }
    if (!e.ctrlKey && !e.metaKey && !e.shiftKey && !e.altKey) onNavigate?.();
  };

  return (
    <>
      {maxWidth && maxWidth < width ? (
        <LinkNavigate href={href} classProps={className} onClick={onNavigate}>
          {children}
        </LinkNavigate>
      ) : (
        <Link
          href={href}
          onClick={handleClick}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerCancel}
          onPointerLeave={clearHoldTimer}
          onContextMenu={(e) => e.preventDefault()}
          draggable={false}
          className={className}
          style={{ WebkitTouchCallout: 'none', WebkitUserSelect: 'none', userSelect: 'none' }}
        >
          {children}
        </Link>
      )}
    </>
  );
};
