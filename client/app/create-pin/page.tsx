'use client';
import Loader from '../interfaces/components/Basic/Loader';
import { useState, useEffect } from 'react';
import AsideCreateClose from './components/AsideCreateOpen/AsideCreateOpen';
import AsideCreateOpen from './components/AsideCreateClose';
import FormCreatePin from './components/FormCreatePin/FormCreatePin';
import { useAppsStore } from '../infrastructure/stores/useAppStore';
import { useRouter } from 'next/navigation';
import useFormHook from '../interfaces/hooks/useFormHook';
import { CreatePinFormSchema } from '../infrastructure/schemas/validation-form';
import ArrowCreatRightIcon from '../interfaces/components/icons/ArrowCreatRightIcon';

const CreatePin = () => {
  const [loading, setLoading] = useState(true);
  const [isOpen, setIsOpen] = useState(false);
  const { isAuth, getDataUserLogged } = useAppsStore();
  const router = useRouter();

  const {
    register,
    errors,
    handleSubmit,
    clearErrors,
    isValid,
    watch,
    getValues,
    setValue,
    reset,
  } = useFormHook({
    event: 'onSubmit',
    schema: CreatePinFormSchema,
  });

  useEffect(() => {
    const loadUserData = async () => {
      try {
        await getDataUserLogged();
      } finally {
        setLoading(false);
      }
    };

    loadUserData();
  }, [getDataUserLogged]);

  useEffect(() => {
    if (!loading) {
      if (!isAuth) {
        router.push('/');
      }
    }
  }, [isAuth, loading, router]);

  const handleClick = () => {
    setIsOpen(!isOpen);
  };

  if (loading) {
    return (
      <section className='w-full flex justify-center'>
        <Loader />
      </section>
    );
  }

  return (
    <section className='w-full min-w-0 border-t border-gray-300 flex min-h-[calc(100dvh-64px)] flex-row'>
      {isOpen ? (
        <AsideCreateClose
          handleClick={handleClick}
          clearErrors={clearErrors}
          reset={reset}
          onClick={handleClick}
        />
      ) : (
        <AsideCreateOpen handleClick={handleClick} clearErrors={clearErrors} />
      )}

      <div className={`w-full ${isOpen ? 'aside-is-open' : ''}`}>
        <FormCreatePin
          register={register}
          errors={errors}
          handleSubmit={handleSubmit}
          clearErrors={clearErrors}
          isValid={isValid}
          watch={watch}
          getValues={getValues}
          setValue={setValue}
          reset={reset}
          onClick={handleClick}
        />
      </div>
    </section>
  );
};

export default CreatePin;
