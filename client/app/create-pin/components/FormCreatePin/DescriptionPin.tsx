import {
  FieldValues,
  UseFormRegister,
  FieldErrors,
  UseFormWatch,
} from 'react-hook-form';
import ErrorStyled from '../../../interfaces/components/Basic/ErrorStyled';
import { useAppsStore } from '../../../infrastructure/stores/useAppStore';
import { useEffect } from 'react';

interface DescriptionPinInterface {
  register: UseFormRegister<FieldValues>;
  errors: FieldErrors<FieldValues>;
  watch: UseFormWatch<FieldValues>;
}

const DescriptionPin = ({
  register,
  errors,
  watch,
}: DescriptionPinInterface) => {
  const { updateStateCreatePin, dataCreatePin, t } =
    useAppsStore();
  const descriptionRef = watch('description');

  useEffect(() => {
    if (
      descriptionRef !== undefined &&
      dataCreatePin.description !== descriptionRef
    ) {
      updateStateCreatePin('description', descriptionRef);
    }
  }, [descriptionRef, updateStateCreatePin]);

  return (
    <div>
      <label
        htmlFor='description'
        className='text-[12px] px-1 dark:text-white'
      >
        {t?.['create-pin'].form.description.label || 'Descripción'}
      </label>
      <textarea
        value={dataCreatePin.description}
        className='w-full rounded-[13px] py-2 px-3 h-[130px] border-gray-300 border text-base md:text-sm outline-outline-search resize-none'
        placeholder={
          t?.['create-pin'].form.description.placeholder ||
          'Agregar una descripción detallada'
        }
        id='description'
        {...register('description')}
      ></textarea>
      {errors.description && (
        <ErrorStyled>{errors.description.message as string}</ErrorStyled>
      )}
    </div>
  );
};

export default DescriptionPin;
