import { useAppsStore } from '../../../../../infrastructure/stores/useAppStore';
import Link from 'next/link';

const PasswordLose = () => {
  const { t } = useAppsStore();
  const closeBothModal = useAppsStore((state) => state.closeBothModal);

  return (
    <Link href='/request-password-reset' onClick={closeBothModal} className='text-[12px] text-nowrap text-black pr-20 hover:underline mt-2 dark:text-white'>
      {t?.auth.login.password.forgot || '¿Olvidaste tu contraseña?'}
    </Link>
  );
};

export default PasswordLose;
