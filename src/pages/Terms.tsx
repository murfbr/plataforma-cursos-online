import { Link } from 'react-router-dom'
import { ChevronLeft } from 'lucide-react'

export default function Terms() {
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
          <h1 className="text-4xl font-bold tracking-tight mb-4">Termos de Uso</h1>
          <p className="text-sm text-muted-foreground">Última atualização: 10 de Abril de 2026</p>
        </div>

        <div className="space-y-6 text-muted-foreground">
          <section>
            <h2 className="text-2xl font-semibold mb-3 text-foreground">1. Aceitação dos Termos</h2>
            <p className="leading-7">
              Ao acessar e usar a plataforma EduFlow, você concorda em cumprir e ficar vinculado a
              estes Termos de Uso. Se você não concordar com qualquer parte destes termos, não
              poderá acessar ou utilizar nossos serviços.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-3 text-foreground">
              2. Responsabilidades da Conta
            </h2>
            <p className="leading-7">
              Você é responsável por manter a confidencialidade de sua conta e senha, bem como por
              restringir o acesso ao seu computador ou dispositivo. Você concorda em aceitar a
              responsabilidade por todas as atividades que ocorram sob sua conta. Contas não podem
              ser compartilhadas com terceiros.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-3 text-foreground">3. Regras de Conduta</h2>
            <p className="leading-7 mb-2">Ao usar a plataforma, você concorda em não:</p>
            <ul className="list-disc pl-6 space-y-1 leading-7">
              <li>
                Publicar conteúdo ilegal, ofensivo, difamatório ou que infrinja direitos autorais;
              </li>
              <li>
                Praticar assédio ou comportamento abusivo contra outros usuários ou instrutores;
              </li>
              <li>
                Tentar acessar áreas restritas do sistema ou realizar testes de vulnerabilidade;
              </li>
              <li>
                Revender, distribuir ou compartilhar materiais de cursos sem autorização explícita.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-3 text-foreground">4. Termos de Pagamento</h2>
            <p className="leading-7">
              Todos os pagamentos por cursos são finais. Oferecemos uma garantia de reembolso de 7
              dias para a maioria dos cursos, sujeita a condições específicas detalhadas na política
              de reembolso de cada curso. Os criadores de conteúdo são responsáveis por definir os
              preços de seus produtos.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-3 text-foreground">
              5. Propriedade Intelectual
            </h2>
            <p className="leading-7">
              O conteúdo dos cursos, marcas, logotipos e toda a infraestrutura da plataforma são
              protegidos por leis de propriedade intelectual. O acesso aos cursos concede a você uma
              licença limitada, não exclusiva e intransferível de acesso e visualização para fins
              pessoais e não comerciais.
            </p>
          </section>
        </div>
      </div>
    </div>
  )
}
