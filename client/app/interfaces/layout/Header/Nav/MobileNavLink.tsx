import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useRef } from 'react';

interface MobileNavLinkProps {
  href: string;
  label: string;
  className?: string;
  children: React.ReactNode;
}

const MobileNavLink = ({ href, label, className = '', children }: MobileNavLinkProps) => {
  const router = useRouter();
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const lastTouchNavigationRef = useRef(0);

  const handleTouchEnd = (event: React.TouchEvent<HTMLAnchorElement>) => {
    const start = touchStartRef.current;
    const end = event.changedTouches[0];
    touchStartRef.current = null;
    if (!start || !end) return;
    if (Math.abs(end.clientX - start.x) > 12 || Math.abs(end.clientY - start.y) > 12) return;

    event.preventDefault();
    lastTouchNavigationRef.current = Date.now();
    router.push(href);
  };

  return (
    <li className='list-none'>
      <Link
        href={href}
        aria-label={label}
        draggable={false}
        className={`flex h-11 w-11 items-center justify-center rounded-full transition-colors ${className}`}
        style={{ touchAction: 'none', userSelect: 'none', WebkitUserSelect: 'none', WebkitTouchCallout: 'none' }}
        onContextMenu={(event) => event.preventDefault()}
        onTouchStart={(event) => {
          const touch = event.touches[0];
          touchStartRef.current = touch ? { x: touch.clientX, y: touch.clientY } : null;
        }}
        onTouchEnd={handleTouchEnd}
        onTouchCancel={() => { touchStartRef.current = null; }}
        onClick={(event) => {
          if (Date.now() - lastTouchNavigationRef.current < 700) event.preventDefault();
        }}
      >
        {children}
      </Link>
    </li>
  );
};

export default MobileNavLink;
