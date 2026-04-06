import { Link } from 'react-router-dom'
import { ChevronLeft } from 'lucide-react'

export default function About() {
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
          <h1 className="text-4xl font-bold tracking-tight mb-4">Sobre Nós</h1>
          <p className="text-lg text-muted-foreground">
            Conheça mais sobre a EduFlow e nossa missão de transformar a educação online.
          </p>
        </div>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Nossa Missão</h2>
          <p className="leading-7 text-muted-foreground">
            Democratizar o acesso à educação de qualidade, fornecendo as melhores ferramentas para
            criadores de conteúdo compartilharem seus conhecimentos e para alunos alcançarem seus
            objetivos pessoais e profissionais.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Nossa Visão</h2>
          <p className="leading-7 text-muted-foreground">
            Ser a principal plataforma global de aprendizado contínuo, onde qualquer pessoa, em
            qualquer lugar, possa ensinar e aprender sem fronteiras, impulsionando a economia do
            conhecimento.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Nossos Valores</h2>
          <ul className="list-disc pl-6 space-y-2 leading-7 text-muted-foreground">
            <li>
              <strong className="text-foreground">Inovação:</strong> Buscamos constantemente novas
              formas de melhorar a experiência de aprendizado.
            </li>
            <li>
              <strong className="text-foreground">Acessibilidade:</strong> Acreditamos que a
              educação deve estar ao alcance de todos.
            </li>
            <li>
              <strong className="text-foreground">Qualidade:</strong> Comprometimento com o alto
              padrão em nossos serviços e conteúdos.
            </li>
            <li>
              <strong className="text-foreground">Comunidade:</strong> Fomentamos a colaboração
              entre criadores e alunos.
            </li>
            <li>
              <strong className="text-foreground">Transparência:</strong> Agimos com integridade em
              todas as nossas relações.
            </li>
          </ul>
        </section>
      </div>
    </div>
  )
}
