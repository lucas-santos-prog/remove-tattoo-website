import { Card, CardContent } from '@/components/ui/card'
import { FAQList, FAQListType } from '@/constants/ServicesConstants'

export default function ServicesFAQSection() {
  return (
          <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl">
            <div className="mb-12 text-center">
              <h2 className="mb-4 text-3xl font-bold md:text-4xl">Perguntas Frequentes</h2>
            </div>

            <div className="space-y-6">
              {FAQList.map((faq: FAQListType, index) => (
                <Card key={index} className="shadow-soft">
                  <CardContent className="p-6">
                    <h3 className="mb-2 font-semibold">{faq.question}</h3>
                    <p className="text-sm text-muted-foreground">{faq.answer}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>
  )
}
