'use client';

import { Suspense, useEffect } from 'react';
import { Roboto, Poppins, Inter } from 'next/font/google';
import { Header } from './interfaces/layout/Header/Header';
import AuthModals from './interfaces/layout/Header/SignOut/AuthModals';
import './globals.css';
import DataDevs from './interfaces/layout/DataDevs';
import { usePathname } from 'next/navigation';
import AsideConfig from './interfaces/layout/settingsConfig/AsideSettings';
import { useAppsStore } from './infrastructure/stores/useAppStore';
import { changeDocTitle } from './libs/changeDocTitle';
import ToastNotification from './components/Basic/ToastNotification';
import BoardsListModal from './boards/boards-list/BoardsListModal';
import { SharePinModal } from './home-page-components/SharePinModal';
import PinMoreOptionsModal from './home-page-components/PinMoreOptionsModal';
import { DynamicShareBoardModal } from './board/DynamicShareBoardModal';
import { DynamicMoreOptionsBoardModal } from './board/DynamicMoreOptionsBoardModal';
import AsideSettingsInfoClon from './interfaces/layout/AsideInfoClon/AsideSettingsInfoClon';
import { AdultContentModal } from './home-page-components/AdultContentModal';
import { MobileController } from './home-page-components/MobileController';
import { useGetScreenSize } from './hooks/useGetScreenSize';
import { MobileControllerSharePinModal } from './home-page-components/MobileControllerSharePinModal';
import { MobileControllerBoardsListModal } from './home-page-components/MobileControllerBoardsListModal';
import Loader from './interfaces/components/Basic/Loader';
import { shallow } from 'zustand/shallow';

const inter = Inter({ subsets: ['latin'] });

const roboto = Roboto({
  weight: '400',
  subsets: ['latin'],
});

const poppins = Poppins({
  weight: '400',
  subsets: ['latin'],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const {
    toastNotificationContent,
    isOpenMenuAsideSettingsResponsive,
    isAuth,
    dynamicModalIsOpen,
    userLang,
    getTranslation,
    isPinMoreOptionModalOpen,
    shareBoardModalIsOpen,
    boardMoreOptionsModalIsOpen,
    adultContentModalIsOpen,
    mobileSavePinControllerIsActive,
    mobileControllerSharePinModal,
    mobileControllerBoardsListModalIsOpen,
  } = useAppsStore((state) => ({
    toastNotificationContent: state.toastNotificationContent,
    isOpenMenuAsideSettingsResponsive: state.isOpenMenuAsideSettingsResponsive,
    isAuth: state.isAuth,
    dynamicModalIsOpen: state.dynamicModalIsOpen,
    userLang: state.userLang,
    getTranslation: state.getTranslation,
    isPinMoreOptionModalOpen: state.isPinMoreOptionModalOpen,
    shareBoardModalIsOpen: state.shareBoardModalIsOpen,
    boardMoreOptionsModalIsOpen: state.boardMoreOptionsModalIsOpen,
    adultContentModalIsOpen: state.adultContentModalIsOpen,
    mobileSavePinControllerIsActive: state.mobileSavePinControllerIsActive,
    mobileControllerSharePinModal: state.mobileControllerSharePinModal,
    mobileControllerBoardsListModalIsOpen: state.mobileControllerBoardsListModalIsOpen,
  }), shallow);
  const { width } = useGetScreenSize();

  const pathname = usePathname() ?? '/';
  const routesWithoutHeader = ['/recover-password', '/auth/complete-profile'];
  const routesWithoutAside = [
    '/edit-user',
    '/privacy-info',
    '/admin-user',
    '/security-profile',
  ];

  const routesWithoutAsideInfoClon = [
    '/info-clon',
    '/technologies',
    '/about-us',
  ];

  const routeCreatePin = ['/create-pin'];

  useEffect(() => {
    getTranslation(userLang);
  }, [userLang]);

  useEffect(() => {
    changeDocTitle('PinterestClon');
  }, [pathname]);

  return (
    <html lang='en'>
      <body
        className={`${roboto.className} ${
          inter.className
        } dark:bg-gray-900 p-0 ${
          !routeCreatePin.includes(pathname) ? 'overflowBody' : ''
        }`}
        style={{ padding: '0' }}
      >
        {!routesWithoutHeader.includes(pathname) && <Header />}
        <AuthModals />
        <DataDevs />

        <main className='flex w-full min-w-0 min-h-[calc(100dvh-64px)] relative overflow-x-hidden'>
          {isAuth && routesWithoutAside.includes(pathname) && <AsideConfig />}
          {routesWithoutAsideInfoClon.includes(pathname) && (
            <AsideSettingsInfoClon />
          )}
          <Suspense fallback={<section className='w-full min-h-[50vh] flex items-center justify-center'><Loader /></section>}>
            {children}
          </Suspense>
          {toastNotificationContent?.status && (
            <ToastNotification
              key={`${toastNotificationContent.status}:${toastNotificationContent.type}:${toastNotificationContent.action}`}
              content={toastNotificationContent}
            />
          )}

          {mobileSavePinControllerIsActive && width < 769 && (
            <MobileController />
          )}
          <BoardsListModal />
          <SharePinModal />
          {isPinMoreOptionModalOpen && <PinMoreOptionsModal />}
          {shareBoardModalIsOpen && <DynamicShareBoardModal />}
          {boardMoreOptionsModalIsOpen && <DynamicMoreOptionsBoardModal />}
          {adultContentModalIsOpen && <AdultContentModal />}
          {mobileControllerSharePinModal && <MobileControllerSharePinModal />}

          {mobileControllerBoardsListModalIsOpen && (
            <MobileControllerBoardsListModal />
          )}
        </main>
      </body>
    </html>
  );
}
