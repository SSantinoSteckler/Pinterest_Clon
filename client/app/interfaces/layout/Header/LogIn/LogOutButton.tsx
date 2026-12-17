'use client';
import { useAppsStore } from '../../../../infrastructure/stores/useAppStore';
import { useRouter } from 'next/navigation';
import { FaRightFromBracket } from 'react-icons/fa6';

const LogOutButton = ({ profile = false }: { profile?: boolean }) => {
  const router = useRouter();
  const { postDataLogOut, t } = useAppsStore();

  const handleLogOut = async () => {
    try {
      await postDataLogOut();

      router.replace('/');
      window.history.pushState(null, '', '/');
      window.location.reload();
    } catch (error) {
      console.error('Error al cerrar sesión:', error);
    }
  };

  return (
    <button
      type='button'
      className={profile
        ? 'flex min-h-11 items-center justify-center gap-2 rounded-full bg-buttonGreyBg px-5 font-semibold text-black hover:bg-gray-300 dark:bg-gray-700 dark:text-white dark:hover:bg-gray-600'
        : 'flex p-1 px-2 hover:bg-gray-200 dark:hover:bg-gray-900 rounded-lg mb-2 font-semibold'}
      onClick={handleLogOut}
    >
      {profile && <FaRightFromBracket size={17} aria-hidden='true' />}
      <span>{t?.header.modal.logout || 'Salir'}</span>
    </button>
  );
};

export default LogOutButton;
