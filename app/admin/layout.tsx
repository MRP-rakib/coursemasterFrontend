import { RootLayoutType } from '@/types/RootLayoutInterface'
import React from 'react'

function layout({children}:RootLayoutType) {
  return (
    <div>{children}</div>
  )
}

export default layout