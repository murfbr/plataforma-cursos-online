import { Link } from 'react-router-dom'
import { ArrowRight, PlayCircle, Star, ShieldCheck, Zap } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { CourseCard } from '@/components/CourseCard'
import { MOCK_COURSES, CATEGORIES } from '@/lib/mock-data'

const Index = () => {
  return (
    <div className="w-full flex flex-col">
      {/* Hero Section */}
      <section className="relative pt-20 pb-32 overflow-hidden">
        {/* Background Decorative Elements */}
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/10 via-background to-background"></div>
        <div className="absolute top-1/4 left-10 w-72 h-72 bg-secondary/20 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-float"></div>
        <div
          className="absolute bottom-1/4 right-10 w-72 h-72 bg-primary/20 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-float"
          style={{ animationDelay: '2s' }}
        ></div>

        <div className="container mx-auto px-4 flex flex-col items-center text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-muted/80 backdrop-blur-sm border border-border/50 text-sm font-medium text-primary mb-8 animate-fade-in-up">
            <Zap className="w-4 h-4 fill-current text-amber-500" />
            <span>A plataforma número 1 para infoprodutos</span>
          </div>

          <h1
            className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-foreground max-w-4xl mb-6 animate-fade-in-up"
            style={{ animationDelay: '100ms' }}
          >
            Transforme seu conhecimento em{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
              evolução
            </span>
          </h1>

          <p
            className="text-lg md:text-xl text-muted-foreground max-w-2xl mb-10 animate-fade-in-up"
            style={{ animationDelay: '200ms' }}
          >
            Aprenda com os melhores especialistas do mercado ou crie seu próprio império educacional
            com nossas ferramentas de ponta.
          </p>

          <div
            className="flex flex-col sm:flex-row gap-4 animate-fade-in-up"
            style={{ animationDelay: '300ms' }}
          >
            <Button
              size="lg"
              asChild
              className="h-14 px-8 text-base rounded-full shadow-xl hover:shadow-primary/25 transition-all hover:-translate-y-1"
            >
              <a href="#featured-courses">
                Começar a Aprender
                <ArrowRight className="ml-2 w-5 h-5" />
              </a>
            </Button>
            <Button
              size="lg"
              variant="outline"
              asChild
              className="h-14 px-8 text-base rounded-full bg-background/50 backdrop-blur-sm hover:bg-muted transition-all"
            >
              <a href="#categories">
                <PlayCircle className="mr-2 w-5 h-5 text-muted-foreground" />
                Ver como funciona
              </a>
            </Button>
          </div>

          {/* Social Proof */}
          <div
            className="mt-20 pt-10 border-t border-border/50 flex flex-col items-center animate-fade-in"
            style={{ animationDelay: '500ms' }}
          >
            <p className="text-sm font-medium text-muted-foreground mb-6 uppercase tracking-wider">
              Confiado por mais de 100.000 alunos e criadores
            </p>
            <div className="flex flex-wrap justify-center gap-8 md:gap-16 opacity-50 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-500">
              <img
                src="https://img.usecurling.com/i?q=stripe&color=solid-black"
                alt="Brand"
                className="h-8 object-contain dark:invert"
              />
              <img
                src="https://img.usecurling.com/i?q=spotify&color=solid-black"
                alt="Brand"
                className="h-8 object-contain dark:invert"
              />
              <img
                src="https://img.usecurling.com/i?q=netflix&color=solid-black"
                alt="Brand"
                className="h-8 object-contain dark:invert"
              />
              <img
                src="https://img.usecurling.com/i?q=google&color=solid-black"
                alt="Brand"
                className="h-8 object-contain dark:invert"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section id="categories" className="py-16 bg-muted/30 scroll-mt-20">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-10">
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight">
              Explore por Categorias
            </h2>
            <Button variant="ghost" className="text-primary hover:text-primary/80">
              Ver todas <ArrowRight className="ml-1 w-4 h-4" />
            </Button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {(CATEGORIES || []).map((category, idx) => (
              <div
                key={category?.id || idx}
                className="bg-card hover:bg-primary/5 border border-border/50 rounded-2xl p-6 flex flex-col items-center justify-center gap-3 cursor-pointer transition-all duration-300 hover:shadow-md hover:-translate-y-1 group animate-fade-in-up"
                style={{ animationDelay: `${idx * 100}ms` }}
              >
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center text-3xl group-hover:scale-110 transition-transform">
                  {category?.icon}
                </div>
                <h3 className="font-medium text-foreground">{category?.name}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Courses */}
      <section id="featured-courses" className="py-20 scroll-mt-20">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary/10 text-sm font-medium text-secondary mb-3">
                <Star className="w-4 h-4 fill-current" />
                <span>Em Destaque</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
                Cursos mais vendidos
              </h2>
              <p className="text-muted-foreground text-lg">
                Aprenda as habilidades mais requisitadas do mercado com especialistas que vivenciam
                o dia a dia da profissão.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {(MOCK_COURSES || []).map((course, idx) => (
              <div
                key={course?.id || idx}
                className="animate-fade-in-up"
                style={{ animationDelay: `${idx * 150}ms` }}
              >
                <CourseCard course={course} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-primary"></div>
        <div className="absolute inset-0 bg-[url('https://img.usecurling.com/p/1920/1080?q=abstract&color=blue')] mix-blend-overlay opacity-20 bg-cover bg-center"></div>

        <div className="container mx-auto px-4 relative z-10 text-center flex flex-col items-center">
          <ShieldCheck className="w-16 h-16 text-primary-foreground/80 mb-6" />
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-primary-foreground mb-6 max-w-3xl">
            Pronto para dar o próximo passo na sua carreira?
          </h2>
          <p className="text-primary-foreground/80 text-lg md:text-xl max-w-2xl mb-10">
            Junte-se a milhares de alunos e comece a transformar seu futuro hoje mesmo com acesso
            vitalício aos melhores conteúdos.
          </p>
          <Button
            size="lg"
            variant="secondary"
            asChild
            className="h-14 px-10 text-base font-semibold rounded-full shadow-2xl hover:scale-105 transition-transform"
          >
            <Link to="/">Criar Minha Conta Grátis</Link>
          </Button>{' '}
        </div>
      </section>
    </div>
  )
}

export default Index
