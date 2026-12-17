import AuthModalFrame from '../AuthModalFrame';
import TextLogo from '../BothModals/TextLogo';
import CloseX from '../BothModals/CloseX';
import { useAppsStore } from '../../../../../infrastructure/stores/useAppStore';
import FormLogin from './formLogin/FormLogin';
import ButtonInverse from '../BothModals/ButtonInverse';
import InfoModalLogin from '../BothModals/InfoModal';

export const LogInModal = () => {
  const { openRegisterModal, closeBothModal, t } = useAppsStore();

  return (
    <AuthModalFrame label='Iniciar sesión' onDismiss={closeBothModal} className='max-w-[395px] flex flex-col items-center'>
        <CloseX />
        <TextLogo>
          {t?.auth.login.title || 'Inicia sesión para ver más'}
        </TextLogo>
        <FormLogin />
        <InfoModalLogin />
        <ButtonInverse openModal={openRegisterModal}>
          {t?.auth.login['go-to-register'] ||
            '¿Aún no estás en Pinterest? Regístrate'}
        </ButtonInverse>
    </AuthModalFrame>
  );
};

export default LogInModal;
