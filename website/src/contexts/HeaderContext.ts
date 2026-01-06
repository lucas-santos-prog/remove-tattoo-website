"use client"

import {createContext, Dispatch, SetStateAction} from "react"

export type HeaderContextDefaultValuesType = {
    isActiveMobileMenu: boolean;
    setIsActiveMobileMenu: Dispatch<SetStateAction<boolean>>
}

const HeaderContextDefaultValues: HeaderContextDefaultValuesType = {
    isActiveMobileMenu: false,
    setIsActiveMobileMenu: () => {
    }
}

export const HeaderContext = createContext<HeaderContextDefaultValuesType>(HeaderContextDefaultValues)