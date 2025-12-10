import AvatarColorPicker from '../AvatarColorPicker'
import { testColors } from '../AvatarTabProvider'
import AvatarPartPicker from '../AvatarPartPicker'

export const AvatarHairTab = () => {
  return (
    <div className=" p-3 space-y-5">
      <AvatarColorPicker colors={testColors} label='رنگ موی سر' part='hairColor' />
      <AvatarPartPicker scale={1.5} label='موی سر' part='hair' renderType='neckLess' backgroundColor='transparent' />
      <AvatarColorPicker colors={testColors} label='رنگ موی صورت' part='facialHairColor' />
      <AvatarPartPicker scale={1.5} label='موی صورت' part='facialHair' renderType='neckLess' backgroundColor='transparent' />
    </div>
  )
}


