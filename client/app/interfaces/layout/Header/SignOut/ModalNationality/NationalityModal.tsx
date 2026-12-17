import AuthModalFrame from '../AuthModalFrame';
import SelectCountry from './SelectCountry';
import SelectLanguage from './SelectLanguage';
import ButtonStyled from '../../../../components/Basic/ButtonStyled';
import ButtonReverse from './ButtonReverse';
import { useAppsStore } from '../../../../../infrastructure/stores/useAppStore';

const NationalityModal = () => {
  const openAvatarModal = useAppsStore((state) => state.openAvatarModal);
  const { t } = useAppsStore();
  const handleClick = () => {
    openAvatarModal();
  };

  return (
    <AuthModalFrame label='Seleccionar país e idioma' className='max-w-[425px] flex flex-col items-center'>
        <div className='text-black text-center max-w-[380px] dark:text-white flex flex-col'>
          <ButtonReverse />
          <h3 className='font-bold text-2xl'>
            {t?.auth.register['page-lang'].title ||
              '¿Cuál es tu idioma y donde vives?'}
          </h3>
          <p className='text-[15px] mt-2 dark:text-white'>
            {t?.auth.register['page-lang'].subtitle ||
              'Esto nos ayuda a encontrar contenido mas relevante para ti. No mostraremos esto en tu perfil.'}
          </p>
          <div className='mt-5 mb-6'>
            <SelectCountry />
            <SelectLanguage />
          </div>
          <ButtonStyled
            className='bg-redPinterestBg w-full text-white hover:bg-red-800'
            disabled={false}
            handleClick={handleClick}
          >
            {t?.auth.register['page-lang'].button || 'Siguiente'}
          </ButtonStyled>
        </div>
    </AuthModalFrame>
  );
};

export default NationalityModal;
