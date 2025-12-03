"use client"
import { RootLayoutType } from '@/types/RootLayoutInterface'
import React from 'react'
import Navbar from './navbar/Navbar'
import { usePathname } from 'next/navigation'
import { Provider } from 'react-redux'
import { store } from '@/redux/store'

function RootLayout({ children }: RootLayoutType) {
  const pathname = usePathname()
  const isNavbar = pathname.startsWith('/admin')
  return (
    <Provider store={store}>
      <div>
        {!isNavbar && <Navbar />}
        {children}
      </div>
    </Provider>

  )
}

export default RootLayout