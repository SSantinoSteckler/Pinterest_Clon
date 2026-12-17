import { useAppsStore } from '../infrastructure/stores/useAppStore';
import DownloadIcon from '../interfaces/components/icons/DownloadIcon';
import useCloseModal from '../hooks/useCloseModal';
import ModalShareAccount from '../user-profile/ModalShareAccount';
import { RefObject, useRef } from 'react';

interface DownloadShareInterface {
  classProps?: string;
  dataShare: string;
  hideModal?: boolean;
  buttonRef?: RefObject<HTMLButtonElement>;
}

const DownloadShare = ({ classProps, dataShare, hideModal = false, buttonRef }: DownloadShareInterface) => {
  const {
    openDownloadAccountModal,
    isDownloadAccountOpen,
    openRegisterModal,
    isAuth,
  } = useAppsStore();
  const internalButtonRef = useRef<HTMLButtonElement>(null);
  const { modalRef } = useCloseModal({
    setModal: openDownloadAccountModal,
    buttonRef: buttonRef ?? internalButtonRef,
  });

  const handleClick = () => {
    if (!isAuth) {
      openRegisterModal();
      return;
    }
    openDownloadAccountModal();
  };

  return (
    <div className='relative inline-block'>
      <button
        type='button'
        ref={buttonRef ?? internalButtonRef}
        className={`${classProps} rounded-full cursor-pointer transition-colors duration-300 dark:bg-gray-400 ${
          isDownloadAccountOpen
            ? 'bg-black hover:bg-black'
            : 'hover:bg-gray-200'
        }`}
        onClick={handleClick}
      >
        <DownloadIcon isDownloadAccountOpen={isDownloadAccountOpen} />
      </button>
      {isDownloadAccountOpen && !hideModal && (
        <div className='absolute top-full mt-2 w-full min-w-[310px] left-11 transform -translate-x-[11%] sm:-translate-x-[30%]'>
          <ModalShareAccount
            classProps='w-full'
            modalRef={modalRef}
            dataShare={dataShare}
          />
        </div>
      )}
    </div>
  );
};

export default DownloadShare;
