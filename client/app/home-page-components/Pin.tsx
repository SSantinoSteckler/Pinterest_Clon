import { useState, useEffect } from 'react';
import { PinInterface } from '../domain/types/pins-structure';
import { useAppsStore } from '../infrastructure/stores/useAppStore';
import CreateBoardModal from '../boards/create-board/CreateBoardModal';
import { PinFooter } from './PinFooter';
import { PinBody } from './PinBody';
import { PinSkeleton } from '../skeletons/PinSkeleton';
import ModalReport from '../pin/[id]/ModalReport';
import { shallow } from 'zustand/shallow';
import Link from 'next/link';

interface PinProps {
  elem: PinInterface;
  className?: string;
}

export const Pin = ({ elem, className }: PinProps) => {
  const {
    dataOpenBoardModal,
    isCreateBoardModalOpen,
    isAuth,
    openRegisterModal,
    activePin,
    isOpenReportModal,
    reportModalPinBody,
  } = useAppsStore((state) => ({
    dataOpenBoardModal: state.dataOpenBoardModal,
    isCreateBoardModalOpen: state.isCreateBoardModalOpen,
    isAuth: state.isAuth,
    openRegisterModal: state.openRegisterModal,
    activePin: state.activePin,
    isOpenReportModal: state.isOpenReportModal,
    reportModalPinBody: state.reportModalPinBody,
  }), shallow);
  const { pinBody, pinId } = dataOpenBoardModal;
  const [isLoaded, setIsLoaded] = useState(false);
  const [openModalThreePoints, setOpenModalThreePoints] = useState(false);

  useEffect(() => {
    const img = new Image();
    img.src = elem.body;
    img.onload = () => setIsLoaded(true);
  }, [elem.body]);

  const handleClickOpenModalThreePoints = () => {
    if (!isAuth) {
      openRegisterModal();
    }
    setOpenModalThreePoints(!openModalThreePoints);
  };

  return (
    <>
      <section className={`${elem.className} ${className} !z-0`}>
        {!isLoaded && elem.username ? (
          elem.pin_id ? (
            <Link href={`/pin/${elem.pin_id}`} aria-label={elem.title || elem.alt_text || 'Abrir pin'} onClick={() => window.scrollTo(0, 0)}>
              <PinSkeleton />
            </Link>
          ) : (
            <PinSkeleton />
          )
        ) : (
          <article
            className={`card ${
              activePin === elem.pin_id && 'pin-active'
            } hover:cursor-pointer`}
          >
            <PinBody elem={elem} />
            {elem.username && <PinFooter elem={elem} />}
          </article>
        )}
      </section>
      {isCreateBoardModalOpen && elem.pin_id === pinId && (
        <CreateBoardModal pinBody={pinBody} pinId={pinId} />
      )}
      {isOpenReportModal && reportModalPinBody === elem.body && <ModalReport />}
    </>
  );
};
