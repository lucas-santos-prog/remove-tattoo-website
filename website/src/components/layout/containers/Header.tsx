"use client"

import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { useContext, useEffect } from 'react'
import { PageNavLinkList } from '@/constants/LayoutConstants'
import type { PageNavLinkType } from '@/constants/LayoutConstants'
import { HeaderContext } from '@/contexts/HeaderContext'
import { Menu, X } from 'lucide-react'

const Logo = () => {
    return(
        <div>
            <Link href={"/"} className='text-lg'>Remove Tattoo</Link>
        </div>
    )
}

const PageNavigation = () => {
  const {isActiveMobileMenu, setIsActiveMobileMenu} = useContext(HeaderContext)
  return(
    <>
      <nav className={`${isActiveMobileMenu ? "right-0" : "-right-full"} pt-16 pl-4 lg:pl-0 lg:pt-0 bg-primary lg:bg-transparent w-1/2 fixed top-0 bottom-0 lg:static lg:w-full lg:flex-row flex flex-col xl:items-center gap-2`}>
        {
          PageNavLinkList.map((item: PageNavLinkType) => (
            <Link key={item.id} href={item.path} className='text-lg' onClick={() => setIsActiveMobileMenu(false)}>{item.label}</Link>
          ))
        }
        <div className='lg:hidden absolute bottom-4 left-0 right-0'>
          <ContactCTAButton />
        </div>
      </nav>
    </>
  )
}

const ContactCTAButton = () => {
  return(
    <Button>agendar consulta agora</Button>
  )
}

const MobileMenuButton = () => {
  const {isActiveMobileMenu, setIsActiveMobileMenu} = useContext(HeaderContext)
  if(isActiveMobileMenu === true) {
    return(
      <Button className="lg:hidden z-30" onClick={() => setIsActiveMobileMenu(false)}><X /></Button>
    )
  }
  return(
    <Button className="lg:hidden z-30" onClick={() => setIsActiveMobileMenu(true)}><Menu /></Button>
  )
}

export default function Header() {
  useEffect(() => {}, [])
  return (
    <header className={`fixed top-0 left-0 py-3 px-4 xl:px-24 flex justify-between items-center w-full border-b-2 border-accent-foreground`}>
      <Logo />
      <div className='flex items-center gap-4'>
        <PageNavigation />
        <div className="hidden lg:block">
          <ContactCTAButton />
        </div>
        <MobileMenuButton />
      </div>
    </header>
  )
}
