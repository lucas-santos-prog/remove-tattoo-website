import { Card, CardContent } from "@/components/ui/card";
import { MissionaVisionAndValuesList, MissionVisionAndValuesType } from "@/constants/AboutConstants";

export default function AboutMissionVisionAndValuesSection() {
  return (
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl">
            <div className="mb-12 text-center">
              <h2 className="mb-4 text-3xl font-bold md:text-4xl">Nossa História</h2>
              <p className="text-lg text-muted-foreground">
                Fundada em 2015, a RemoTattoo nasceu com o objetivo de oferecer serviços de remoção de
                tatuagens com a mais alta tecnologia disponível no mercado. Ao longo dos anos, nos tornamos
                referência no segmento, atendendo milhares de clientes satisfeitos.
              </p>
            </div>

            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
              {MissionaVisionAndValuesList.map((item: MissionVisionAndValuesType, index) => (
                <Card key={index} className="border-none shadow-soft">
                  <CardContent className="p-6 text-center">
                    <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                      <item.icon className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="mb-2 text-lg font-semibold">{item.title}</h3>
                    <p className="text-sm text-muted-foreground">{item.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>
  )
}
