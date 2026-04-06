import { Link, useNavigate } from 'react-router-dom'
import { Star, User, Clock, BookOpen } from 'lucide-react'
import { Card, CardContent, CardFooter } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Course } from '@/lib/mock-data'
import { Progress } from '@/components/ui/progress'
import { formatCurrency, cn } from '@/lib/utils'
import { buttonVariants } from '@/components/ui/button'
import { useAppStore } from '@/stores/useAppStore'

interface CourseCardProps {
  course: Course
  progress?: number
  isEnrolled?: boolean
}

export function CourseCard({ course, progress, isEnrolled }: CourseCardProps) {
  const navigate = useNavigate()
  const { enroll } = useAppStore()
  const totalLessons =
    course?.modules?.reduce((acc, mod) => acc + (mod?.lessons?.length || 0), 0) || 0

  const handleBuyNow = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (course?.id) {
      enroll(course.id)
    }
    navigate('/payment/success')
  }

  return (
    <Link
      to={isEnrolled ? `/learn/${course?.slug || ''}` : `/course/${course?.slug || ''}`}
      className="group block h-full"
    >
      <Card className="h-full overflow-hidden transition-all duration-300 hover:shadow-elevation hover:-translate-y-1 bg-card/50 backdrop-blur-sm border-border/50">
        <div className="relative aspect-video overflow-hidden">
          <img
            src={course?.thumbnail}
            alt={course?.title || 'Curso'}
            className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
          />
          <Badge className="absolute top-3 left-3 bg-background/80 text-foreground backdrop-blur-md hover:bg-background/90 border-none shadow-sm">
            {course?.category}
          </Badge>
        </div>
        <CardContent className="p-5">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center text-sm text-muted-foreground gap-1.5">
              <User className="w-4 h-4" />
              <span className="truncate max-w-[120px]">
                {course?.instructor?.name || 'Instrutor'}
              </span>
            </div>
            {!isEnrolled && (
              <div className="flex items-center text-sm font-medium text-amber-500 gap-1">
                <Star className="w-4 h-4 fill-current" />
                {course?.rating || 0}
              </div>
            )}
          </div>
          <h3 className="font-semibold text-lg leading-tight mb-2 group-hover:text-primary transition-colors line-clamp-2">
            {course?.title || 'Curso'}
          </h3>

          {isEnrolled && progress !== undefined ? (
            <div className="mt-4 space-y-2">
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>Progresso</span>
                <span className="font-medium text-foreground">{progress}%</span>
              </div>
              <Progress value={progress} className="h-2" />
            </div>
          ) : (
            <div className="flex items-center gap-4 mt-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-1">
                <BookOpen className="w-4 h-4" />
                <span>{totalLessons} aulas</span>
              </div>
              <div className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                <span>Acesso vitalício</span>
              </div>
            </div>
          )}
        </CardContent>
        {!isEnrolled && (
          <CardFooter className="p-5 pt-0 border-t border-border/50 flex items-center justify-between mt-auto relative z-10">
            <span className="text-xl font-bold text-foreground">
              {formatCurrency(course?.price || 0)}
            </span>
            <div
              onClick={handleBuyNow}
              className={cn(
                buttonVariants({ size: 'sm' }),
                'cursor-pointer font-medium shadow-sm transition-transform hover:-translate-y-0.5',
              )}
            >
              Comprar Agora
            </div>
          </CardFooter>
        )}
      </Card>
    </Link>
  )
}
