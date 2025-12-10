import AvatarColorPicker from '../AvatarColorPicker'
import { testColors } from '../AvatarTabProvider'
import AvatarPartPicker from '../AvatarPartPicker'

export const AvatarClothesTab = () => {
  return (
    <div className=" p-3 space-y-5">
      <AvatarColorPicker label='رنگ لباس' colors={testColors} part='shirtColor' />
      <AvatarPartPicker backgroundColor='transparent' scale={1.5} label='لباس' part='shirt' renderType='full' />
    </div>
  )
}

