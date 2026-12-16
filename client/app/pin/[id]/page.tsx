'use client';
import { useAppsStore } from '../../infrastructure/stores/useAppStore';
import { useEffect, useLayoutEffect, useState, useCallback, useRef } from 'react';
import ButtonStyled from '../../interfaces/components/Basic/ButtonStyled';
import PinCard from './PinCard';
import Loader from '../../interfaces/components/Basic/Loader';
import { useRouter } from 'next/navigation';
import ArrowTwoLeftIcon from '../../interfaces/components/icons/ArrowTwoLeftIcon';
import { Pin } from '../../home-page-components/Pin';
import Masonry from '../../interfaces/components/Basic/Masonry';
import { changeDocTitle } from '../../libs/changeDocTitle';

interface PinPreviewPageInterface {
  params: { id?: string };
}

const PinPreviewContent = ({ id }: { id?: string }) => {
  const {
    pinData,
    getPinView,
    getCategoriesPin,
    getSimilarPins,
    similarPins,
    t,
  } = useAppsStore();

  const [loading, setLoading] = useState(true);
  const [similarReady, setSimilarReady] = useState(false);
  const [hasMoreSimilar, setHasMoreSimilar] = useState(false);
  const [page, setPage] = useState(1);
  const loadingMoreRef = useRef(false);
  const currentIdRef = useRef(id);
  const router = useRouter();
  currentIdRef.current = id;

  useLayoutEffect(() => {
    window.scrollTo(0, 0);
  }, [id, loading]);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setSimilarReady(false);
    setHasMoreSimilar(false);
    setPage(1);
    loadingMoreRef.current = false;
    const fetchData = async () => {
      try {
        if (!id) return;
        void getCategoriesPin().catch((error) => console.error(error));
        void getSimilarPins(id, 1, 10)
          .then((count) => {
            if (active) setHasMoreSimilar(count === 10);
          })
          .catch((error) => console.error(error))
          .finally(() => {
            if (active) setSimilarReady(true);
          });
        await getPinView(id);
      } catch (error) {
        console.error(error);
      } finally {
        if (active) setLoading(false);
      }
    };

    void fetchData();
    return () => { active = false; };
  }, [id]);

  useEffect(() => {
    changeDocTitle(pinData?.title || 'Pin page');
  }, [pinData]);

  const handleGoBack = () => {
    router.back();
  };

  const handleScroll = useCallback(async () => {
    if (loading || !similarReady || !hasMoreSimilar || !id ||
      pinData.id !== id || loadingMoreRef.current) return;
    if (window.innerHeight + window.scrollY <
      document.documentElement.scrollHeight - 100) return;

    loadingMoreRef.current = true;
    try {
      const nextPage = page + 1;
      const count = await getSimilarPins(id, nextPage, 10);
      if (currentIdRef.current === id) {
        setPage(nextPage);
        setHasMoreSimilar(count === 10);
      }
    } catch (error) {
      console.error(error);
      if (currentIdRef.current === id) setHasMoreSimilar(false);
    } finally {
      if (currentIdRef.current === id) loadingMoreRef.current = false;
    }
  }, [loading, similarReady, hasMoreSimilar, page, id, pinData.id, getSimilarPins]);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [handleScroll]);

  if (loading) {
    return (
      <section className='w-full flex justify-center'>
        <Loader />
      </section>
    );
  }

  return (
    <section className='flex justify-center items-center w-full md:p-2 relative min-h-[90vh] flex-col gap-4'>
      <div className='absolute top-0 left-0 m-4  md:inline-block hidden'>
        <ButtonStyled
          className='font-semibold text-sm lg:flex items-center flex-row gap-2 hover:bg-gray-200 '
          handleClick={handleGoBack}
        >
          <ArrowTwoLeftIcon />

          <span className='hidden xl:inline '>
            {t?.pin['for-you'] || 'Para ti'}
          </span>
        </ButtonStyled>
      </div>

      <PinCard />

      <Masonry className='w-full'>
        {similarPins.map((elem) => (
          <Pin elem={elem} className='' key={elem.pin_id} />
        ))}
      </Masonry>
    </section>
  );
};

const PinPreviewPage = ({ params }: PinPreviewPageInterface) => (
  <PinPreviewContent key={params.id} id={params.id} />
);

export default PinPreviewPage;
