import { useEffect, useRef, Dispatch, SetStateAction } from 'react';

interface UseCloseModalType {
  setModal: Dispatch<SetStateAction<boolean>>;
  buttonRef?: React.RefObject<HTMLButtonElement>;
  inputRef?: React.RefObject<HTMLInputElement>;
}

const useCloseModal = ({ setModal, buttonRef, inputRef }: UseCloseModalType) => {
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      if (
        modalRef.current &&
        !modalRef.current.contains(target) &&
        !buttonRef?.current?.contains(target) &&
        !inputRef?.current?.contains(target)
      ) {
        setModal(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [setModal, buttonRef, inputRef]);

  return {
    modalRef,
  };
};

export default useCloseModal;
