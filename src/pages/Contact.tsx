import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ChevronLeft, Mail, Phone, MapPin } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { useToast } from '@/hooks/use-toast'

export default function Contact() {
  const { toast } = useToast()
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false)
      toast({
        title: 'Mensagem enviada!',
        description: 'Recebemos seu contato e retornaremos em breve.',
      })
      ;(e.target as HTMLFormElement).reset()
    }, 1000)
  }

  return (
    <div className="container mx-auto px-4 py-12 max-w-5xl">
      <Link
        to="/"
        className="inline-flex items-center text-sm text-muted-foreground hover:text-primary mb-6 transition-colors"
      >
        <ChevronLeft className="h-4 w-4 mr-1" />
        Voltar para o Início
      </Link>

      <div className="grid md:grid-cols-2 gap-12">
        <div>
          <h1 className="text-4xl font-bold tracking-tight mb-4">Entre em Contato</h1>
          <p className="text-lg text-muted-foreground mb-8">
            Tem alguma dúvida, sugestão ou precisa de ajuda? Preencha o formulário e nossa equipe
            entrará em contato com você.
          </p>

          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <Mail className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-medium">E-mail</h3>
                <p className="text-muted-foreground text-sm">support@eduflow.com</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <Phone className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-medium">Telefone</h3>
                <p className="text-muted-foreground text-sm">+1 234 567 890</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <MapPin className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-medium">Endereço</h3>
                <p className="text-muted-foreground text-sm">
                  Av. da Inovação, 1000 - São Paulo, SP
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-card border border-border/50 rounded-xl p-6 sm:p-8 shadow-sm">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">Nome completo</Label>
              <Input id="name" required placeholder="João Silva" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">E-mail</Label>
              <Input id="email" type="email" required placeholder="joao@exemplo.com" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="subject">Assunto</Label>
              <Input id="subject" required placeholder="Como podemos ajudar?" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="message">Mensagem</Label>
              <Textarea
                id="message"
                required
                placeholder="Escreva sua mensagem aqui..."
                className="min-h-[120px] resize-y"
              />
            </div>

            <Button type="submit" className="w-full" disabled={isSubmitting}>
              {isSubmitting ? 'Enviando...' : 'Enviar Mensagem'}
            </Button>
          </form>
        </div>
      </div>
    </div>
  )
}
