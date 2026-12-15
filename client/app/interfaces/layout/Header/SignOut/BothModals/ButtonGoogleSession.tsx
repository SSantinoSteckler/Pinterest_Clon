import { FcGoogle } from 'react-icons/fc';
import { useAppsStore } from '../../../../../infrastructure/stores/useAppStore';

const ButtonGoogleSession = ({ mode }: { mode: 'login' | 'register' }) => {
  const userLang = useAppsStore((state) => state.userLang);
  const labels = {
    es: mode === 'login' ? 'Iniciar sesión con Google' : 'Registrarse con Google',
    en: mode === 'login' ? 'Sign in with Google' : 'Sign up with Google',
    pt: mode === 'login' ? 'Entrar com Google' : 'Criar conta com Google',
  };

  return (
    <a
      href='/pinterest-clon-api/auth/google'
      className='flex items-center justify-center w-full px-4 py-2 border border-gray-300 rounded-[23px] shadow-sm bg-white hover:bg-gray-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-redPinterestBg'
    >
      <FcGoogle className='w-6 h-6 mr-2' />
      <span className='text-gray-700 font-medium text-sm'>{labels[userLang] || labels.en}</span>
    </a>
  );
};

export default ButtonGoogleSession;
