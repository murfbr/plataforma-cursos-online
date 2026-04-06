import { useAppStore } from '@/stores/useAppStore'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import { MoreHorizontal, PlusCircle, PenSquare } from 'lucide-react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Navigate, Link } from 'react-router-dom'
import { MOCK_COURSES } from '@/lib/mock-data'

const CreatorCourses = () => {
  const { role } = useAppStore()

  if (role !== 'creator') return <Navigate to="/" />

  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Meus Produtos</h1>
          <p className="text-muted-foreground">Gerencie seus cursos e infoprodutos.</p>
        </div>
        <Button className="shadow-md rounded-full px-6" asChild>
          <Link to="/creator/courses/new">
            <PlusCircle className="mr-2 w-4 h-4" />
            Novo Produto
          </Link>
        </Button>
      </div>

      <Card className="shadow-sm border-border/50 overflow-hidden">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader className="bg-muted/50">
              <TableRow>
                <TableHead className="w-[300px] md:w-[400px]">Curso</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Preço</TableHead>
                <TableHead>Alunos</TableHead>
                <TableHead>Avaliação</TableHead>
                <TableHead className="text-right">Ações</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {MOCK_COURSES.map((course) => (
                <TableRow key={course.id} className="group">
                  <TableCell className="font-medium">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-lg bg-muted shrink-0 overflow-hidden">
                        <img src={course.thumbnail} alt="" className="w-full h-full object-cover" />
                      </div>
                      <span className="line-clamp-2">{course.title}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant="default"
                      className="bg-secondary/20 text-secondary hover:bg-secondary/30 border-none font-semibold"
                    >
                      Publicado
                    </Badge>
                  </TableCell>
                  <TableCell>R$ {course.price.toFixed(2).replace('.', ',')}</TableCell>
                  <TableCell>{course.studentsCount}</TableCell>
                  <TableCell className="flex items-center h-16 gap-1">
                    {course.rating} <span className="text-amber-500 text-lg">★</span>
                  </TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button
                          variant="ghost"
                          className="h-8 w-8 p-0 opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem asChild className="cursor-pointer">
                          <Link to={`/creator/courses/${course.id}`}>
                            <PenSquare className="mr-2 h-4 w-4" /> Editar Conteúdo
                          </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem className="cursor-pointer text-destructive">
                          Despublicar
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </Card>
    </div>
  )
}

export default CreatorCourses
