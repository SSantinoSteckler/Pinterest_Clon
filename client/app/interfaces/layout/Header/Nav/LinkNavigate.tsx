import Link from 'next/link';
import { CSSProperties } from 'react';

interface LinkNavigateProps {
  children: React.ReactNode;
  href: string;
  classProps?: string;
  linkClassProps?: string;
  ariaLabel?: string;
  onClick?: () => void;
  style?: CSSProperties;
}

const LinkNavigate = ({
  children,
  href,
  classProps = '',
  linkClassProps = '',
  ariaLabel,
  onClick,
  style,
}: LinkNavigateProps) => {
  return (
    <li className={`list-none ${classProps}`} onClick={onClick} style={style}>
      <Link href={href} className={`block ${linkClassProps}`} aria-label={ariaLabel}>
        {children}
      </Link>
    </li>
  );
};

export default LinkNavigate;
