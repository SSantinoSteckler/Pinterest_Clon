import AuthModalFrame from '../AuthModalFrame';
import FormAvatar from './formAvatar/FormAvatar';
import { useAppsStore } from '../../../../../infrastructure/stores/useAppStore';

const AvatarModal = () => {
  const { t } = useAppsStore();

  return (
    <AuthModalFrame label='Crear perfil' className='max-w-[425px] flex flex-col items-center gap-6'>
        <div className='flex flex-col items-center '>
          <p className='text-center text-2xl text-black font-bold m-2 dark:text-white'>
            {t?.auth.register['page-avatar'].title || 'Foto Avatar'}
          </p>
          <FormAvatar />
        </div>
    </AuthModalFrame>
  );
};

export default AvatarModal;
