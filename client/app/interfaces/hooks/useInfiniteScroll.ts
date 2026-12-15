import { useAppsStore } from '../../infrastructure/stores/useAppStore';
import { useCallback, useRef } from 'react';

const useInfiniteScroll = () => {
  const lastScrollTop = useRef(0);
  const wasAtBottom = useRef(false);
  const { setPage } = useAppsStore();
  const handleScroll = useCallback(() => {
    const currentScrollTop = window.scrollY;
    const isAtBottom = window.innerHeight + currentScrollTop >=
      document.documentElement.scrollHeight - 120;
    if (currentScrollTop > lastScrollTop.current && isAtBottom && !wasAtBottom.current) {
      setPage(1);
    }
    wasAtBottom.current = isAtBottom;
    lastScrollTop.current = currentScrollTop;
  }, [setPage]);

  return {
    lastScrollTop: lastScrollTop.current,
    handleScroll,
  };
};

export default useInfiniteScroll;
