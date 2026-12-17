import AuthModalFrame from '../AuthModalFrame';
import TextLogo from '../BothModals/TextLogo';
import CloseX from '../BothModals/CloseX';
import { useAppsStore } from '../../../../../infrastructure/stores/useAppStore';
import FormRegister from './formRegister/FormRegister';
import InfoModalLogin from '../BothModals/InfoModal';
import ButtonInverse from '../BothModals/ButtonInverse';

export const RegisterModal = () => {
  const closeBothModal = useAppsStore((state) => state.closeBothModal);
  const openLoginModal = useAppsStore((state) => state.openLoginModal);
  const { t } = useAppsStore();

  return (
    <AuthModalFrame label='Registrarse' onDismiss={closeBothModal} className='max-w-[395px] flex flex-col items-center'>
        <CloseX />
        <TextLogo>
          {t?.auth.register['page-session'].title ||
            'Acceso gratuito e ilimitado a las mejores ideas del mundo'}
        </TextLogo>
        <p className='text-black text-[13px] mt-[-9px] mb-2 dark:text-white'>
          {t?.auth.register['page-session'].subtitle ||
            'Regístrate para ver más'}
        </p>
        <FormRegister />
        <InfoModalLogin />
        <ButtonInverse openModal={openLoginModal}>
          {' '}
          {t?.auth.register['page-session']['go-to-login'] ||
            'Ya eres miembro? Iniciar sesión'}
        </ButtonInverse>
    </AuthModalFrame>
  );
};

export default RegisterModal;
