import { Button } from '@/components/ui/button'
import Link from 'next/link'

export default function HomeHeroSection() {
  return (
    <section className="gradient-hero py-20 md:py-32">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="mb-6 text-4xl font-bold md:text-5xl lg:text-6xl">
              Remova Sua Tatuagem com{" "}
              <span className="text-primary">Segurança e Eficácia</span>
            </h1>
            <p className="mb-8 text-lg text-muted-foreground md:text-xl">
              Tecnologia de ponta e profissionais especializados para resultados excepcionais
            </p>
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button asChild size="lg" className="w-full sm:w-auto">
                <a href="#agendamento">Agendar Consulta Gratuita</a>
              </Button>
              <Button asChild variant="outline" size="lg" className="w-full sm:w-auto">
                <Link href="/servicos">Conheça Nossos Serviços</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
  )
}
