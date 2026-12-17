import { useEffect, useRef } from 'react';
import { FaHeart, FaRegHeart } from 'react-icons/fa';
import { MobileControllerBtn } from '../MobileControllerBtn';
import { useAppsStore } from '../../infrastructure/stores/useAppStore';

export const MobileControllerLikeBtn = () => {
  const likingRef = useRef(false);
  const {
    mobilePinControllerRotation,
    mobilePinControllerButtonsTranslate,
    closeMobilePinController,
    postLikeOrUnlike,
    mobileControllerPinID,
    pinLikeStatusById,
    loadPinLikeStatus,
    isAuth,
    openRegisterModal,
  } = useAppsStore();
  const { like } = mobilePinControllerButtonsTranslate;
  const alreadyLiked = pinLikeStatusById[mobileControllerPinID] ?? false;

  useEffect(() => {
    if (isAuth && mobileControllerPinID) {
      void loadPinLikeStatus(mobileControllerPinID).catch(console.error);
    }
  }, [isAuth, mobileControllerPinID, loadPinLikeStatus]);

  const handleBtnPress = async () => {
    if (!isAuth) {
      closeMobilePinController();
      openRegisterModal();
      return;
    }
    if (likingRef.current) return;
    likingRef.current = true;
    try {
      await postLikeOrUnlike(mobileControllerPinID);
    } catch (error) {
      console.error('No se pudo actualizar el me gusta del pin:', error);
    } finally {
      likingRef.current = false;
    }
  };

  return (
    <MobileControllerBtn
      rotation={mobilePinControllerRotation}
      className=' absolute top-2 -left-3'
      id='controller-like-btn'
      hoverColor='#f1f1f1'
      active={alreadyLiked}
      onHoverTranslateX={like.x}
      onHoverTranslateY={like.y}
      handleClick={handleBtnPress}
    >
      {alreadyLiked ? (
        <FaHeart
          size={14}
          className='pointer-events-none fill-white'
        />
      ) : (
        <FaRegHeart
          size={14}
          className='pointer-events-none fill-black'
        />
      )}
    </MobileControllerBtn>
  );
};
