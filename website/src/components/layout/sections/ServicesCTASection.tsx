import { Button } from '@/components/ui/button'
import Link from 'next/link'

export default function ServicesCTASection() {
  return (
      <section className="bg-primary py-16 text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="mb-4 text-3xl font-bold md:text-4xl">Pronto para Começar?</h2>
            <p className="mb-8 text-lg opacity-90">
              Agende sua consulta gratuita e tire todas as suas dúvidas com nossos especialistas
            </p>
            <Button asChild size="lg" variant="secondary" className="shadow-medium">
              <Link href="/#agendamento">Agendar Consulta Gratuita</Link>
            </Button>
          </div>
        </div>
      </section>
  )
}
