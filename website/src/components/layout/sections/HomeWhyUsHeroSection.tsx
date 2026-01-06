import { Card, CardContent } from "@/components/ui/card";
import { ourCaracteristicsList, ourCaracteristicType } from "@/constants/HomeConstants";

export default function HomeWhyUsHeroSection() {
  return (
    <section className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-bold md:text-4xl">Por Que Escolher a RemoTattoo?</h2>
          <p className="mx-auto max-w-2xl text-muted-foreground">
            Somos referência em remoção de tatuagens com tecnologia avançada e atendimento humanizado
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {ourCaracteristicsList.map((benefit: ourCaracteristicType, index: number) => (
            <Card key={index} className="border-none shadow-soft transition-all hover:shadow-medium">
              <CardContent className="p-6 text-center">
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                  <benefit.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="mb-2 text-lg font-semibold">{benefit.title}</h3>
                <p className="text-sm text-muted-foreground">{benefit.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
