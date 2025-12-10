import AvatarColorPicker from '../AvatarColorPicker'
import { testColors } from '../AvatarTabProvider'
import AvatarPartPicker from '../AvatarPartPicker'

export const AvatarAccessoryTab = () => {
  return (
    <div className=" p-3 space-y-5">
      <AvatarColorPicker colors={testColors} label='رنگ عینک' part='glassesColor' />
      <AvatarPartPicker label='شکل عینک' part='glasses' />
      <AvatarColorPicker colors={testColors} label='رنگ گوشواره' part='earringColor' />
      <AvatarPartPicker label='شکل گوشواره' part='earrings' />
    </div>
  )
}

