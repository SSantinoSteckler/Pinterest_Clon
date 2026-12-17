import { useEffect } from 'react';
import { MobileControllerShareBtn } from './mobile-controller-btns/MobileControllerShareBtn';
import { MobileControllerShareWhatsappBtn } from './mobile-controller-btns/MobileControllerShareWhatsappBtn';
import { MobileControllerLikeBtn } from './mobile-controller-btns/MobileControllerLikeBtn';
import { MobileControllerSaveBtn } from './mobile-controller-btns/MobileControllerSaveBtn';
import { useAppsStore } from '../infrastructure/stores/useAppStore';
import { useGetButtonsTranslateAxis } from '../hooks/useGetButtonsTranslateAxis';
import { MobileControllerCenterCircle } from './mobile-controller-btns/MobileControllerCenterCircle';
import { useLockScroll } from '../hooks/useLockScroll';
import { MobileControllerFilter } from './MobileControllerFilter';
import { executeVibration } from '../libs/executeVibration';

export const MobileController = () => {
  const {
    mobilePinControllerRotation,
    setPinControllerButtonsTranslate,
    mobileSavePinControllerPosition,
    mobileSavePinControllerIsActive,
    closeMobilePinController,
  } = useAppsStore();

  useLockScroll();
  useGetButtonsTranslateAxis({
    rotation: mobilePinControllerRotation,
    setToStore: setPinControllerButtonsTranslate,
  });

  useEffect(() => {
    executeVibration();
  }, []);

  return (
    <>
      {mobileSavePinControllerIsActive && <MobileControllerFilter />}

      <div className='fixed inset-0 z-[90] pointer-events-none'>
        <article
          id='mobile-controller-article'
          className='p-2 w-[130px] h-[130px] rounded-full flex justify-center items-center absolute pointer-events-auto'
          style={{
            rotate: `${mobilePinControllerRotation}deg`,
            top: `${mobileSavePinControllerPosition.y - 130}px`,
            left: `${mobileSavePinControllerPosition.x - 65}px`,
          }}
          onClick={closeMobilePinController}
        >
          <MobileControllerCenterCircle />
          <article>
            <MobileControllerLikeBtn />
            <MobileControllerSaveBtn />
            <MobileControllerShareBtn />
            <MobileControllerShareWhatsappBtn />
          </article>
        </article>
      </div>
    </>
  );
};
