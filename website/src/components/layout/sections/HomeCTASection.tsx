import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import HomeAppointmentForm from "../forms/HomeAppointementForm"

export default function HomeCTASection() {
  return (
    <section>
     <div className="bg-muted/30 py-16">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="mb-4 text-3xl font-bold md:text-4xl">Pronto para Começar?</h2>
            <p className="mb-8 text-lg text-muted-foreground">
              Agende uma consulta gratuita e descubra como podemos ajudá-lo
            </p>
            <Button asChild size="lg" className="shadow-medium">
              <a href="#agendamento">Agendar Consulta Gratuita</a>
            </Button>
          </div>
        </div>
      </div>

      <div id="agendamento" className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-2xl">
            <div className="mb-8 text-center">
              <h2 className="mb-4 text-3xl font-bold md:text-4xl">Agende Sua Consulta</h2>
              <p className="text-muted-foreground">
                Preencha o formulário e entraremos em contato via WhatsApp para confirmar seu horário
              </p>
            </div>
            <Card className="shadow-soft">
              <CardContent className="p-6 md:p-8">
                <HomeAppointmentForm />
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>

  )
}
