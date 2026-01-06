"use client"
import { Input } from "@/components/ui/input";
import { Calendar } from "@/components/ui/calendar";
import { toast } from "sonner";

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import React from "react";
import { Button } from "@/components/ui/button";
import { ChevronDownIcon } from "lucide-react";
import { Textarea } from "@/components/ui/textarea";

const formSchema = z.object({
  name: z.string().min(2, { message: "Por favor insira pelo menos 2 caracteres." }),
  phone: z.string().min(2, { message: "Por favor insira pelo menos 2 caracteres." }),
  date: z.date().optional(),
  report: z.string().min(2, { message: "Por favor insira pelo menos 2 caracteres." }),
})

const HomeAppointmentForm = () => {

  const [open, setOpen] = React.useState(false)
  const [date, setDate] = React.useState<Date | undefined>(undefined)

  // form
  const form = useForm<z.infer<typeof formSchema>>({
      resolver: zodResolver(formSchema),
      defaultValues: {
        name: "",
        phone: "",
        date: undefined,
        report: ""
    },
  })

  async function onSubmit(values: z.infer<typeof formSchema>) {
    try {

      const payload = {
        name: values.name,
        phone: values.phone,
        report: values.report,
        date: values.date instanceof Date ? values.date.toISOString() : null,
      }

      const request = await fetch("/api/contact", {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
      })

      if (!request.ok) throw new Error('Erro ao enviar')
      console.log(payload)
      toast('Mensagem enviada com sucesso!')
      form.reset()
    } catch (err) {
      console.error(err)
      toast('Ocorreu um erro ao enviar. Verifique os dados e tente novamente.')
    }

    console.log(values)
  }

  return (
    <>
    <Form {...form}>
      <form className="space-y-4" onSubmit={form.handleSubmit(onSubmit)}>

        {/* Name */}
        <FormField
          control={form.control}
          name="name"
          render={({field}) => (
            <FormItem>
              <FormLabel>Nome Completo *</FormLabel>
              <FormControl>
                <Input placeholder="Seu nome" {...field}/>
              </FormControl>
          </FormItem>
          )}
        />

        {/* Whatsapp */}
        <FormField
          control={form.control}
          name="phone"
          render={({field}) => (
            <FormItem>
              <FormLabel>Telefone/Whatsapp *</FormLabel>
              <FormControl>
                <Input placeholder="Seu nome" {...field}/>
              </FormControl>
            </FormItem>
          )}
        />

        {/* Date */}
        <FormField
          control={form.control}
          name="date"
          render={({field}) => (
            <FormItem>
              <FormLabel>Data preferencial</FormLabel>
              <FormControl>
                <Popover open={open} onOpenChange={setOpen}>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    id="date"
                    className="w-full justify-between font-normal"
                  >
                    {date ? date.toLocaleDateString() : "Select date"}
                    <ChevronDownIcon />
                  </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-full p-0">
                    <Calendar
                      mode="single"
                      selected={field.value as Date | undefined}
                      disabled={{ before: new Date() }}
                      className="w-full rounded-md border shadow-sm"
                      captionLayout="dropdown"
                      onSelect={(date) => {
                        setDate(date)
                        setOpen(false)
                      }}
                    />
                  </PopoverContent>
              </Popover>
              
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Message */}
        <FormField
          control={form.control}
          name="report"
          render={({field}) => (
            <FormItem>
              <FormLabel>Mensagem *</FormLabel>
              <FormControl>
                <Textarea placeholder="Sea mensagem aqui" {...field}/>
              </FormControl>
            </FormItem>
          )}
        />
        <Button type="submit">Enviar</Button>
      </form>
    </Form>
    </>
  );
}

export default HomeAppointmentForm;