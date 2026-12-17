import React, { useState, useEffect } from 'react';
import PinterestLogo from '../../components/icons/PinterestLogo';
import SearchInput from './Search/SearchInput';
import NavUser from './Nav/NavUser';
import HeaderAuth from './SignOut/HeaderAuth';
import { UserLoggedIn } from './LogIn/UserLoggedIn';
import LogOutButton from './LogIn/LogOutButton';
import { useAppsStore } from '../../../infrastructure/stores/useAppStore';
import AvatarUser from './Avatar/AvatarUser';
import LinkNavigate from './Nav/LinkNavigate';
import { FaBars, FaBarsStaggered, FaXmark, FaInfo } from 'react-icons/fa6';
import { usePathname, useRouter } from 'next/navigation';
import CardCategorySlider from '../../../search/CardCategorySlider';
import ButtonFilter from '../../../search/ButtonFilter';
import InfoClon from '../../../info-clon/page';
import InfoIcon from '../../components/icons/InfoIcon';
import { useHideElementWithPathname } from '../../../hooks/useHideElementWithPathname';
import { shallow } from 'zustand/shallow';

export const Header = () => {
  const {
    isAuth,
    hasCheckedAuth,
    isThreePointsAccountOpen,
    isFollowerModalOpen,
    isFollowingsModalOpen,
    userPublicData,
    getDataUserLogged,
    getLastBoard,
    getBoardsList,
    openMenuAsideSettingsResponsive,
    isOpenMenuAsideSettingsResponsive,
    isOpenMenuAsideInfoClonResponsive,
    openMenuAsideInfoClon,
  } = useAppsStore((state) => ({
    isAuth: state.isAuth,
    hasCheckedAuth: state.hasCheckedAuth,
    isThreePointsAccountOpen: state.isThreePointsAccountOpen,
    isFollowerModalOpen: state.isFollowerModalOpen,
    isFollowingsModalOpen: state.isFollowingsModalOpen,
    userPublicData: state.userPublicData,
    getDataUserLogged: state.getDataUserLogged,
    getLastBoard: state.getLastBoard,
    getBoardsList: state.getBoardsList,
    openMenuAsideSettingsResponsive: state.openMenuAsideSettingsResponsive,
    isOpenMenuAsideSettingsResponsive: state.isOpenMenuAsideSettingsResponsive,
    isOpenMenuAsideInfoClonResponsive: state.isOpenMenuAsideInfoClonResponsive,
    openMenuAsideInfoClon: state.openMenuAsideInfoClon,
  }), shallow);
  const routesResponsiveAsideSettings = [
    '/edit-user',
    '/admin-user',
    '/privacy-info',
    '/security-profile',
  ];
  const routesResponsiveAsideInfoClon = [
    '/info-clon',
    '/about-us',
    '/technologies',
  ];
  const [shadow, setShadow] = useState(false);
  const [isMobileView, setIsMobileView] = useState(false);
  const pathname = usePathname() ?? '/';
  const router = useRouter();
  const hide = useHideElementWithPathname({
    pathnames: [
      ...routesResponsiveAsideSettings,
      ...routesResponsiveAsideInfoClon,
    ],
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        await getDataUserLogged();
        if (useAppsStore.getState().userPublicData?.profile_complete === false) {
          router.replace('/auth/complete-profile');
          return;
        }
        if (useAppsStore.getState().isAuth) {
          void Promise.allSettled([getLastBoard(), getBoardsList()]);
        }
      } catch (error) {
        console.error(
          'Error al obtener la información pública del usuario:',
          error
        );
      }
    };

    void fetchData();
  }, [getDataUserLogged, getLastBoard, getBoardsList, router]);

  useEffect(() => {
    if (userPublicData?.username) sessionStorage.setItem('username', userPublicData.username);
  }, [userPublicData?.username]);

  useEffect(() => {
    const handleResize = () => {
      setIsMobileView(window.innerWidth <= 768);
    };

    handleResize();
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setShadow(window.scrollY > 0);
    };

    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <>
      <header
        className={`w-full h-auto text-white py-3 px-4 items-center bg-white dark:bg-gray-900 sticky top-0  ${
          shadow ? 'shadow-md' : ''
        } ${
          isThreePointsAccountOpen ||
          isFollowerModalOpen ||
          isFollowingsModalOpen
            ? '!z-[30]'
            : '!z-[60]'
        }`}
      >
        <div className='flex items-center w-full min-w-0 gap-3'>
          <div className='flex shrink-0 items-center gap-2.5'>
            <div className='hover:bg-slate-200 p-2 rounded-full cursor-pointer mr-1.5'>
              <PinterestLogo classProps='w-[21px] h-[21px]' />
            </div>
            {!isMobileView && <NavUser loginAuth={isAuth} />}
          </div>
          <React.Suspense fallback={<div className='flex-1 h-10 rounded-full bg-searchBg' />}>
            <SearchInput />
          </React.Suspense>
          <div className='hidden md:block shrink-0 mx-2'>
            {isAuth ? (
              <UserLoggedIn />
            ) : hasCheckedAuth ? (
              <HeaderAuth />
            ) : (
              <div className='w-[60px] h-10' aria-hidden='true' />
            )}
          </div>
          {isAuth && (
            <div
              className={`md:hidden min-w-[40px] min-h-[40px] hover:bg-slate-200 rounded-full relative flex justify-center items-center cursor-pointer ${
                !routesResponsiveAsideSettings.includes(pathname) && 'hidden'
              }`}
              onClick={openMenuAsideSettingsResponsive}
            >
              {isOpenMenuAsideSettingsResponsive ? (
                <FaXmark size={25} color='black' />
              ) : (
                <FaBarsStaggered size={20} color='black' />
              )}
            </div>
          )}
          {routesResponsiveAsideInfoClon && (
            <div
              className={`md:hidden min-w-[40px] min-h-[40px] hover:bg-slate-200 rounded-full relative flex justify-center items-center cursor-pointer ${
                !routesResponsiveAsideInfoClon.includes(pathname) && 'hidden'
              }`}
              onClick={openMenuAsideInfoClon}
            >
              {isOpenMenuAsideInfoClonResponsive ? (
                <FaXmark size={25} color='black' />
              ) : (
                <FaBarsStaggered size={20} color='black' />
              )}
            </div>
          )}

          {isMobileView && (
            <LinkNavigate
              href='/info-clon'
              style={{
                display: `${hide ? 'none' : 'block'}`,
              }}
            >
              <InfoIcon />
            </LinkNavigate>
          )}
        </div>
        {pathname == '/search' && (
          <div className='w-full gap-3 mt-4 flex flex-row items-center'>
            <ButtonFilter />
            <CardCategorySlider />
          </div>
        )}
      </header>

      {isMobileView && (
        <aside className='w-full h-16 bg-white dark:bg-gray-900 p-2 fixed bottom-0 z-[60] flex gap-2 sm:gap-4 justify-center items-center border-t-2 shadow-3xl'>
          <NavUser loginAuth={isAuth} />
          {!isAuth && hasCheckedAuth && <HeaderAuth />}
          {isAuth && (
            <LinkNavigate
              href={`/${userPublicData?.username}`}
              classProps='hover:bg-slate-200 p-1 rounded-full cursor-pointer '
            >
              <AvatarUser
                data={userPublicData}
                classProps={` ${
                  userPublicData?.avatar
                    ? 'w-[30px] h-[30px]'
                    : 'w-[30px] h-[30px] p-3'
                } hover:bg-bg-slate-200 `}
                textSize='text-[12px]'
              />
            </LinkNavigate>
          )}
          {isAuth && <LogOutButton compact />}
        </aside>
      )}
    </>
  );
};
