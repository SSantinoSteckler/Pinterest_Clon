import { useEffect, useState } from 'react';

interface Props {
  btnRef: React.RefObject<HTMLButtonElement>;
  padding?: number;
  btnMargin?: number;
  modalHeight: number;
  modalWidth: number;
}

export const useDynamicModalPosition = ({
  btnRef,
  padding = 16,
  btnMargin = 8,
  modalHeight,
  modalWidth,
}: Props) => {
  const [position, setPosition] = useState({ x: 0, y: 0, ready: false });

  useEffect(() => {
    const updatePosition = () => {
      const button = btnRef.current;
      if (!button) {
        setPosition((previous) => ({ ...previous, ready: false }));
        return;
      }

      const rect = button.getBoundingClientRect();
      const viewportWidth = window.innerWidth;
      const viewportHeight = window.innerHeight;
      const bottomInset = viewportWidth <= 768 ? 72 : padding;
      const maxX = Math.max(padding, viewportWidth - modalWidth - padding);
      const x = Math.min(Math.max(rect.left, padding), maxX);

      const fitsBelow = rect.bottom + btnMargin + modalHeight <= viewportHeight - bottomInset;
      const fitsAbove = rect.top - btnMargin - modalHeight >= padding;
      const preferredY = fitsBelow || !fitsAbove
        ? rect.bottom + btnMargin
        : rect.top - modalHeight - btnMargin;
      const maxY = Math.max(padding, viewportHeight - modalHeight - bottomInset);
      const y = Math.min(Math.max(preferredY, padding), maxY);

      setPosition({ x, y, ready: true });
    };

    updatePosition();
    window.addEventListener('scroll', updatePosition, true);
    window.addEventListener('resize', updatePosition);
    return () => {
      window.removeEventListener('scroll', updatePosition, true);
      window.removeEventListener('resize', updatePosition);
    };
  }, [btnRef, padding, btnMargin, modalHeight, modalWidth]);

  return position;
};