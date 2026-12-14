import { useEffect, useState } from 'react';

export const useGetScreenSize = () => {
  const getSize = () => ({
    width: window.visualViewport?.width ?? window.innerWidth,
    height: window.visualViewport?.height ?? window.innerHeight,
  });

  const [size, setSize] = useState({ width: 0, height: 0 });

  useEffect(() => {
    setSize(getSize());
    const handleResize = () => {
      setSize(getSize());
    };

    window.addEventListener('resize', handleResize);
    window.visualViewport?.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      window.visualViewport?.removeEventListener('resize', handleResize);
    };
  }, []);

  return size;
};
