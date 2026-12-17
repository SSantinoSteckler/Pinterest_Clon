import ArrowCreateCloseOptions from '../../../interfaces/components/icons/ArrowCreateCloseOptions';
import ArrowCreatePlusOptions from '../../../interfaces/components/icons/ArrowCreatePlusOptions';
import { useState } from 'react';
import { FieldValues, UseFormRegister } from 'react-hook-form';
import SwitchPinAdultContent from './SwitchPinAdultContent';
import { useAppsStore } from '../../../infrastructure/stores/useAppStore';

interface PlusOptionsInterface {
  register: UseFormRegister<FieldValues>;
}

const PlusOptions = ({ register }: PlusOptionsInterface) => {
  const { t } = useAppsStore();
  const [openOptions, setOpenOptions] = useState(false);

  return (
    <div>
      <button
        type='button'
        aria-expanded={openOptions}
        onClick={() => setOpenOptions((open) => !open)}
        className='flex min-h-11 items-center gap-2 mt-2 px-2 text-[14px] font-semibold dark:text-white'
      >
        {t?.['create-pin'].form['more-options'].title || 'Más opciones'}
        {openOptions ? <ArrowCreatePlusOptions /> : <ArrowCreateCloseOptions />}
      </button>
      {openOptions && <SwitchPinAdultContent register={register} />}
    </div>
  );
};

export default PlusOptions;
