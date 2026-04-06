import { Link, Outlet, useLocation } from 'react-router-dom'
import {
  GraduationCap,
  Search,
  ShoppingCart,
  Bell,
  LogOut,
  LayoutDashboard,
  Settings,
  User,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useAppStore } from '@/stores/useAppStore'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { cn } from '@/lib/utils'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { CookieBanner } from '@/components/CookieBanner'

export default function Layout() {
  const { role, setRole } = useAppStore()
  const location = useLocation()
  const isCreatorArea = location.pathname.startsWith('/creator')

  return (
    <div className="min-h-screen flex flex-col bg-background selection:bg-primary/20 selection:text-primary">
      <header className="glass-header sticky top-0 z-50 w-full transition-all duration-200">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-6 md:gap-10">
            <Link
              to="/"
              className="flex items-center gap-2 text-xl font-bold tracking-tight text-primary"
            >
              <GraduationCap className="h-7 w-7" />
              <span>EduFlow</span>
            </Link>

            {!isCreatorArea && (
              <div className="hidden md:flex relative w-64 lg:w-96">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="O que você quer aprender?"
                  className="pl-10 bg-muted/50 border-border/50 focus-visible:bg-background transition-colors rounded-full"
                />
              </div>
            )}
          </div>

          <nav className="flex items-center gap-2 md:gap-4">
            {role === 'visitor' ? (
              <>
                <Button
                  variant="ghost"
                  className="hidden sm:inline-flex"
                  onClick={() => setRole('student')}
                >
                  Entrar como Aluno
                </Button>
                <Button
                  onClick={() => setRole('creator')}
                  className="rounded-full shadow-md hover:shadow-lg transition-all"
                >
                  Sou Criador
                </Button>
              </>
            ) : (
              <>
                {!isCreatorArea && (
                  <>
                    <Link to="/" className="hidden sm:block">
                      <Button
                        variant="ghost"
                        className="text-muted-foreground hover:text-foreground"
                      >
                        Início
                      </Button>
                    </Link>
                    <Link to="/my-courses" className="hidden sm:block">
                      <Button
                        variant="ghost"
                        className="text-muted-foreground hover:text-foreground"
                      >
                        Meus Cursos
                      </Button>
                    </Link>
                  </>
                )}
                {isCreatorArea && (
                  <>
                    <Link to="/creator" className="hidden sm:block">
                      <Button
                        variant="ghost"
                        className="text-muted-foreground hover:text-foreground"
                      >
                        Painel do Criador
                      </Button>
                    </Link>
                  </>
                )}

                <Button
                  variant="ghost"
                  size="icon"
                  className="relative rounded-full text-muted-foreground hover:text-foreground"
                >
                  <Bell className="h-5 w-5" />
                  <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-destructive animate-pulse"></span>
                </Button>

                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="relative h-9 w-9 rounded-full ml-1">
                      <Avatar className="h-9 w-9 border border-border shadow-sm">
                        <AvatarImage
                          src={`https://img.usecurling.com/ppl/thumbnail?gender=${role === 'creator' ? 'female' : 'male'}&seed=5`}
                          alt="Avatar"
                        />
                        <AvatarFallback>US</AvatarFallback>
                      </Avatar>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className="w-56" align="end" forceMount>
                    <DropdownMenuLabel className="font-normal">
                      <div className="flex flex-col space-y-1">
                        <p className="text-sm font-medium leading-none">
                          {role === 'creator' ? 'Mariana Criadora' : 'João Aluno'}
                        </p>
                        <p className="text-xs leading-none text-muted-foreground">
                          {role === 'creator' ? 'mariana@creator.com' : 'joao@student.com'}
                        </p>
                      </div>
                    </DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    {role === 'student' && (
                      <>
                        <DropdownMenuItem asChild>
                          <Link
                            to="/my-courses"
                            className="cursor-pointer w-full flex items-center"
                          >
                            <BookOpen className="mr-2 h-4 w-4" /> Meus Cursos
                          </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem asChild>
                          <Link
                            to="/creator"
                            onClick={() => setRole('creator')}
                            className="cursor-pointer w-full flex items-center"
                          >
                            <LayoutDashboard className="mr-2 h-4 w-4" /> Painel do Criador
                          </Link>
                        </DropdownMenuItem>
                      </>
                    )}
                    {role === 'creator' && (
                      <>
                        <DropdownMenuItem asChild>
                          <Link to="/creator" className="cursor-pointer w-full flex items-center">
                            <LayoutDashboard className="mr-2 h-4 w-4" /> Dashboard
                          </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem asChild>
                          <Link
                            to="/"
                            onClick={() => setRole('student')}
                            className="cursor-pointer w-full flex items-center"
                          >
                            <GraduationCap className="mr-2 h-4 w-4" /> Visão de Aluno
                          </Link>
                        </DropdownMenuItem>
                      </>
                    )}
                    <DropdownMenuItem className="cursor-pointer">
                      <Settings className="mr-2 h-4 w-4" /> Configurações
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem
                      className="cursor-pointer text-destructive focus:text-destructive"
                      onClick={() => setRole('visitor')}
                    >
                      <LogOut className="mr-2 h-4 w-4" /> Sair
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </>
            )}
          </nav>
        </div>
      </header>

      {isCreatorArea && (
        <div className="border-b border-border/50 bg-card/80 backdrop-blur-sm sticky top-16 z-40">
          <div className="container mx-auto px-4 flex h-12 items-center gap-6 text-sm overflow-x-auto">
            <Link
              to="/creator"
              className={cn(
                'font-medium transition-colors flex items-center h-full border-b-2 whitespace-nowrap',
                location.pathname === '/creator'
                  ? 'text-primary border-primary'
                  : 'text-muted-foreground border-transparent hover:text-foreground hover:border-border',
              )}
            >
              Visão Geral
            </Link>
            <Link
              to="/creator/courses"
              className={cn(
                'font-medium transition-colors flex items-center h-full border-b-2 whitespace-nowrap',
                location.pathname === '/creator/courses'
                  ? 'text-primary border-primary'
                  : 'text-muted-foreground border-transparent hover:text-foreground hover:border-border',
              )}
            >
              Meus Infoprodutos
            </Link>
            <Link
              to="/creator/sales"
              className={cn(
                'font-medium transition-colors flex items-center h-full border-b-2 whitespace-nowrap',
                location.pathname === '/creator/sales'
                  ? 'text-primary border-primary'
                  : 'text-muted-foreground border-transparent hover:text-foreground hover:border-border',
              )}
            >
              Vendas
            </Link>
          </div>
        </div>
      )}

      <main className="flex-1 flex flex-col w-full">
        <Outlet />
      </main>

      <footer className="bg-muted/30 border-t border-border/50 py-12 mt-auto">
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <Link
              to="/"
              className="flex items-center gap-2 text-xl font-bold tracking-tight text-primary"
            >
              <GraduationCap className="h-6 w-6" />
              <span>EduFlow</span>
            </Link>
            <p className="text-sm text-muted-foreground pr-4">
              A plataforma definitiva para criar, vender e consumir cursos online com a melhor
              experiência de aprendizado.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Plataforma</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link to="/" className="hover:text-primary transition-colors">
                  Explorar Cursos
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-primary transition-colors">
                  Sobre Nós
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-primary transition-colors">
                  Contato
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Suporte</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link to="/" className="hover:text-primary transition-colors">
                  Central de Ajuda
                </Link>
              </li>
              <li>
                <Link to="/terms" className="hover:text-primary transition-colors">
                  Termos de Uso
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="hover:text-primary transition-colors">
                  Privacidade
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Assine nossa Newsletter</h4>
            <div className="flex gap-2">
              <Input placeholder="Seu e-mail" className="bg-background" />
              <Button>Assinar</Button>
            </div>
          </div>
        </div>
        <div className="container mx-auto px-4 mt-12 pt-8 border-t border-border/50 text-center text-sm text-muted-foreground flex flex-col md:flex-row items-center justify-between">
          <p>© 2026 EduFlow. Todos os direitos reservados.</p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <span className="hover:text-primary cursor-pointer transition-colors">Twitter</span>
            <span className="hover:text-primary cursor-pointer transition-colors">Instagram</span>
            <span className="hover:text-primary cursor-pointer transition-colors">LinkedIn</span>
          </div>
        </div>
      </footer>
      <CookieBanner />
    </div>
  )
}

// Just to keep the icon import correct in the dropdown
function BookOpen(props: any) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
      <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
    </svg>
  )
}
