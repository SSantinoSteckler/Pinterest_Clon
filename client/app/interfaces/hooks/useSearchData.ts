import { useAppsStore } from '../../infrastructure/stores/useAppStore';
import { useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useGetLimit } from '../../hooks/useGetLimit';

const useSearchData = ({ autoFetch = false }: { autoFetch?: boolean } = {}) => {
  const pinsLimit = useGetLimit({
    parentPadding: 16,
    elementMaxWidth: 236,
    elementMinHeight: 239,
  });
  const boardsLimit = useGetLimit({
    parentPadding: 16,
    elementMaxWidth: 248,
    elementMinHeight: 212,
  });

  const router = useRouter();
  const {
    page,
    value,
    filterState,
    updateDataSearch,
    updateStateBoards,
    updateDataUsersSearch,
    updateValueSearchInput,
    searchBoards,
    getSearchPins,
    searchUsers,
    resetPage,
  } = useAppsStore();

  const clearSearchResults = () => {
    updateDataUsersSearch('usersProfile', []);
    updateStateBoards('searchedBoards', []);
    updateDataSearch('searchPins', []);
  };

  const searchParams = useSearchParams();
  const query = searchParams.get('query') ?? '';
  const [isSearching, setIsSearching] = useState(autoFetch && Boolean(query));

  useEffect(() => {
    if (!autoFetch || !query) {
      setIsSearching(false);
      return;
    }
    let active = true;
    setIsSearching(true);
    updateDataSearch('value', query);
    resetPage();
    let request: Promise<void>;
    if (filterState === 'tableros') {
      request = searchBoards({ value: query, page: 1, limit: boardsLimit });
    } else if (filterState === 'pines') {
      request = getSearchPins(query, 1, pinsLimit);
    } else if (filterState === 'perfiles') {
      request = searchUsers({ value: query, page: 1, limit: 25 });
    } else {
      request = Promise.resolve();
    }
    void request.catch(console.error).finally(() => {
      if (active) setIsSearching(false);
    });
    return () => { active = false; };
  }, [autoFetch, query, filterState]);

  const executeSearchScroll = () => {
    if (page === 1 || !value.length) return;

    if (filterState === 'tableros') {
      searchBoards({ value: value, page: page, limit: boardsLimit });
      return;
    }

    if (filterState === 'pines') {
      getSearchPins(value, page, pinsLimit);
      return;
    }

    if (filterState === 'perfiles') {
      searchUsers({ value: value, page: page, limit: 25 });
      return;
    }
  };

  const handleSearch = (query: string) => {
    const searchTerm = query.trim();
    if (!searchTerm) return;
    localStorage.setItem('searchInputValue', searchTerm);
    resetPage();
    clearSearchResults();
    updateDataSearch('value', searchTerm);
    updateValueSearchInput(searchTerm);
    router.push(`/search?query=${encodeURIComponent(searchTerm)}`);
  };

  return {
    handleSearch,
    executeSearchScroll,
    isSearching,
  };
};

export default useSearchData;
