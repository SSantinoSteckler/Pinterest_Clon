import Modal from '../../components/Basic/Modal';
import useCloseModal from '../../hooks/useCloseModal';
import { useLockScroll } from '../../hooks/useLockScroll';
import { useAppsStore } from '../../infrastructure/stores/useAppStore';
import ButtonStyled from '../../interfaces/components/Basic/ButtonStyled';
import { RefObject, useEffect, useState } from 'react';
import { createPortal } from 'react-dom';

interface ModalReportInterface {
  btnRefReportModal?: RefObject<HTMLButtonElement>;
}

const ModalReport = ({ btnRefReportModal }: ModalReportInterface) => {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const {
    openReportModal,
    isOpenReportModal,
    t,
    isThreePointsAccountOpen,
    openThreePointsAcountModal,
    reportType,
    setToastNotification,
    closeReportModal,
  } = useAppsStore();
  const confirmReport = () => {
    openReportModal(reportType);
    setToastNotification({
      status: 'success',
      type: reportType,
      action: 'report',
    });
    if (isThreePointsAccountOpen) openThreePointsAcountModal();
  };

  useLockScroll();

  const cancelReport = () => {
    if (isThreePointsAccountOpen) openThreePointsAcountModal();

    closeReportModal();
  };

  if (!mounted) return null;

  return createPortal(
    <div className='fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[100] p-2'>
      <Modal
        props={{
          isModalOpen: isOpenReportModal,
          setModal: openReportModal,
          buttonRef: btnRefReportModal,
          styles: {
            position: 'relative',
            zIndex: 90,
          },
          className: 'bg-white rounded-lg shadow-lg p-4 ',
        }}
      >
        <div className='w-full text-center'>
          <p className='mb-4'>
            {t?.report.message.pt1 ||
              '¿Estás seguro que quieres reportar este '}
            {t?.report.message.type[`${reportType}`] || reportType}
            {t?.report.message.pt2 ||
              '? Un administrador se encargará de analizarlo.'}
          </p>
          <div className='flex justify-center gap-4'>
            <ButtonStyled
              className='bg-redPinterestBg text-white px-4 py-2 rounded-3xl font-semibold'
              handleClick={confirmReport}
            >
              {t?.report.buttons.confirm || 'Confirmar'}
            </ButtonStyled>
            <ButtonStyled
              className='bg-gray-300 text-black px-4 py-2 rounded-3xl font-semibold'
              handleClick={cancelReport}
            >
              {t?.report.buttons.cancel || 'Cancelar'}
            </ButtonStyled>
          </div>
        </div>
      </Modal>
    </div>,
    document.body
  );
};

export default ModalReport;
