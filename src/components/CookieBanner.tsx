import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Link } from 'react-router-dom'
import { X } from 'lucide-react'

export function CookieBanner() {
  const [show, setShow] = useState(() => {
    try {
      return !localStorage.getItem('cookie-consent')
    } catch {
      return true
    }
  })

  const handleAccept = () => {
    try {
      localStorage.setItem('cookie-consent', 'accepted')
    } catch {
      // Ignore security errors
    }
    setShow(false)
  }

  const handleReject = () => {
    try {
      localStorage.setItem('cookie-consent', 'rejected')
    } catch {
      // Ignore security errors
    }
    setShow(false)
  }

  if (!show) return null

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-card border-t border-border p-4 shadow-lg animate-fade-in-up">
      <div className="container mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-4 relative">
        <div className="text-sm text-muted-foreground flex-1 pr-8">
          Utilizamos cookies para personalizar conteúdo e anúncios, fornecer recursos de mídia
          social e analisar nosso tráfego. Ao continuar navegando na plataforma, você concorda com a
          nossa{' '}
          <Link
            to="/privacy"
            className="font-medium underline text-foreground hover:text-primary transition-colors"
          >
            Política de Privacidade
          </Link>
          .
        </div>
        <div className="flex items-center gap-2 w-full md:w-auto mt-2 md:mt-0">
          <Button variant="outline" className="flex-1 md:flex-none" onClick={handleReject}>
            Recusar
          </Button>
          <Button className="flex-1 md:flex-none" onClick={handleAccept}>
            Aceitar Todos
          </Button>
        </div>
        <button
          onClick={handleReject}
          className="absolute top-0 right-0 md:top-auto md:relative text-muted-foreground hover:text-foreground p-1"
          aria-label="Fechar"
        >
          <X className="w-5 h-5" />
        </button>
      </div>
    </div>
  )
}
