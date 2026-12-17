import { RefObject } from 'react';
import ModalStyled from '../interfaces/components/Basic/ModalStyled';
import { ShareComponent } from '../components/Basic/ShareComponent';

interface ModalShareAccountInterface {
  modalRef: RefObject<HTMLDivElement>;
  dataShare: string;
  classProps?: string;
  inFlow?: boolean;
}

const ModalShareAccount = ({
  modalRef,
  dataShare,
  classProps,
  inFlow = false,
}: ModalShareAccountInterface) => {
  if (inFlow) {
    return (
      <div
        ref={modalRef}
        className='w-[calc(100%-2rem)] max-w-[390px] rounded-xl bg-white px-4 py-5 shadow-uniform dark:bg-gray-800'
      >
        <ShareComponent data={dataShare} />
      </div>
    );
  }

  return (
    <ModalStyled
      modalRef={modalRef}
      classProps={`fixed min-h-[230px] sm:max-w-[390px] py-5 px-4 rounded-xl  ${classProps}`}
    >
      <ShareComponent data={dataShare} />
    </ModalStyled>
  );
};

export default ModalShareAccount;
