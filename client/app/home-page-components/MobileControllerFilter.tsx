import { useAppsStore } from '../infrastructure/stores/useAppStore';

export const MobileControllerFilter = () => {
  const { closeMobilePinController } = useAppsStore();

  return (
    <div
      id='controller-filter'
      className={`fixed inset-0 bg-black bg-opacity-90 z-[70] `}
      onClick={closeMobilePinController}
    />
  );
};
