'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Loader from '../interfaces/components/Basic/Loader';
import { useAppsStore } from '../infrastructure/stores/useAppStore';

export default function UserProfile() {
  const router = useRouter();
  const getDataUserLogged = useAppsStore((state) => state.getDataUserLogged);

  useEffect(() => {
    const openProfile = async () => {
      try {
        await getDataUserLogged();
        const username = useAppsStore.getState().userPublicData?.username;
        router.replace(username ? `/${encodeURIComponent(username)}` : '/');
      } catch {
        router.replace('/');
      }
    };
    openProfile();
  }, [getDataUserLogged, router]);

  return <section className='w-full flex justify-center'><Loader /></section>;
}
