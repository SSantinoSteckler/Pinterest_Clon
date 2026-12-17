import { useAppsStore } from '../../infrastructure/stores/useAppStore';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

interface InterfaceUseSearch {
  getHomePins?: any;
}

const useSearchHome = ({ getHomePins }: InterfaceUseSearch) => {
  const limit = 25;

  const pathname = usePathname();
  const { page, resetPage } = useAppsStore();

  useEffect(() => {
    if (page === 1) {
      return;
    }
    if (getHomePins) {
      if (pathname === '/') {
        getHomePins(page, limit);
      }
      return;
    }
  }, [page]);

  const handleSearchHome = async () => {
    resetPage();
    if (getHomePins && pathname === '/') {
      await getHomePins(1, limit);
    }
  };

  return {
    handleSearchHome,
  };
};

export default useSearchHome;
