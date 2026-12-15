'use client';
import { useState } from 'react';
import { useEffect } from 'react';
import Loader from '../interfaces/components/Basic/Loader';
import { useAppsStore } from '../infrastructure/stores/useAppStore';
import { Pin } from '../home-page-components/Pin';
import Masonry from '../interfaces/components/Basic/Masonry';
import AsideFilters from './AsideFilters';
import BoardsGrid from '../boards/boards-preview/BoardsGrid';
import { useSearchParams } from 'next/navigation';
import { EmptyMsg } from './EmptyMsg';
import useInfiniteScroll from '../interfaces/hooks/useInfiniteScroll';
import { UsersProfileSearchContainer } from './UsersProfileSearchContainer';
import useSearchData from '../interfaces/hooks/useSearchData';

const Search = () => {
  const {
    searchPins,
    value,
    filterState,
    searchedBoards,
    getCategoriesPin,
    isOpenFiltersModal,
    usersProfile,
    page,
  } = useAppsStore();

  const [valueErrorSearch, setValueErrorSearch] = useState(value);
  const searchParams = useSearchParams();
  const queryValue: string | null = searchParams.get('query');
  const { handleScroll } = useInfiniteScroll();
  const { executeSearchScroll, isSearching } = useSearchData({ autoFetch: true });

  useEffect(() => {
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  useEffect(() => {
    if (queryValue) setValueErrorSearch(queryValue);
  }, [queryValue]);

  useEffect(() => {
    void getCategoriesPin();
  }, []);

  useEffect(() => {
    if (page === 1 || isSearching) return;
    executeSearchScroll();
  }, [page]);

  if (isSearching) {
    return (
      <section className='w-full min-h-[50vh] flex items-center justify-center'>
        <Loader />
      </section>
    );
  }

  return (
    <section className='flex flex-col min-h-screen w-full'>
      <div className='flex flex-row'>
        <div className='flex-col  md:flex relative '>
          {isOpenFiltersModal && <AsideFilters />}
        </div>
        <div className='flex-1 mt-[70px] responsivePx:mt-[50px] w-full relative'>
          <>
            {filterState === 'pines' &&
              (searchPins.length > 0 ? (
                <Masonry>
                  {searchPins.map((elem) => (
                    <Pin elem={elem} key={elem.pin_id} />
                  ))}
                </Masonry>
              ) : (
                !isSearching && (
                  <EmptyMsg searchValue={valueErrorSearch} type='pin' />
                )
              ))}

            {filterState === 'tableros' &&
              (searchedBoards.length > 0 ? (
                <BoardsGrid boards={searchedBoards} />
              ) : (
                !isSearching && (
                  <EmptyMsg searchValue={valueErrorSearch} type='board' />
                )
              ))}

            {filterState === 'perfiles' &&
              (usersProfile.length > 0 ? (
                <UsersProfileSearchContainer users={usersProfile} />
              ) : (
                !isSearching && (
                  <EmptyMsg searchValue={valueErrorSearch} type='user' />
                )
              ))}
          </>
        </div>
      </div>
    </section>
  );
};
export default Search;
