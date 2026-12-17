import { useAppsStore } from '../../../infrastructure/stores/useAppStore';
import InputLabelStyled from '../../../interfaces/components/Basic/InputLabelStyled';
import { useEffect } from 'react';
import {
  FieldValues,
  UseFormRegister,
  FieldErrors,
  UseFormWatch,
  UseFormSetValue,
} from 'react-hook-form';

interface ImagePreviewInterface {
  register: UseFormRegister<FieldValues>;
  errors: FieldErrors<FieldValues>;
  watch: UseFormWatch<FieldValues>;
  setValue: UseFormSetValue<FieldValues>;
}

const UrlPin = ({ register, errors, watch }: ImagePreviewInterface) => {
  const { updateStateCreatePin, dataCreatePin, t } =
    useAppsStore();

  const urlRef = watch('url');

  useEffect(() => {
    if (urlRef !== undefined && dataCreatePin.url !== urlRef) {
      updateStateCreatePin('url', urlRef);
    }
  }, [urlRef, updateStateCreatePin]);

  return (
    <InputLabelStyled
      value={dataCreatePin.url}
      register={register}
      errors={errors.url}
      type='text'
      infoName='url'
      textLabel={t?.['create-pin'].form.link.label || 'Enlace'}
      placeHolder={
        t?.['create-pin'].form.link.placeholder || 'Agrega un enlace'
      }
      className='w-full rounded-[13px] py-2 px-3 border-gray-300 border text-base md:text-sm'
    />
  );
};

export default UrlPin;
