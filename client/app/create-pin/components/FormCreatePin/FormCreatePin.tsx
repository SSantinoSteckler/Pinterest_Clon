import ImagePin from './ImagePin';
import TitlePin from './TitlePin';
import DescriptionPin from './DescriptionPin';
import UrlPin from './UrlPin';
import PlusOptions from './PlusOptions';
import CategoryPin from './CategoryPin/CategoryPin';
import AltTextPin from './AltTextPin';
import {
  FieldValues,
  UseFormGetValues,
  UseFormHandleSubmit,
  UseFormClearErrors,
  UseFormWatch,
  FieldErrors,
  UseFormSetValue,
  UseFormRegister,
  UseFormReset,
} from 'react-hook-form';
import ButtonsRender from './ButtonsRender';
import useFormCreatePin from './useFormCreatePin';

interface FormCreatePinInterface {
  register: UseFormRegister<FieldValues>;
  isValid: boolean;
  getValues: UseFormGetValues<FieldValues>;
  setValue: UseFormSetValue<FieldValues>;
  errors: FieldErrors<FieldValues>;
  watch: UseFormWatch<FieldValues>;
  clearErrors: UseFormClearErrors<FieldValues>;
  handleSubmit: UseFormHandleSubmit<FieldValues>;
  reset: UseFormReset<FieldValues>;
  onClick: () => void;
}

const FormCreatePin = ({
  register,
  isValid,
  getValues,
  setValue,
  errors,
  watch,
  clearErrors,
  handleSubmit,
  reset,
  onClick,
}: FormCreatePinInterface) => {
  const { handleClickEdit, onSubmit, isValuesEqual, savePin } =
    useFormCreatePin({ watch, isValid, reset, clearErrors });

  return (
    <form className='w-full min-w-0'>
      <ButtonsRender
        handleClickEdit={handleClickEdit}
        handleSubmit={handleSubmit}
        onSubmit={onSubmit}
        isValid={isValid}
        isValuesEqual={isValuesEqual}
        savePin={savePin}
        handleClickAside={onClick}
      />
      <div className='flex w-full min-w-0 justify-center px-3 pt-4 pb-28 md:p-6'>
        <div className='flex w-full max-w-[900px] min-w-0 flex-col items-center gap-6 xl:flex-row xl:items-start xl:justify-center xl:gap-8'>
          <ImagePin register={register} clearErrors={clearErrors} />
          <div className='flex w-full min-w-0 max-w-[480px] flex-col gap-3 px-1'>
            <AltTextPin
              getValues={getValues}
              register={register}
              errors={errors}
              watch={watch}
              setValue={setValue}
            />
            <TitlePin register={register} errors={errors} watch={watch} />
            <DescriptionPin register={register} errors={errors} watch={watch} />
            <UrlPin
              register={register}
              errors={errors}
              watch={watch}
              setValue={setValue}
            />
            <CategoryPin
              register={register}
              errors={errors}
              watch={watch}
              getValues={getValues}
              setValue={setValue}
            />
            <PlusOptions register={register} />
          </div>
        </div>
      </div>
    </form>
  );
};

export default FormCreatePin;
