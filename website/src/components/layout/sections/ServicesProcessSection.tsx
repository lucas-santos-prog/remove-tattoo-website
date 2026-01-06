import { ProceduresList, ProceduresType } from '@/constants/ServicesConstants'

export default function ServicesProcessSection() {
  return (
    <section className="bg-muted/30 py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold md:text-4xl">Como Funciona o Processo</h2>
            <p className="mx-auto max-w-2xl text-muted-foreground">
              Entenda cada etapa do tratamento de remoção de tatuagem
            </p>
          </div>

          <div className="mx-auto max-w-4xl">
            <div className="grid gap-8 md:grid-cols-2">
              {ProceduresList.map((procedure: ProceduresType, index: number) => (
                <div key={index} className="flex space-x-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary text-lg font-bold text-primary-foreground">
                    {procedure.step}
                  </div>
                  <div>
                    <h3 className="mb-2 text-lg font-semibold">{procedure.title}</h3>
                    <p className="text-sm text-muted-foreground">{procedure.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
    </section>
  )
}
