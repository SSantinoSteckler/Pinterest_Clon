'use client';
import { useAppsStore } from '../../../../infrastructure/stores/useAppStore';
import { useRouter } from 'next/navigation';
import { FaRightFromBracket } from 'react-icons/fa6';

const LogOutButton = ({ compact = false }: { compact?: boolean }) => {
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
      aria-label={compact ? t?.header.modal.logout || 'Salir' : undefined}
      className={compact
        ? 'flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-black hover:bg-gray-200 dark:text-white dark:hover:bg-gray-800'
        : 'flex p-1 px-2 hover:bg-gray-200 dark:hover:bg-gray-900 rounded-lg mb-2 font-semibold'}
      onClick={handleLogOut}
    >
      {compact ? <FaRightFromBracket size={20} /> : <span>{t?.header.modal.logout || 'Salir'}</span>}
    </button>
  );
};

export default LogOutButton;
