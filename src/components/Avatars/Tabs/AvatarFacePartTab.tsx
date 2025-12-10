import React from 'react'
import AvatarPartPicker from '../AvatarPartPicker'

export const AvatarFacePartTab = () => {
  return (
    <div className=" p-3 space-y-5">
        <AvatarPartPicker label='شکل گوش' part='ears'  />
        <AvatarPartPicker label='شکل بینی' part='nose' />
        <AvatarPartPicker label='شکل ابرو' part='eyebrows' />
        <AvatarPartPicker label='شکل چشم' part='eyes' />
        <AvatarPartPicker label='شکل دهان' part='mouth' />
    </div>
  )
}

