import { Link } from 'react-router-dom'
import { ChevronLeft } from 'lucide-react'

export default function Privacy() {
  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      <Link
        to="/"
        className="inline-flex items-center text-sm text-muted-foreground hover:text-primary mb-6 transition-colors"
      >
        <ChevronLeft className="h-4 w-4 mr-1" />
        Voltar para o Início
      </Link>

      <div className="space-y-8">
        <div>
          <h1 className="text-4xl font-bold tracking-tight mb-4">Política de Privacidade</h1>
          <p className="text-sm text-muted-foreground">Última atualização: 10 de Abril de 2026</p>
        </div>

        <div className="space-y-6 text-muted-foreground">
          <section>
            <h2 className="text-2xl font-semibold mb-3 text-foreground">1. Coleta de Dados</h2>
            <p className="leading-7">
              A EduFlow coleta informações pessoais fornecidas por você ao criar uma conta, como
              nome, endereço de e-mail e informações de pagamento. Também coletamos dados de uso
              automaticamente, incluindo endereço IP, tipo de navegador, páginas visitadas e tempo
              gasto em nossa plataforma, para melhorar continuamente nossos serviços.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-3 text-foreground">2. Uso das Informações</h2>
            <p className="leading-7 mb-2">As informações coletadas são utilizadas para:</p>
            <ul className="list-disc pl-6 space-y-1 leading-7">
              <li>Fornecer, operar e manter nossa plataforma;</li>
              <li>Processar transações e enviar avisos relacionados;</li>
              <li>Personalizar sua experiência de aprendizado;</li>
              <li>Enviar comunicações de marketing (caso tenha optado por recebê-las);</li>
              <li>Detectar e prevenir atividades fraudulentas.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-3 text-foreground">
              3. Compartilhamento de Dados
            </h2>
            <p className="leading-7">
              Não vendemos suas informações pessoais para terceiros. Compartilhamos seus dados
              apenas com provedores de serviços essenciais para a operação da plataforma (como
              processadores de pagamento) e criadores de conteúdo dos cursos em que você se
              inscreveu (limitado ao necessário para gestão da turma).
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-3 text-foreground">4. Direitos do Usuário</h2>
            <p className="leading-7 mb-2">Você tem o direito de:</p>
            <ul className="list-disc pl-6 space-y-1 leading-7">
              <li>Acessar e receber uma cópia de seus dados pessoais;</li>
              <li>Solicitar a correção de dados imprecisos ou incompletos;</li>
              <li>Solicitar a exclusão de sua conta e dados pessoais;</li>
              <li>Revogar consentimentos previamente concedidos.</li>
            </ul>
            <p className="leading-7 mt-2">
              Para exercer seus direitos, entre em contato conosco através da nossa página de
              Contato.
            </p>
          </section>
        </div>
      </div>
    </div>
  )
}
