import { useAppsStore } from '../../../infrastructure/stores/useAppStore';
import InputLabelStyled from '../../../interfaces/components/Basic/InputLabelStyled';
import { useEffect } from 'react';
import {
  FieldValues,
  UseFormRegister,
  FieldErrors,
  UseFormWatch,
} from 'react-hook-form';

interface TitlePinInterface {
  register: UseFormRegister<FieldValues>;
  errors: FieldErrors<FieldValues>;
  watch: UseFormWatch<FieldValues>;
}

const TitlePin = ({ register, errors, watch }: TitlePinInterface) => {
  const { dataCreatePin, updateStateCreatePin, t } =
    useAppsStore();
  const titleRef = watch('title');

  useEffect(() => {
    if (titleRef !== undefined && dataCreatePin.title !== titleRef) {
      updateStateCreatePin('title', titleRef);
    }
  }, [titleRef, updateStateCreatePin]);

  return (
    <InputLabelStyled
      value={dataCreatePin.title}
      register={register}
      errors={errors.title}
      type='text'
      infoName='title'
      textLabel={t?.['create-pin'].form.title.label || 'Título'}
      id='title'
      placeHolder={
        t?.['create-pin'].form.title.placeholder || 'Agregar un título'
      }
      className='w-full rounded-[13px] py-2 px-3 border-gray-300 border text-base md:text-sm'
    />
  );
};

export default TitlePin;
