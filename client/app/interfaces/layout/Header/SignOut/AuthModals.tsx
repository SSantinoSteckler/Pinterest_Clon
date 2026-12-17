import { useEffect } from 'react';
import { useAppsStore } from '../../../../infrastructure/stores/useAppStore';
import LogInModal from './ModalLogin/LogInModal';
import RegisterModal from './ModalRegister/RegisterModal';
import GenderModal from './ModalGender/GenderModal';
import NationalityModal from './ModalNationality/NationalityModal';
import AvatarModal from './ModalAvatar/AvatarModal';

const AuthModals = () => {
  const isLoginModalOpen = useAppsStore((state) => state.isLoginModalOpen);
  const isRegisterModalOpen = useAppsStore((state) => state.isRegisterModalOpen);
  const isGenderModalOpen = useAppsStore((state) => state.isGenderModalOpen);
  const isNationalityModalOpen = useAppsStore((state) => state.isNationalityModalOpen);
  const isAvatarModalOpen = useAppsStore((state) => state.isAvatarModalOpen);
  const isOpen = isLoginModalOpen || isRegisterModalOpen || isGenderModalOpen ||
    isNationalityModalOpen || isAvatarModalOpen;

  useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.getPropertyValue('overflow');
    const previousPriority = document.body.style.getPropertyPriority('overflow');
    document.body.style.setProperty('overflow', 'hidden', 'important');
    return () => {
      if (previousOverflow) {
        document.body.style.setProperty('overflow', previousOverflow, previousPriority);
      } else {
        document.body.style.removeProperty('overflow');
      }
    };
  }, [isOpen]);

  return (
    <>
      {isLoginModalOpen && <LogInModal />}
      {isRegisterModalOpen && <RegisterModal />}
      {isGenderModalOpen && <GenderModal />}
      {isNationalityModalOpen && <NationalityModal />}
      {isAvatarModalOpen && <AvatarModal />}
    </>
  );
};

export default AuthModals;
