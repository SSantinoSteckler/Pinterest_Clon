import { useDynamicModalPosition } from '../../hooks/useDynamicModalPosition';
import Modal from './Modal';
import { createPortal } from 'react-dom';

interface Props {
  padding?: number;
  children?: React.ReactNode;
  className?: string;
  width: number;
  height: number;
  btnRef: React.RefObject<HTMLButtonElement>;
  dynamicModalIsOpen: boolean;
  closeDynamicModal: () => void;
}

export const DynamicModal = ({
  padding = 8,
  children,
  className,
  width,
  height,
  btnRef,
  dynamicModalIsOpen,
  closeDynamicModal,
}: Props) => {
  const { x, y, ready } = useDynamicModalPosition({
    btnRef,
    padding,
    modalWidth: width,
    modalHeight: height,
  });

  if (typeof document === 'undefined') return null;

  return createPortal(
    <Modal
      props={{
        isModalOpen: dynamicModalIsOpen,
        setModal: closeDynamicModal,
        className: `fixed ${className} ${
          ready ? 'visible' : 'invisible'
        }`,
        buttonRef: btnRef,
        styles: {
          maxHeight: height,
          maxWidth: width,
          left: x,
          top: y,
        },
      }}
    >
      {children}
    </Modal>,
    document.body
  );
};
