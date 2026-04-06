import { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { MOCK_COURSES, Lesson } from '@/lib/mock-data'
import { useAppStore } from '@/stores/useAppStore'
import NotFound from './NotFound'
import {
  PlayCircle,
  FileText,
  CheckCircle2,
  Circle,
  ChevronLeft,
  Menu,
  ArrowRight,
  MessageSquare,
  Download,
  Maximize,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { Separator } from '@/components/ui/separator'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { toast } from '@/hooks/use-toast'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { cn } from '@/lib/utils'
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarProvider,
  SidebarInset,
  SidebarTrigger,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarMenuSub,
  SidebarMenuSubItem,
  SidebarMenuSubButton,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarGroupContent,
} from '@/components/ui/sidebar'
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible'
import { ChevronDown } from 'lucide-react'

const Learn = () => {
  const { slug, lessonId } = useParams<{ slug: string; lessonId?: string }>()
  const navigate = useNavigate()
  const { enrolledCourses, markLessonComplete, isLessonCompleted, getCourseProgress } =
    useAppStore()

  const course = MOCK_COURSES.find((c) => c.slug === slug)

  // Quiz state
  const [selectedOption, setSelectedOption] = useState<number | null>(null)
  const [quizSubmitted, setQuizSubmitted] = useState(false)

  const allLessons = course?.modules.flatMap((m) => m.lessons) || []
  const currentLessonId = lessonId || allLessons[0]?.id
  const currentLesson = allLessons.find((l) => l.id === currentLessonId) || allLessons[0]

  // Auto-redirect if not enrolled
  useEffect(() => {
    if (course && !enrolledCourses.includes(course.id)) {
      navigate(`/course/${course.slug}`)
    }
  }, [course, enrolledCourses, navigate])

  // Reset quiz state when changing lessons
  useEffect(() => {
    setSelectedOption(null)
    setQuizSubmitted(false)
  }, [currentLesson?.id])

  if (!course || !enrolledCourses.includes(course.id) || !currentLesson) return <NotFound />

  const currentLessonIndex = allLessons.findIndex((l) => l.id === currentLesson.id)
  const nextLesson = allLessons[currentLessonIndex + 1]
  const prevLesson = allLessons[currentLessonIndex - 1]

  const totalLessons = allLessons.length
  const progress = getCourseProgress(course.id, totalLessons)

  const handleComplete = () => {
    markLessonComplete(course.id, currentLesson.id, true)
    toast({
      title: 'Aula concluída!',
      description: 'Progresso salvo com sucesso.',
    })
    if (nextLesson) {
      setTimeout(() => navigate(`/learn/${course.slug}/${nextLesson.id}`), 1000)
    }
  }

  const handleQuizSubmit = () => {
    if (selectedOption === null || !currentLesson.quiz) return

    setQuizSubmitted(true)
    const isCorrect = selectedOption === currentLesson.quiz[0].correctAnswer

    if (isCorrect) {
      handleComplete()
    } else {
      toast({
        variant: 'destructive',
        title: 'Resposta Incorreta',
        description: 'Tente novamente para avançar.',
      })
    }
  }

  return (
    <SidebarProvider defaultOpen={true}>
      <div className="flex h-screen w-full bg-background overflow-hidden">
        {/* Left Sidebar */}
        <Sidebar className="border-r border-border/50 bg-card z-20">
          <SidebarHeader className="p-4 border-b border-border/50 bg-card">
            <Link
              to="/my-courses"
              className="flex items-center text-sm text-muted-foreground hover:text-foreground mb-4 transition-colors"
            >
              <ChevronLeft className="w-4 h-4 mr-1" /> Voltar para Meus Cursos
            </Link>
            <h2 className="font-bold text-lg leading-tight line-clamp-2 mb-3">{course.title}</h2>
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>Progresso</span>
                <span>{progress}%</span>
              </div>
              <Progress value={progress} className="h-1.5 bg-muted" />
            </div>
          </SidebarHeader>
          <SidebarContent className="p-0 custom-scrollbar">
            <SidebarGroup className="p-0">
              <SidebarMenu>
                {course.modules.map((module, mIdx) => (
                  <Collapsible
                    key={module.id}
                    defaultOpen={mIdx === 0}
                    className="group/collapsible"
                  >
                    <SidebarMenuItem>
                      <CollapsibleTrigger asChild>
                        <SidebarMenuButton className="w-full flex justify-between p-4 h-auto border-b border-border/50 hover:bg-muted/50 rounded-none">
                          <div className="flex flex-col items-start gap-1">
                            <span className="font-medium text-sm text-foreground">
                              {module.title}
                            </span>
                            <span className="text-xs text-muted-foreground">
                              {module.lessons.length} aulas
                            </span>
                          </div>
                          <ChevronDown className="w-4 h-4 text-muted-foreground transition-transform duration-200 group-data-[state=open]/collapsible:rotate-180" />
                        </SidebarMenuButton>
                      </CollapsibleTrigger>
                      <CollapsibleContent>
                        <SidebarMenuSub className="m-0 border-none p-0 bg-muted/10">
                          {module.lessons.map((lesson) => {
                            const isCompleted = isLessonCompleted(course.id, lesson.id)
                            const isActive = currentLesson.id === lesson.id

                            return (
                              <SidebarMenuSubItem key={lesson.id} className="m-0">
                                <SidebarMenuSubButton
                                  asChild
                                  isActive={isActive}
                                  className={cn(
                                    'h-auto p-3 pl-6 rounded-none cursor-pointer border-l-2',
                                    isActive
                                      ? 'border-primary bg-primary/5 text-primary'
                                      : 'border-transparent hover:bg-muted',
                                  )}
                                  onClick={() => navigate(`/learn/${course.slug}/${lesson.id}`)}
                                >
                                  <div className="flex items-start gap-3 w-full">
                                    <div className="mt-0.5 shrink-0">
                                      {isCompleted ? (
                                        <CheckCircle2 className="w-4 h-4 text-secondary" />
                                      ) : lesson.type === 'video' ? (
                                        <PlayCircle
                                          className={cn(
                                            'w-4 h-4',
                                            isActive ? 'text-primary' : 'text-muted-foreground',
                                          )}
                                        />
                                      ) : (
                                        <FileText
                                          className={cn(
                                            'w-4 h-4',
                                            isActive ? 'text-primary' : 'text-muted-foreground',
                                          )}
                                        />
                                      )}
                                    </div>
                                    <div className="flex flex-col gap-1 w-full overflow-hidden">
                                      <span
                                        className={cn(
                                          'text-sm font-medium leading-tight',
                                          isActive ? 'text-primary' : 'text-foreground/80',
                                          isCompleted && !isActive && 'text-muted-foreground',
                                        )}
                                      >
                                        {lesson.title}
                                      </span>
                                      <span className="text-xs text-muted-foreground">
                                        {lesson.duration}
                                      </span>
                                    </div>
                                  </div>
                                </SidebarMenuSubButton>
                              </SidebarMenuSubItem>
                            )
                          })}
                        </SidebarMenuSub>
                      </CollapsibleContent>
                    </SidebarMenuItem>
                  </Collapsible>
                ))}
              </SidebarMenu>
            </SidebarGroup>
          </SidebarContent>
        </Sidebar>

        {/* Main Content Area */}
        <SidebarInset className="flex flex-col h-screen overflow-hidden bg-background">
          {/* Top Bar */}
          <header className="h-14 shrink-0 border-b border-border/50 bg-background/80 backdrop-blur-md flex items-center justify-between px-4 z-10">
            <div className="flex items-center gap-4">
              <SidebarTrigger className="hover:bg-muted" />
              <div className="h-4 w-px bg-border hidden md:block"></div>
              <h1 className="text-sm font-medium text-foreground hidden sm:block truncate">
                {currentLesson.title}
              </h1>
            </div>
            <div className="flex items-center gap-2">
              {isLessonCompleted(course.id, currentLesson.id) ? (
                <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-secondary/10 text-secondary text-sm font-medium">
                  <CheckCircle2 className="w-4 h-4" /> Concluída
                </div>
              ) : (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => markLessonComplete(course.id, currentLesson.id, true)}
                  className="hidden md:flex"
                >
                  <CheckCircle2 className="w-4 h-4 mr-2" /> Marcar como concluída
                </Button>
              )}
            </div>
          </header>

          {/* Scrollable Content */}
          <div className="flex-1 overflow-y-auto">
            <div className="max-w-5xl mx-auto w-full">
              {/* Video or Quiz Container */}
              <div className="w-full bg-black md:rounded-b-xl overflow-hidden aspect-video relative flex items-center justify-center shadow-2xl">
                {currentLesson.type === 'video' ? (
                  <>
                    {/* Fake Video Player UI */}
                    <img
                      src={`https://img.usecurling.com/p/1280/720?q=${course.category.toLowerCase()}&color=black`}
                      alt="Video Poster"
                      className="absolute inset-0 w-full h-full object-cover opacity-60"
                    />
                    <div className="absolute inset-0 flex flex-col justify-between p-4">
                      <div className="flex justify-end">
                        <Button
                          variant="ghost"
                          size="icon"
                          className="text-white hover:bg-white/20 rounded-full"
                        >
                          <Maximize className="w-5 h-5" />
                        </Button>
                      </div>
                      <div className="flex items-center justify-center flex-1">
                        <button className="w-20 h-20 rounded-full bg-primary/90 text-primary-foreground flex items-center justify-center hover:scale-110 hover:bg-primary transition-all shadow-xl shadow-primary/30">
                          <PlayCircle className="w-10 h-10 ml-1" />
                        </button>
                      </div>
                      {/* Fake Controls */}
                      <div className="bg-black/60 backdrop-blur-md rounded-lg p-3 flex items-center gap-4 text-white/90">
                        <PlayCircle className="w-5 h-5 cursor-pointer hover:text-white" />
                        <div className="flex-1 h-1.5 bg-white/30 rounded-full relative cursor-pointer">
                          <div className="absolute top-0 left-0 h-full w-1/3 bg-primary rounded-full relative">
                            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full shadow-sm"></div>
                          </div>
                        </div>
                        <span className="text-xs font-mono">04:20 / {currentLesson.duration}</span>
                      </div>
                    </div>
                  </>
                ) : (
                  <div className="absolute inset-0 bg-card border-b border-border/50 flex flex-col items-center justify-center p-8 text-center animate-fade-in">
                    <FileText className="w-16 h-16 text-primary/50 mb-6" />
                    <h2 className="text-2xl font-bold mb-2">Quiz: {currentLesson.title}</h2>
                    <p className="text-muted-foreground mb-8">
                      Teste seus conhecimentos para prosseguir.
                    </p>
                  </div>
                )}
              </div>

              {/* Content Below Player */}
              <div className="p-4 md:p-8">
                {currentLesson.type === 'quiz' && currentLesson.quiz ? (
                  <div className="max-w-2xl mx-auto bg-card border border-border/50 rounded-2xl p-6 md:p-10 shadow-sm animate-fade-in-up">
                    <div className="mb-8">
                      <span className="text-sm font-medium text-primary mb-2 block">
                        Pergunta 1 de 1
                      </span>
                      <h3 className="text-xl font-semibold leading-relaxed">
                        {currentLesson.quiz[0].text}
                      </h3>
                    </div>

                    <div className="space-y-3 mb-8">
                      {currentLesson.quiz[0].options.map((option, idx) => (
                        <button
                          key={idx}
                          disabled={quizSubmitted}
                          onClick={() => setSelectedOption(idx)}
                          className={cn(
                            'w-full text-left p-4 rounded-xl border transition-all duration-200 flex items-center gap-3',
                            selectedOption === idx
                              ? 'border-primary bg-primary/5 ring-1 ring-primary/20'
                              : 'border-border/50 hover:border-primary/50 hover:bg-muted/50',
                            quizSubmitted &&
                              idx === currentLesson.quiz![0].correctAnswer &&
                              'border-secondary bg-secondary/10 ring-1 ring-secondary/20',
                            quizSubmitted &&
                              selectedOption === idx &&
                              idx !== currentLesson.quiz![0].correctAnswer &&
                              'border-destructive bg-destructive/10 ring-1 ring-destructive/20',
                          )}
                        >
                          <div
                            className={cn(
                              'w-5 h-5 rounded-full border flex items-center justify-center shrink-0',
                              selectedOption === idx ? 'border-primary' : 'border-muted-foreground',
                              quizSubmitted &&
                                idx === currentLesson.quiz![0].correctAnswer &&
                                'border-secondary',
                              quizSubmitted &&
                                selectedOption === idx &&
                                idx !== currentLesson.quiz![0].correctAnswer &&
                                'border-destructive',
                            )}
                          >
                            {selectedOption === idx && (
                              <div
                                className={cn(
                                  'w-2.5 h-2.5 rounded-full',
                                  quizSubmitted && idx === currentLesson.quiz![0].correctAnswer
                                    ? 'bg-secondary'
                                    : quizSubmitted && selectedOption === idx
                                      ? 'bg-destructive'
                                      : 'bg-primary',
                                )}
                              />
                            )}
                          </div>
                          <span className="text-sm md:text-base font-medium">{option}</span>
                        </button>
                      ))}
                    </div>

                    <div className="flex items-center justify-between">
                      <p className="text-sm text-muted-foreground">
                        {quizSubmitted &&
                          selectedOption === currentLesson.quiz[0].correctAnswer && (
                            <span className="text-secondary font-medium flex items-center">
                              <CheckCircle2 className="w-4 h-4 mr-1" /> Resposta Correta!
                            </span>
                          )}
                      </p>
                      {!quizSubmitted ? (
                        <Button
                          size="lg"
                          disabled={selectedOption === null}
                          onClick={handleQuizSubmit}
                          className="rounded-full px-8 shadow-md"
                        >
                          Responder
                        </Button>
                      ) : (
                        selectedOption === currentLesson.quiz[0].correctAnswer &&
                        nextLesson && (
                          <Button
                            size="lg"
                            onClick={() => navigate(`/learn/${course.slug}/${nextLesson.id}`)}
                            className="rounded-full px-8 shadow-md group"
                          >
                            Próxima Aula{' '}
                            <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                          </Button>
                        )
                      )}
                    </div>
                  </div>
                ) : (
                  <>
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
                      <div>
                        <h2 className="text-2xl md:text-3xl font-bold tracking-tight mb-2">
                          {currentLesson.title}
                        </h2>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <span className="flex items-center">
                            <Avatar className="w-5 h-5 mr-2">
                              <AvatarImage src={course.instructor.avatar} />
                            </Avatar>
                            {course.instructor.name}
                          </span>
                          <span>{currentLesson.duration}</span>
                        </div>
                      </div>

                      <div className="flex gap-2 w-full sm:w-auto">
                        <Button
                          variant="outline"
                          disabled={!prevLesson}
                          onClick={() =>
                            prevLesson && navigate(`/learn/${course.slug}/${prevLesson.id}`)
                          }
                        >
                          Anterior
                        </Button>
                        <Button
                          disabled={!nextLesson}
                          onClick={() => {
                            handleComplete()
                            if (nextLesson) navigate(`/learn/${course.slug}/${nextLesson.id}`)
                          }}
                        >
                          Próxima <ArrowRight className="w-4 h-4 ml-1" />
                        </Button>
                      </div>
                    </div>

                    <Tabs defaultValue="desc" className="w-full">
                      <TabsList className="w-full sm:w-auto grid grid-cols-3 bg-muted/50 p-1 rounded-xl mb-8">
                        <TabsTrigger value="desc" className="rounded-lg">
                          Visão Geral
                        </TabsTrigger>
                        <TabsTrigger value="mat" className="rounded-lg">
                          Materiais
                        </TabsTrigger>
                        <TabsTrigger value="com" className="rounded-lg">
                          Dúvidas (12)
                        </TabsTrigger>
                      </TabsList>

                      <TabsContent
                        value="desc"
                        className="prose prose-slate dark:prose-invert max-w-none animate-fade-in"
                      >
                        <p className="text-lg leading-relaxed text-foreground/80">
                          {currentLesson.content || course.description}
                        </p>
                      </TabsContent>

                      <TabsContent value="mat" className="animate-fade-in">
                        <div className="grid gap-3">
                          {[1, 2].map((i) => (
                            <div
                              key={i}
                              className="flex items-center justify-between p-4 border border-border/50 rounded-xl hover:bg-muted/50 transition-colors"
                            >
                              <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
                                  <FileText className="w-5 h-5" />
                                </div>
                                <div>
                                  <p className="font-medium text-sm">
                                    Material Complementar {i}.pdf
                                  </p>
                                  <p className="text-xs text-muted-foreground">2.4 MB</p>
                                </div>
                              </div>
                              <Button variant="ghost" size="icon" className="rounded-full">
                                <Download className="w-4 h-4" />
                              </Button>
                            </div>
                          ))}
                        </div>
                      </TabsContent>

                      <TabsContent value="com" className="animate-fade-in space-y-6">
                        <div className="flex gap-4">
                          <Avatar className="w-10 h-10 shrink-0">
                            <AvatarImage src="https://img.usecurling.com/ppl/thumbnail?seed=user" />
                          </Avatar>
                          <div className="flex-1 bg-muted/30 border border-border/50 rounded-2xl p-4 focus-within:ring-1 ring-primary transition-shadow">
                            <textarea
                              className="w-full bg-transparent resize-none outline-none text-sm placeholder:text-muted-foreground"
                              rows={2}
                              placeholder="Ficou com alguma dúvida? Envie aqui..."
                            />
                            <div className="flex justify-end mt-2">
                              <Button size="sm">Enviar</Button>
                            </div>
                          </div>
                        </div>

                        <Separator />

                        <div className="space-y-6">
                          <div className="flex gap-4">
                            <Avatar className="w-10 h-10 shrink-0">
                              <AvatarImage src="https://img.usecurling.com/ppl/thumbnail?seed=other1" />
                            </Avatar>
                            <div>
                              <div className="flex items-baseline gap-2 mb-1">
                                <span className="font-medium text-sm">Carlos Santos</span>
                                <span className="text-xs text-muted-foreground">há 2 dias</span>
                              </div>
                              <p className="text-sm text-foreground/80 leading-relaxed mb-2">
                                Alguém sabe como faço para implementar essa mesma lógica usando
                                Redux ao invés de Zustand?
                              </p>
                              <div className="flex items-center gap-4 text-xs text-muted-foreground font-medium">
                                <button className="hover:text-primary transition-colors">
                                  Responder
                                </button>
                                <button className="hover:text-primary transition-colors">
                                  Útil (3)
                                </button>
                              </div>

                              {/* Reply */}
                              <div className="flex gap-4 mt-4 bg-muted/30 p-3 rounded-xl border border-border/50">
                                <Avatar className="w-8 h-8 shrink-0 border border-primary">
                                  <AvatarImage src={course.instructor.avatar} />
                                </Avatar>
                                <div>
                                  <div className="flex items-baseline gap-2 mb-1">
                                    <span className="font-medium text-sm text-primary">
                                      {course.instructor.name}
                                    </span>
                                    <span className="text-[10px] bg-primary/10 text-primary px-1.5 py-0.5 rounded">
                                      Instrutor
                                    </span>
                                    <span className="text-xs text-muted-foreground">há 1 dia</span>
                                  </div>
                                  <p className="text-sm text-foreground/80 leading-relaxed">
                                    Excelente pergunta! A lógica seria bem parecida, mas você
                                    precisaria criar as Actions e Reducers separadamente. Vou deixar
                                    um link nos materiais de apoio com um exemplo prático.
                                  </p>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </TabsContent>
                    </Tabs>
                  </>
                )}
              </div>
            </div>
          </div>
        </SidebarInset>
      </div>
    </SidebarProvider>
  )
}

export default Learn
