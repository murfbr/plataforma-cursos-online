import { useAppStore } from '@/stores/useAppStore'
import { MOCK_COURSES } from '@/lib/mock-data'
import { CourseCard } from '@/components/CourseCard'
import { BookOpen, Search } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'

const MyCourses = () => {
  const { enrolledCourses, getCourseProgress } = useAppStore()

  const myCoursesData = MOCK_COURSES.filter((c) => enrolledCourses.includes(c.id))

  return (
    <div className="container mx-auto px-4 py-8 md:py-12 flex-1">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-10">
        <div>
          <h1 className="text-3xl font-bold tracking-tight mb-2">Meus Aprendizados</h1>
          <p className="text-muted-foreground">Continue de onde parou e acompanhe sua evolução.</p>
        </div>

        <div className="relative w-full md:w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Buscar em meus cursos..." className="pl-10" />
        </div>
      </div>

      {myCoursesData.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-center bg-muted/30 rounded-2xl border border-border/50 border-dashed">
          <div className="w-20 h-20 bg-muted rounded-full flex items-center justify-center mb-4">
            <BookOpen className="w-10 h-10 text-muted-foreground" />
          </div>
          <h3 className="text-xl font-semibold mb-2">Nenhum curso encontrado</h3>
          <p className="text-muted-foreground max-w-md mb-6">
            Você ainda não está matriculado em nenhum curso. Explore o marketplace e comece a
            aprender agora mesmo.
          </p>
          <Button asChild>
            <Link to="/">Explorar Cursos</Link>
          </Button>
        </div>
      ) : (
        <Tabs defaultValue="all" className="w-full">
          <TabsList className="mb-8">
            <TabsTrigger value="all">Todos ({myCoursesData.length})</TabsTrigger>
            <TabsTrigger value="in-progress">Em Andamento</TabsTrigger>
            <TabsTrigger value="completed">Concluídos</TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="m-0">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {myCoursesData.map((course, idx) => {
                const totalLessons = course.modules.reduce(
                  (acc, mod) => acc + mod.lessons.length,
                  0,
                )
                const progress = getCourseProgress(course.id, totalLessons)

                return (
                  <div
                    key={course.id}
                    className="animate-fade-in-up"
                    style={{ animationDelay: `${idx * 100}ms` }}
                  >
                    <CourseCard course={course} isEnrolled={true} progress={progress} />
                  </div>
                )
              })}
            </div>
          </TabsContent>
          <TabsContent value="in-progress">
            <p className="text-muted-foreground py-10 text-center">
              Implementação de filtro real aqui.
            </p>
          </TabsContent>
          <TabsContent value="completed">
            <p className="text-muted-foreground py-10 text-center">Nenhum curso concluído ainda.</p>
          </TabsContent>
        </Tabs>
      )}
    </div>
  )
}

export default MyCourses
