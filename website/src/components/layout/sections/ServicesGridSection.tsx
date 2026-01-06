import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { ServicesList, ServicesType } from '@/constants/ServicesConstants'
import { Check } from 'lucide-react'
import React from 'react'

export default function ServicesGridSection() {
  return (
          <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold md:text-4xl">Tipos de Tratamento</h2>
            <p className="mx-auto max-w-2xl text-muted-foreground">
              Escolha o tratamento ideal para suas necessidades
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {ServicesList.map((service: ServicesType, index: number) => (
              <Card key={index} className="shadow-soft transition-all hover:shadow-medium">
                <CardHeader>
                  <CardTitle className="text-2xl">{service.title}</CardTitle>
                  <p className="text-muted-foreground">{service.description}</p>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start space-x-2">
                        <Check className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                        <span className="text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
  )
}
