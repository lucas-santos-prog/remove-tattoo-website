"use client"

import { HeaderContext } from "@/contexts/HeaderContext"
import { ReactNode, useState } from "react"

type Props = {children: ReactNode}

export default function HeaderContextProvider({children}: Props) {
    const [ isActiveMobileMenu, setIsActiveMobileMenu] = useState(false)
  return (
    <HeaderContext.Provider value={{isActiveMobileMenu, setIsActiveMobileMenu}}>{children}</HeaderContext.Provider>
  )
}