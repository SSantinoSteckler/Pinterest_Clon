import React from 'react';
import EyeIcon from '../icons/EyeIcon';
import EyesCloseIcon from '../icons/EyesCloseIcon';

interface EyePaswwordStyledInterface {
  togglePasswordVisibility?: (
    event: React.MouseEvent<HTMLButtonElement>
  ) => void;
  showPassword: boolean;
  classname: string;
}

const EyePasswordStyled = ({
  togglePasswordVisibility,
  showPassword,
  classname,
}: EyePaswwordStyledInterface) => {
  return (
    <button
      type='button'
      onClick={togglePasswordVisibility}
      aria-label={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
      className={`absolute flex h-9 w-9 items-center justify-center rounded-full ${classname}`}
    >
      {showPassword ? <EyeIcon /> : <EyesCloseIcon />}
    </button>
  );
};

export default EyePasswordStyled;
