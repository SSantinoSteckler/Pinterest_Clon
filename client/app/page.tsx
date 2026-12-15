'use client';
import { useEffect, useState } from 'react';
import { useAppsStore } from './infrastructure/stores/useAppStore';
import { Pin } from './home-page-components/Pin';
import Loader from './interfaces/components/Basic/Loader';
import useInfiniteScroll from './interfaces/hooks/useInfiniteScroll';
import useSearchHome from './interfaces/hooks/useSearchHome';
import Masonry from './interfaces/components/Basic/Masonry';

export default function Home() {
  const [isLoading, setIsLoading] = useState(() => useAppsStore.getState().homePins.length === 0);
  const [loadError, setLoadError] = useState(false);

  const {
    t,
    homePins,
    getHomePins,
    updateDataSearch,
  } = useAppsStore();

  const { handleSearchHome } = useSearchHome({ getHomePins: getHomePins });

  const { handleScroll } = useInfiniteScroll();

  useEffect(() => {
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  useEffect(() => {
    updateDataSearch('filterState', 'pines');
    localStorage.removeItem('valueFilter');
  }, []);

  const loadPins = async () => {
    try {
      await handleSearchHome();
      setLoadError(false);
    } catch (error) {
      console.error(error);
      setLoadError(true);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    void loadPins();
  }, []);

  const retryLoad = () => {
    setIsLoading(true);
    void loadPins();
  };

  if (isLoading) {
    return (
      <section className='w-full flex justify-center items-center flex-col my-[20px]  '>
        <div className=' max-w-[400px] flex justify-center flex-col items-center dark:text-white'>
          <Loader />
          <p className='text-center font-bold text-2xl   mt-2'>
            {t?.loading ||
              '¡Estamos agregando nuevas ideas a tu feed de inicio!'}
          </p>
        </div>
      </section>
    );
  }

  if (loadError && homePins.length === 0) {
    return (
      <section role='alert' className='w-full flex flex-col items-center justify-center gap-4 p-8 text-center text-gray-900 dark:text-white'>
        <p>No pudimos cargar los pines. Intentá de nuevo.</p>
        <button type='button' onClick={retryLoad} className='rounded-full bg-redPinterestBg px-5 py-2 font-semibold text-white'>Reintentar</button>
      </section>
    );
  }

  return (
    <Masonry>
      {homePins.map((elem) => (
        <Pin elem={elem} key={elem.pin_id} />
      ))}
    </Masonry>
  );
}
