import { useAppsStore } from '../../../../infrastructure/stores/useAppStore';
import LinkNavigate from './LinkNavigate';
import MobileNavLink from './MobileNavLink';
import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';
import { FaHome, FaSearch, FaPlus } from 'react-icons/fa';

interface NavUserProps {
  loginAuth: boolean;
}

const NavUser = ({ loginAuth }: NavUserProps) => {
  const { userPublicData, t } = useAppsStore();
  const pathname = usePathname() ?? '/';
  const [isMobileView, setIsMobileView] = useState(false);

  useEffect(() => {
    setIsMobileView(window.innerWidth <= 768);
    const handleResize = () => {
      setIsMobileView(window.innerWidth <= 768);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <nav>
      <ul className='text-black dark:text-white font-medium flex items-center gap-10 md:gap-6 text-[13.5px] mr-2'>
        {userPublicData?.username ? (
          <>
            {isMobileView ? (
              <>
                <MobileNavLink
                  className={`${
                    pathname === '/' ? 'active-mobile' : 'active:bg-slate-200'
                  } `}
                  href={'/'}
                  label='Inicio'
                >
                  <FaHome size={24} />
                </MobileNavLink>
                <MobileNavLink
                  className={`${
                    pathname === '/explore' ||
                    pathname.startsWith('/searchcategory')
                      ? 'active-mobile'
                      : 'active:bg-slate-200'
                  }`}
                  href={'/explore'}
                  label='Explorar'
                >
                  <FaSearch size={24} />
                </MobileNavLink>
                <MobileNavLink
                  className={`${
                    pathname === '/create-pin'
                      ? 'active-mobile'
                      : 'active:bg-slate-200'
                  }`}
                  href={'/create-pin'}
                  label='Crear pin'
                >
                  <FaPlus size={24} />
                </MobileNavLink>
              </>
            ) : (
              <>
                <LinkNavigate
                  classProps={`${pathname === '/' ? 'active' : ''}`}
                  href={'/'}
                >
                  {t?.header.buttons.home || 'Inicio'}
                </LinkNavigate>
                <LinkNavigate
                  classProps={`${
                    pathname === '/explore' ||
                    pathname.startsWith('/searchcategory')
                      ? 'active'
                      : ''
                  }`}
                  href={'/explore'}
                >
                  {t?.header.buttons.explore || 'Explorar'}
                </LinkNavigate>
                <LinkNavigate
                  classProps={`${pathname === '/create-pin' ? 'active' : ''}`}
                  href={'/create-pin'}
                >
                  {t?.header.buttons.create || 'Crear'}
                </LinkNavigate>
              </>
            )}
          </>
        ) : (
          <>
            {isMobileView ? (
              <>
                <MobileNavLink
                  className={`${
                    pathname === '/' ? 'active-mobile' : 'active:bg-slate-200'
                  }`}
                  href={'/'}
                  label='Inicio'
                >
                  <FaHome size={24} />
                </MobileNavLink>
                <MobileNavLink
                  className={`${
                    pathname === '/explore' ||
                    pathname.startsWith('/searchcategory')
                      ? 'active-mobile'
                      : 'active:bg-slate-200'
                  }`}
                  href={'/explore'}
                  label='Explorar'
                >
                  <FaSearch size={24} />
                </MobileNavLink>
              </>
            ) : (
              <>
                <LinkNavigate
                  classProps={`${pathname === '/' ? 'active' : ''}`}
                  href={'/'}
                >
                  {t?.header.buttons.home || 'Inicio'}
                </LinkNavigate>
                <LinkNavigate
                  classProps={`${
                    pathname === '/explore' ||
                    pathname.startsWith('/searchcategory')
                      ? 'active'
                      : ''
                  }`}
                  href={'/explore'}
                >
                  {t?.header.buttons.explore || 'Explorar'}
                </LinkNavigate>
              </>
            )}
          </>
        )}
      </ul>
    </nav>
  );
};

export default NavUser;
