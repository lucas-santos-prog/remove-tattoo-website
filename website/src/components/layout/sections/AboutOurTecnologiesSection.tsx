import { Card, CardContent } from '@/components/ui/card'
import { OurTecnologiesList, OurTecnologiesType } from '@/constants/AboutConstants'
import React from 'react'

export default function AboutOurTecnologiesSection() {
  return (
      <section className="bg-muted/30 py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl">
            <div className="mb-12 text-center">
              <h2 className="mb-4 text-3xl font-bold md:text-4xl">Tecnologia Avançada</h2>
              <p className="text-lg text-muted-foreground">
                Utilizamos os equipamentos mais modernos do mercado para garantir resultados seguros e eficazes
              </p>
            </div>

            <div className="grid gap-8 md:grid-cols-3">
              {OurTecnologiesList.map((tech: OurTecnologiesType, index) => (
                <Card key={index} className="shadow-soft">
                  <CardContent className="p-6">
                    <h3 className="mb-3 text-lg font-semibold">{tech.title}</h3>
                    <p className="text-sm text-muted-foreground">{tech.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>
  )
}
