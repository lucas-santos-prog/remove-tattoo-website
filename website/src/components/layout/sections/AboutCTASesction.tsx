import { Button } from '@/components/ui/button'
import Link from 'next/link'
import React from 'react'

export default function AboutCTASesction() {
  return (
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="mb-4 text-3xl font-bold md:text-4xl">Conheça Nossos Serviços</h2>
            <p className="mb-8 text-lg text-muted-foreground">
              Oferecemos diversas opções de tratamento personalizadas para suas necessidades
            </p>
            <Button asChild size="lg" className="shadow-medium">
              <Link href="/servicos">Ver Serviços</Link>
            </Button>
          </div>
        </div>
      </section>
  )
}
