import { Link } from 'react-router-dom'
import { XCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'

const PaymentCancel = () => {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4 animate-fade-in-up">
      <div className="w-24 h-24 bg-red-100 text-red-600 rounded-full flex items-center justify-center mb-6 shadow-sm">
        <XCircle className="w-12 h-12" />
      </div>
      <h1 className="text-3xl md:text-4xl font-bold mb-4">Pagamento não foi concluído</h1>
      <p className="text-lg text-muted-foreground max-w-md mb-8">
        Houve um problema com o seu pagamento ou a operação foi cancelada. Nenhuma cobrança foi
        realizada.
      </p>
      <div className="flex gap-4">
        <Link to="/">
          <Button variant="outline" size="lg" className="rounded-full px-8 h-14 text-base">
            Voltar para a Home
          </Button>
        </Link>
      </div>
    </div>
  )
}

export default PaymentCancel
