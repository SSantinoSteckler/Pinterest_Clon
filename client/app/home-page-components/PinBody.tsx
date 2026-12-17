import { PinInterface } from '../domain/types/pins-structure';
import { PinBodyControls } from './PinBodyControls';
import { AdultContentPreview } from './AdultContentPreview';
import { MobileSavePinButtonsController } from './MobileSavePinButtonsController';
import { useGetScreenSize } from '../hooks/useGetScreenSize';
import { useAppsStore } from '../infrastructure/stores/useAppStore';

interface Props {
  elem: PinInterface;
}

export const PinBody = ({ elem }: Props) => {
  const {
    mobileControllerPinID,
    mobileControllerBtnCenterIsHovered,
  } = useAppsStore();
  const { width } = useGetScreenSize();
  const pinId = String(elem.pin_id).trim();

  return (
    <article className={` card-top relative inline-block`}>
      {elem.adult_content && <AdultContentPreview pinID={elem.pin_id} />}
      <MobileSavePinButtonsController
        href={`/pin/${pinId}`}
        pinID={pinId}
        pinBody={elem.body}
      >
        <img
          src={elem.body}
          draggable={false}
          className={`card-body transition-all w-full h-60 object-cover ${
            elem.adult_content ? 'invisible' : ''
          } ${
            !elem.adult_content &&
            mobileControllerBtnCenterIsHovered &&
            mobileControllerPinID === elem.pin_id
              ? 'z-[100] brightness-0'
              : ''
          }`}
          alt={elem.alt_text}
        />
      </MobileSavePinButtonsController>
      {!elem.adult_content && width > 768 && <PinBodyControls elem={elem} />}
    </article>
  );
};
