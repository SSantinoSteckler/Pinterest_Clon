import ButtonStyled from '../../../components/Basic/ButtonStyled';
import { useAppsStore } from '../../../../infrastructure/stores/useAppStore';

const StartRegister = () => {
  const {
    openRegisterModal,
    t,
  } = useAppsStore();

  return (
    <div>
      <ButtonStyled
        className={
          'bg-redPinterestBg text-white font-semibold  hover:bg-red-700 py-[11px]'
        }
        handleClick={openRegisterModal}
      >
        {t?.header.buttons.register || 'Registrate'}
      </ButtonStyled>
    </div>
  );
};

export default StartRegister;
