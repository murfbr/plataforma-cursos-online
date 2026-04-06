import { useParams, Link, useNavigate } from 'react-router-dom'
import { MOCK_COURSES } from '@/lib/mock-data'
import {
  Star,
  Users,
  Clock,
  Video,
  CheckCircle2,
  PlayCircle,
  FileText,
  ChevronRight,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { Separator } from '@/components/ui/separator'
import { useAppStore } from '@/stores/useAppStore'
import { toast } from '@/hooks/use-toast'
import NotFound from './NotFound'

const CourseDetail = () => {
  const { slug } = useParams<{ slug: string }>()
  const navigate = useNavigate()
  const { enroll, enrolledCourses } = useAppStore()

  const course = MOCK_COURSES.find((c) => c.slug === slug)

  if (!course) return <NotFound />

  const isEnrolled = enrolledCourses.includes(course.id)
  const totalLessons = course.modules.reduce((acc, mod) => acc + mod.lessons.length, 0)

  const handlePurchase = () => {
    // Simulate checkout
    enroll(course.id)
    toast({
      title: 'Compra aprovada!',
      description: 'Você já pode começar a estudar.',
    })
    navigate(`/learn/${course.slug}`)
  }

  return (
    <div className="w-full bg-background">
      {/* Hero Section */}
      <div className="bg-slate-900 text-slate-50 pt-16 pb-32 md:pb-48 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img
            src={course.thumbnail}
            alt="Background"
            className="w-full h-full object-cover blur-lg"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/80 to-slate-900/40"></div>

        <div className="container mx-auto px-4 relative z-10 flex flex-col md:flex-row gap-12">
          <div className="flex-1 md:pr-12 lg:pr-32 animate-fade-in-up">
            <div className="flex items-center gap-2 text-sm font-medium text-primary mb-4">
              <Link to="/" className="text-primary/80 hover:text-primary transition-colors">
                Home
              </Link>{' '}
              <ChevronRight className="w-3 h-3" />
              <span className="text-primary/80">{course.category}</span>{' '}
              <ChevronRight className="w-3 h-3" />
              <span>Detalhes do Curso</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-6 leading-tight">
              {course.title}
            </h1>
            <p className="text-lg text-slate-300 mb-8 leading-relaxed">{course.description}</p>

            <div className="flex flex-wrap items-center gap-6 text-sm text-slate-300">
              <div className="flex items-center gap-2">
                <div className="flex text-amber-400">
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                </div>
                <span className="font-semibold text-slate-100">{course.rating}</span>
                <span>(342 avaliações)</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4" />
                <span>{course.studentsCount.toLocaleString()} alunos</span>
              </div>
              <div className="flex items-center gap-2">
                <Avatar className="w-6 h-6 border border-slate-700">
                  <AvatarImage src={course.instructor.avatar} />
                  <AvatarFallback>IN</AvatarFallback>
                </Avatar>
                <span>
                  Criado por{' '}
                  <span className="font-medium text-slate-100">{course.instructor.name}</span>
                </span>
              </div>
            </div>
          </div>

          <div className="w-full md:w-80 lg:w-96 flex-shrink-0 hidden md:block">
            {/* Desktop floating card placeholder to reserve space */}
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 pb-24 relative">
        <div className="flex flex-col md:flex-row gap-12">
          {/* Main Content */}
          <div className="flex-1 mt-8 md:-mt-12 lg:-mt-20 relative z-10 space-y-12 max-w-3xl">
            {/* What you will learn */}
            <Card
              className="border-none shadow-md overflow-hidden bg-card/80 backdrop-blur-sm animate-fade-in-up"
              style={{ animationDelay: '100ms' }}
            >
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold mb-6">O que você vai aprender</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    'Dominar os conceitos fundamentais com facilidade',
                    'Construir projetos reais para o seu portfólio',
                    'Melhores práticas exigidas pelo mercado de trabalho',
                    'Acesso a uma comunidade exclusiva de alunos',
                    'Certificado de conclusão reconhecido',
                    'Suporte direto com o instrutor',
                  ].map((item, i) => (
                    <div key={i} className="flex gap-3">
                      <CheckCircle2 className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
                      <span className="text-sm text-muted-foreground">{item}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Curriculum */}
            <div className="animate-fade-in-up" style={{ animationDelay: '200ms' }}>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold">Conteúdo do Curso</h2>
                <div className="text-sm text-muted-foreground flex items-center gap-4">
                  <span>{course.modules.length} seções</span>
                  <span className="w-1 h-1 rounded-full bg-muted-foreground/50"></span>
                  <span>{totalLessons} aulas</span>
                </div>
              </div>

              <div className="border border-border/50 rounded-xl overflow-hidden bg-card shadow-sm">
                <Accordion type="multiple" defaultValue={['m1']} className="w-full">
                  {course.modules.map((module) => (
                    <AccordionItem
                      key={module.id}
                      value={module.id}
                      className="border-b border-border/50 last:border-0 px-2"
                    >
                      <AccordionTrigger className="hover:no-underline py-4 px-4 hover:bg-muted/50 rounded-lg transition-colors">
                        <div className="flex flex-col items-start text-left">
                          <span className="font-semibold text-base">{module.title}</span>
                          <span className="text-xs text-muted-foreground font-normal mt-1">
                            {module.lessons.length} aulas
                          </span>
                        </div>
                      </AccordionTrigger>
                      <AccordionContent className="px-4 pb-4 pt-2">
                        <ul className="space-y-3">
                          {module.lessons.map((lesson) => (
                            <li key={lesson.id} className="flex items-start justify-between group">
                              <div className="flex items-start gap-3">
                                {lesson.type === 'video' ? (
                                  <PlayCircle className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors shrink-0 mt-0.5" />
                                ) : (
                                  <FileText className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors shrink-0 mt-0.5" />
                                )}
                                <span className="text-sm text-foreground/90 group-hover:text-primary transition-colors cursor-pointer">
                                  {lesson.title}
                                </span>
                              </div>
                              <span className="text-xs text-muted-foreground whitespace-nowrap">
                                {lesson.duration}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            </div>

            {/* Instructor */}
            <div className="animate-fade-in-up" style={{ animationDelay: '300ms' }}>
              <h2 className="text-2xl font-bold mb-6">Conheça o Instrutor</h2>
              <div className="flex flex-col sm:flex-row gap-6 items-start">
                <Avatar className="w-24 h-24 border-4 border-background shadow-lg">
                  <AvatarImage src={course.instructor.avatar} />
                  <AvatarFallback>IN</AvatarFallback>
                </Avatar>
                <div>
                  <h3 className="text-xl font-bold">{course.instructor.name}</h3>
                  <p className="text-primary font-medium text-sm mb-4">
                    Especialista em {course.category}
                  </p>
                  <p className="text-muted-foreground leading-relaxed text-sm">
                    {course.instructor.bio} Com mais de 10 anos de mercado, já ajudou milhares de
                    alunos a conquistarem suas vagas dos sonhos através de uma metodologia prática e
                    direta ao ponto.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Floating Purchase Card */}
          <div
            className="w-full md:w-80 lg:w-96 md:-mt-48 lg:-mt-56 relative z-30 animate-fade-in-up"
            style={{ animationDelay: '150ms' }}
          >
            <Card className="border border-border/50 shadow-2xl rounded-2xl overflow-hidden sticky top-24 bg-card/95 backdrop-blur-xl">
              <div className="aspect-video relative group overflow-hidden bg-slate-100 flex items-center justify-center border-b border-border/50">
                <img
                  src={course.thumbnail}
                  alt=""
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <Button
                    size="icon"
                    variant="secondary"
                    className="w-16 h-16 rounded-full bg-white/90 text-primary hover:scale-110 transition-transform shadow-xl"
                  >
                    <PlayCircle className="w-8 h-8 ml-1" />
                  </Button>
                </div>
              </div>

              <CardContent className="p-6">
                <div className="text-3xl font-bold text-foreground mb-6">
                  R$ {course.price.toFixed(2).replace('.', ',')}
                </div>

                {isEnrolled ? (
                  <Button
                    className="w-full h-14 text-base font-semibold rounded-xl"
                    size="lg"
                    onClick={() => navigate(`/learn/${course.slug}`)}
                  >
                    Continuar Curso <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                ) : (
                  <div className="space-y-3">
                    <Button
                      className="w-full h-14 text-base font-semibold rounded-xl shadow-lg shadow-primary/25 hover:-translate-y-0.5 transition-all"
                      size="lg"
                      onClick={handlePurchase}
                    >
                      Comprar Agora
                    </Button>
                    <p className="text-center text-xs text-muted-foreground mt-2">
                      Garantia de 7 dias ou seu dinheiro de volta
                    </p>
                  </div>
                )}

                <Separator className="my-6" />

                <div className="space-y-4">
                  <h4 className="font-semibold text-sm">Este curso inclui:</h4>
                  <ul className="space-y-3 text-sm text-muted-foreground">
                    <li className="flex items-center gap-3">
                      <Video className="w-4 h-4 text-primary" /> {totalLessons} aulas em vídeo HD
                    </li>
                    <li className="flex items-center gap-3">
                      <FileText className="w-4 h-4 text-primary" /> 15 materiais complementares
                    </li>
                    <li className="flex items-center gap-3">
                      <Clock className="w-4 h-4 text-primary" /> Acesso vitalício ao conteúdo
                    </li>
                    <li className="flex items-center gap-3">
                      <CheckCircle2 className="w-4 h-4 text-primary" /> Certificado de conclusão
                    </li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CourseDetail
