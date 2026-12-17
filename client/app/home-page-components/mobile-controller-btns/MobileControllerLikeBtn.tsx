import { useEffect, useRef, useState } from 'react';
import { FaHeart, FaRegHeart } from 'react-icons/fa';
import { MobileControllerBtn } from '../MobileControllerBtn';
import { useAppsStore } from '../../infrastructure/stores/useAppStore';

export const MobileControllerLikeBtn = () => {
  const [shareColor, setShareColor] = useState('#000000');
  const [isHovered, setIsHovered] = useState(false);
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
      setIconColor={setShareColor}
      id='controller-like-btn'
      hoverColor='#e60023'
      onHoverTranslateX={like.x}
      onHoverTranslateY={like.y}
      setIsHovered={setIsHovered}
      handleClick={handleBtnPress}
    >
      {alreadyLiked || isHovered ? (
        <FaHeart
          size={14}
          className='group-hover:fill-white pointer-events-none transition-transform duration-300'
          style={{
            fill: isHovered ? shareColor : '#e60023',
          }}
        />
      ) : (
        <FaRegHeart
          size={14}
          className='group-hover:fill-white pointer-events-none transition-transform duration-300'
          style={{
            fill: shareColor,
          }}
        />
      )}
    </MobileControllerBtn>
  );
};
