import { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { useAppStore } from '@/stores/useAppStore'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  ArrowLeft,
  Image as ImageIcon,
  Plus,
  Trash2,
  GripVertical,
  PlayCircle,
  FileText,
  Save,
  PenSquare,
} from 'lucide-react'
import { MOCK_COURSES, CATEGORIES, Module } from '@/lib/mock-data'
import { toast } from 'sonner'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'

const CourseEditor = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { role } = useAppStore()

  const isNew = !id || id === 'new'
  const course = MOCK_COURSES.find((c) => c.id === id)

  const [title, setTitle] = useState(course?.title || '')
  const [description, setDescription] = useState(course?.description || '')
  const [price, setPrice] = useState(course?.price?.toString() || '')
  const [category, setCategory] = useState(course?.category || '')
  const [isUploading, setIsUploading] = useState(false)
  const [thumbnail, setThumbnail] = useState(course?.thumbnail || '')

  const [modules, setModules] = useState<Module[]>(
    course?.modules || [{ id: 'm1', title: 'Módulo de Introdução', lessons: [] }],
  )

  useEffect(() => {
    if (role !== 'creator') {
      navigate('/')
    }
  }, [role, navigate])

  const handleSave = () => {
    if (!title) {
      toast.error('O título do produto é obrigatório.')
      return
    }
    toast.success(isNew ? 'Produto criado com sucesso!' : 'Produto atualizado com sucesso!')
    navigate('/creator/courses')
  }

  const handleImageUpload = () => {
    setIsUploading(true)
    setTimeout(() => {
      setThumbnail('https://img.usecurling.com/p/800/450?q=education&color=blue')
      setIsUploading(false)
      toast.success('Imagem carregada com sucesso!')
    }, 1500)
  }

  const addModule = () => {
    setModules([...modules, { id: `m${Date.now()}`, title: 'Novo Módulo', lessons: [] }])
  }

  const addLesson = (moduleId: string, type: 'video' | 'quiz') => {
    setModules(
      modules.map((m) => {
        if (m.id === moduleId) {
          return {
            ...m,
            lessons: [
              ...m.lessons,
              {
                id: `l${Date.now()}`,
                title: type === 'video' ? 'Nova Aula' : 'Novo Quiz',
                type,
                duration: '00:00',
              },
            ],
          }
        }
        return m
      }),
    )
  }

  const removeLesson = (moduleId: string, lessonId: string) => {
    setModules(
      modules.map((m) => {
        if (m.id === moduleId) {
          return {
            ...m,
            lessons: m.lessons.filter((l) => l.id !== lessonId),
          }
        }
        return m
      }),
    )
  }

  if (role !== 'creator') return null

  return (
    <div className="container mx-auto px-4 py-8 max-w-5xl animate-fade-in-up">
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-8">
        <Button variant="ghost" size="icon" asChild className="shrink-0">
          <Link to="/creator/courses">
            <ArrowLeft className="w-5 h-5" />
          </Link>
        </Button>
        <div className="flex-1">
          <h1 className="text-3xl font-bold tracking-tight">
            {isNew ? 'Novo Produto' : 'Editar Produto'}
          </h1>
          <p className="text-muted-foreground">
            Preencha os detalhes e adicione o conteúdo do seu infoproduto.
          </p>
        </div>
        <div className="w-full sm:w-auto mt-4 sm:mt-0">
          <Button onClick={handleSave} className="w-full sm:w-auto gap-2 rounded-full shadow-sm">
            <Save className="w-4 h-4" /> Salvar Alterações
          </Button>
        </div>
      </div>

      <Tabs defaultValue="details" className="w-full">
        <TabsList className="mb-6 bg-muted/50 p-1">
          <TabsTrigger value="details" className="rounded-md">
            Detalhes do Curso
          </TabsTrigger>
          <TabsTrigger value="curriculum" className="rounded-md">
            Grade Curricular
          </TabsTrigger>
        </TabsList>

        <TabsContent value="details">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              <Card className="shadow-sm border-border/50">
                <CardHeader>
                  <CardTitle>Informações Básicas</CardTitle>
                  <CardDescription>
                    Estes dados estarão visíveis para os alunos na página de vendas.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="title">Título do Produto</Label>
                    <Input
                      id="title"
                      placeholder="Ex: React para Iniciantes"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="description">Descrição</Label>
                    <Textarea
                      id="description"
                      placeholder="Descreva o que os alunos vão aprender neste curso..."
                      className="min-h-[120px]"
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="category">Categoria</Label>
                      <Select value={category} onValueChange={setCategory}>
                        <SelectTrigger id="category">
                          <SelectValue placeholder="Selecione..." />
                        </SelectTrigger>
                        <SelectContent>
                          {CATEGORIES.map((c) => (
                            <SelectItem key={c.id} value={c.name}>
                              {c.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="price">Preço (R$)</Label>
                      <Input
                        id="price"
                        type="number"
                        step="0.01"
                        placeholder="0.00"
                        value={price}
                        onChange={(e) => setPrice(e.target.value)}
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="space-y-6">
              <Card className="shadow-sm border-border/50">
                <CardHeader>
                  <CardTitle>Capa do Produto</CardTitle>
                  <CardDescription>Imagem principal do seu infoproduto.</CardDescription>
                </CardHeader>
                <CardContent>
                  <div
                    onClick={isUploading ? undefined : handleImageUpload}
                    className="aspect-video bg-muted/50 border-2 border-dashed border-border rounded-lg flex flex-col items-center justify-center text-muted-foreground hover:bg-muted/80 hover:border-primary/50 transition-all cursor-pointer overflow-hidden relative group"
                  >
                    {isUploading ? (
                      <div className="flex flex-col items-center gap-3">
                        <div className="w-6 h-6 border-2 border-primary border-t-transparent rounded-full animate-spin" />
                        <span className="text-sm font-medium">Enviando...</span>
                      </div>
                    ) : thumbnail ? (
                      <>
                        <img src={thumbnail} alt="Cover" className="w-full h-full object-cover" />
                        <div className="absolute inset-0 bg-background/60 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                          <span className="text-foreground font-medium flex items-center gap-2">
                            <ImageIcon className="w-4 h-4" /> Trocar Imagem
                          </span>
                        </div>
                      </>
                    ) : (
                      <>
                        <ImageIcon className="w-10 h-10 mb-3 text-muted-foreground/50" />
                        <span className="text-sm font-medium">Clique para fazer upload</span>
                        <span className="text-xs text-muted-foreground/70 mt-1">
                          1920x1080px (Recomendado)
                        </span>
                      </>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="curriculum">
          <Card className="shadow-sm border-border/50">
            <CardHeader className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <CardTitle>Módulos e Aulas</CardTitle>
                <CardDescription>Organize o conteúdo didático do seu curso.</CardDescription>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={addModule}
                className="gap-2 rounded-full"
              >
                <Plus className="w-4 h-4" /> Novo Módulo
              </Button>
            </CardHeader>
            <CardContent>
              {modules.length === 0 ? (
                <div className="text-center py-12 text-muted-foreground border-2 border-dashed border-border/50 rounded-lg bg-muted/20">
                  <FileText className="w-12 h-12 mx-auto mb-4 text-muted-foreground/30" />
                  <p className="font-medium text-foreground">Nenhum módulo criado.</p>
                  <p className="text-sm mt-1">Comece adicionando um novo módulo ao seu curso.</p>
                  <Button variant="link" onClick={addModule} className="mt-2">
                    Criar primeiro módulo
                  </Button>
                </div>
              ) : (
                <Accordion
                  type="multiple"
                  className="space-y-4"
                  defaultValue={modules.map((m) => m.id)}
                >
                  {modules.map((module, i) => (
                    <AccordionItem
                      key={module.id}
                      value={module.id}
                      className="border border-border/60 rounded-lg bg-card shadow-sm px-4 overflow-hidden"
                    >
                      <AccordionTrigger className="hover:no-underline py-4">
                        <div className="flex items-center gap-3 w-full pr-4">
                          <GripVertical className="w-5 h-5 text-muted-foreground/50 cursor-grab hover:text-foreground transition-colors" />
                          <span className="font-semibold text-sm text-muted-foreground whitespace-nowrap">
                            Módulo {i + 1}:
                          </span>
                          <Input
                            value={module.title}
                            onChange={(e) => {
                              const newModules = [...modules]
                              newModules[i].title = e.target.value
                              setModules(newModules)
                            }}
                            className="h-9 max-w-[280px] sm:max-w-sm border-transparent hover:border-border focus:border-border font-medium bg-transparent"
                            onClick={(e) => e.stopPropagation()}
                          />
                        </div>
                      </AccordionTrigger>
                      <AccordionContent className="pb-4 pt-1">
                        <div className="space-y-3 pl-4 sm:pl-10">
                          {module.lessons.map((lesson) => (
                            <div
                              key={lesson.id}
                              className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3 border border-border/50 rounded-md bg-muted/30 group hover:border-border transition-colors"
                            >
                              <div className="flex items-center gap-3 flex-1">
                                <GripVertical className="w-4 h-4 text-muted-foreground/30 cursor-grab hover:text-foreground transition-colors" />
                                <div className="flex items-center justify-center w-8 h-8 rounded-full bg-background border border-border/50 shadow-sm shrink-0">
                                  {lesson.type === 'video' ? (
                                    <PlayCircle className="w-4 h-4 text-primary" />
                                  ) : (
                                    <FileText className="w-4 h-4 text-amber-500" />
                                  )}
                                </div>
                                <Input
                                  value={lesson.title}
                                  onChange={(e) => {
                                    const newModules = [...modules]
                                    const modIndex = newModules.findIndex((m) => m.id === module.id)
                                    const lesIndex = newModules[modIndex].lessons.findIndex(
                                      (l) => l.id === lesson.id,
                                    )
                                    newModules[modIndex].lessons[lesIndex].title = e.target.value
                                    setModules(newModules)
                                  }}
                                  className="h-8 border-transparent hover:border-border focus:border-border bg-transparent text-sm font-medium"
                                />
                              </div>
                              <div className="flex items-center gap-1 sm:opacity-0 group-hover:opacity-100 transition-opacity justify-end">
                                <Button
                                  variant="ghost"
                                  size="icon"
                                  className="h-8 w-8 text-muted-foreground hover:text-primary"
                                >
                                  <PenSquare className="w-4 h-4" />
                                </Button>
                                <Button
                                  variant="ghost"
                                  size="icon"
                                  onClick={() => removeLesson(module.id, lesson.id)}
                                  className="h-8 w-8 text-muted-foreground hover:text-destructive"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </Button>
                              </div>
                            </div>
                          ))}

                          <div className="flex flex-wrap gap-2 pt-2">
                            <Button
                              variant="secondary"
                              size="sm"
                              onClick={() => addLesson(module.id, 'video')}
                              className="text-xs h-8"
                            >
                              <Plus className="w-3 h-3 mr-1" /> Nova Aula
                            </Button>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => addLesson(module.id, 'quiz')}
                              className="text-xs h-8 border-dashed"
                            >
                              <Plus className="w-3 h-3 mr-1" /> Novo Quiz
                            </Button>
                          </div>
                        </div>
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}

export default CourseEditor
