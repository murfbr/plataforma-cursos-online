import { Link } from 'react-router-dom'
import { CheckCircle2 } from 'lucide-react'
import { Button } from '@/components/ui/button'

const PaymentSuccess = () => {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4 animate-fade-in-up">
      <div className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-6 shadow-sm">
        <CheckCircle2 className="w-12 h-12" />
      </div>
      <h1 className="text-3xl md:text-4xl font-bold mb-4">Pagamento Realizado com Sucesso!</h1>
      <p className="text-lg text-muted-foreground max-w-md mb-8">
        Sua compra foi aprovada e o curso já está disponível na sua área de estudos. Prepare-se para
        aprender!
      </p>
      <Link to="/my-courses">
        <Button
          size="lg"
          className="rounded-full shadow-lg hover:-translate-y-0.5 transition-transform px-8 h-14 text-base"
        >
          Acessar Meus Cursos
        </Button>
      </Link>
    </div>
  )
}

export default PaymentSuccess
