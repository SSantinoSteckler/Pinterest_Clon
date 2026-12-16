import { CategoriesPin } from '../domain/types/pins-structure';
import { useAppsStore } from '../infrastructure/stores/useAppStore';
import Atropos from 'atropos/react';
import 'atropos/css';

interface CardCategoryInterface {
  elem: CategoriesPin;
  onSelect: (id: string, name: string | undefined) => void;
}

const CardCategory = ({ elem, onSelect }: CardCategoryInterface) => {
  const t = useAppsStore((state) => state.t);
  const label = elem.name ? t?.categories[elem.name] || elem.name : 'Categoría';

  return (
    <button
      type='button'
      onClick={() => onSelect(elem.id, elem.name)}
      aria-label={label}
      className='block rounded-3xl text-left focus-visible:outline focus-visible:outline-4 focus-visible:outline-redPinterestBg'
    >
      <Atropos
        className={`max-w-[400px] max-h-[300px] custom-atropos md:block hidden`}
        activeOffset={0}
        shadow={true}
        highlight={true}
        innerClassName='rounded-3xl custom-atropos'
      >
        <div
          className='bg-gray-300 p-5 rounded-3xl cursor-pointer bg-cover bg-center bg-no-repeat category-big-card transition-transform w-full h-full group hover:brightness-75 md:block hidden'
          style={{ backgroundImage: `url(${elem.poster})` }}
        >
          <div className='flex justify-center items-end w-full h-full'>
            <div className='relative'>
              <p className='font-bold text-2xl text-white text-border transition-transform transform group-hover:translate-y-[-10px] group-hover:rotateX-15 group-hover:scale-110 group-hover:rotateY-10'>
                {label}
              </p>
            </div>
          </div>
        </div>
      </Atropos>
      <div className='max-w-[400px] max-h-[300px] block md:hidden'>
        <div
          className='bg-gray-300 p-5 rounded-3xl cursor-pointer bg-cover bg-center bg-no-repeat category-big-card transition-transform w-full h-full group hover:brightness-75 '
          style={{ backgroundImage: `url(${elem.poster})` }}
        >
          <div className='flex justify-center items-end w-full h-full'>
            <div className='relative'>
              <p className='font-bold text-2xl text-white text-border transition-transform transform group-hover:translate-y-[-10px] group-hover:rotateX-15 group-hover:scale-110 group-hover:rotateY-10'>
                {label}
              </p>
            </div>
          </div>
        </div>
      </div>
    </button>
  );
};

export default CardCategory;
