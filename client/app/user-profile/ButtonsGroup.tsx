'use client';

import { useRef } from 'react';
import useCloseModal from '../hooks/useCloseModal';
import { useAppsStore } from '../infrastructure/stores/useAppStore';
import ButtonStyled from '../interfaces/components/Basic/ButtonStyled';
import Link from 'next/link';
import ModalShareAccount from './ModalShareAccount';
import LogOutButton from '../interfaces/layout/Header/LogIn/LogOutButton';

interface ButtonGroupInterface {
  username: string;
}

const ButtonsGroup = ({ username }: ButtonGroupInterface) => {
  const { openDownloadAccountModal, isDownloadAccountOpen, t } = useAppsStore();

  const buttonRef = useRef(null);

  const { modalRef } = useCloseModal({
    setModal: openDownloadAccountModal,
    buttonRef,
  });

  return (
    <div className='mt-4 flex w-full flex-col items-center gap-3'>
      <div className='flex flex-row gap-2'>
        <ButtonStyled
          type='button'
          className={`font-semibold py-[12px] relative transition-colors ${
            isDownloadAccountOpen
              ? 'bg-black text-white'
              : 'bg-buttonGreyBg text-black hover:bg-gray-300'
          }`}
          handleClick={openDownloadAccountModal}
          btnRef={buttonRef}
        >
          {t?.user.buttons.share || 'Compartir'}
        </ButtonStyled>

        <Link href='/edit-user'>
          <ButtonStyled
            type='button'
            className='bg-buttonGreyBg font-semibold py-[12px] hover:bg-gray-300'
          >
            {t?.user.buttons.edit || 'Editar perfil'}
          </ButtonStyled>
        </Link>
      </div>
      {isDownloadAccountOpen && (
        <ModalShareAccount
          inFlow
          modalRef={modalRef}
          dataShare={username}
        />
      )}
      <div className='md:hidden'>
        <LogOutButton profile />
      </div>
    </div>
  );
};

export default ButtonsGroup;
