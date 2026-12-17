import ButtonStyled from '../../../components/Basic/ButtonStyled';
import { useAppsStore } from '../../../../infrastructure/stores/useAppStore';

const StartLog = () => {
  const { openLoginModal, t } = useAppsStore();

  return (
    <>
      <ButtonStyled
        handleClick={openLoginModal}
        className={
          'bg-buttonGreyBg text-black font-semibold py-[11px] hover:bg-gray-300'
        }
      >
        {t?.header.buttons.login || 'Iniciar sesión'}
      </ButtonStyled>
    </>
  );
};

export default StartLog;
