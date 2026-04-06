import { useState } from 'react'
import { useAppStore } from '@/stores/useAppStore'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import {
  DollarSign,
  Users,
  BookOpen,
  Star,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  AlertCircle,
  CreditCard,
  Info,
} from 'lucide-react'
import {
  Area,
  AreaChart,
  CartesianGrid,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Tooltip as RechartsTooltip,
} from 'recharts'
import { ChartContainer, ChartTooltipContent } from '@/components/ui/chart'
import { Navigate } from 'react-router-dom'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { formatCurrency } from '@/lib/utils'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'

const data = [
  { name: 'Jan', sales: 4000, revenue: 2400 },
  { name: 'Fev', sales: 3000, revenue: 1398 },
  { name: 'Mar', sales: 2000, revenue: 9800 },
  { name: 'Abr', sales: 2780, revenue: 3908 },
  { name: 'Mai', sales: 1890, revenue: 4800 },
  { name: 'Jun', sales: 2390, revenue: 3800 },
  { name: 'Jul', sales: 3490, revenue: 4300 },
]

const chartConfig = {
  revenue: {
    label: 'Receita',
    color: 'hsl(var(--primary))',
  },
  sales: {
    label: 'Vendas',
    color: 'hsl(var(--secondary))',
  },
}

const CreatorDashboard = () => {
  const { role } = useAppStore()
  const [stripeStatus, setStripeStatus] = useState<'not_connected' | 'pending' | 'connected'>(
    'not_connected',
  )

  if (role !== 'creator') return <Navigate to="/" />

  const handleStripeConnect = () => {
    setStripeStatus('pending')
    setTimeout(() => {
      setStripeStatus('connected')
    }, 2000)
  }

  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Painel de Vendas</h1>
          <p className="text-muted-foreground">Acompanhe a performance dos seus produtos.</p>
        </div>
      </div>

      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="mb-8 overflow-x-auto w-full justify-start h-auto p-1 bg-muted/50">
          <TabsTrigger value="overview" className="py-2.5">
            Visão Geral
          </TabsTrigger>
          <TabsTrigger value="payments" className="py-2.5">
            Configurações de Pagamento
          </TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-8 animate-fade-in">
          {/* KPI Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="shadow-sm">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-1.5">
                  Receita Mensal
                  <TooltipProvider>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Info className="w-4 h-4 text-muted-foreground cursor-help hover:text-foreground transition-colors" />
                      </TooltipTrigger>
                      <TooltipContent>
                        <p>Vendas processadas via Stripe</p>
                      </TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                </CardTitle>
                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                  <DollarSign className="w-4 h-4 text-primary" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{formatCurrency(12450)}</div>
                <p className="text-xs font-medium text-secondary flex items-center mt-1">
                  <ArrowUpRight className="w-3 h-3 mr-1" /> +15.3% vs. último mês
                </p>
              </CardContent>
            </Card>

            <Card className="shadow-sm">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Alunos Ativos
                </CardTitle>
                <div className="w-8 h-8 rounded-full bg-secondary/10 flex items-center justify-center">
                  <Users className="w-4 h-4 text-secondary" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">1.254</div>
                <p className="text-xs font-medium text-secondary flex items-center mt-1">
                  <ArrowUpRight className="w-3 h-3 mr-1" /> +42 novos hoje
                </p>
              </CardContent>
            </Card>

            <Card className="shadow-sm">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Cursos Ativos
                </CardTitle>
                <div className="w-8 h-8 rounded-full bg-amber-500/10 flex items-center justify-center">
                  <BookOpen className="w-4 h-4 text-amber-500" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">3</div>
                <p className="text-xs text-muted-foreground mt-1">1 rascunho</p>
              </CardContent>
            </Card>

            <Card className="shadow-sm">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Avaliação Média
                </CardTitle>
                <div className="w-8 h-8 rounded-full bg-amber-500/10 flex items-center justify-center">
                  <Star className="w-4 h-4 text-amber-500" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">4.8</div>
                <p className="text-xs font-medium text-secondary flex items-center mt-1">
                  <ArrowUpRight className="w-3 h-3 mr-1" /> +0.2 este mês
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Chart Section */}
          <Card className="shadow-sm border-border/50">
            <CardHeader>
              <CardTitle>Receita Mensal (Visão Geral)</CardTitle>
            </CardHeader>
            <CardContent>
              <ChartContainer config={chartConfig} className="h-[400px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <XAxis
                      dataKey="name"
                      axisLine={false}
                      tickLine={false}
                      tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }}
                      dy={10}
                    />
                    <YAxis
                      axisLine={false}
                      tickLine={false}
                      tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }}
                      tickFormatter={(val) => `R$${val / 1000}k`}
                      dx={-10}
                    />
                    <CartesianGrid
                      vertical={false}
                      stroke="hsl(var(--border))"
                      strokeDasharray="4 4"
                    />
                    <RechartsTooltip content={<ChartTooltipContent />} />
                    <Area
                      type="monotone"
                      dataKey="revenue"
                      stroke="hsl(var(--primary))"
                      strokeWidth={2}
                      fillOpacity={1}
                      fill="url(#colorRevenue)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </ChartContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="payments" className="animate-fade-in">
          <Card className="shadow-sm border-border/50 max-w-2xl">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CreditCard className="w-5 h-5" />
                Recebimentos via Stripe
              </CardTitle>
              <CardDescription>
                Conecte sua conta Stripe para receber os pagamentos das suas vendas automaticamente
                com segurança.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-5 border rounded-xl bg-card gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-[#635BFF]/10 flex flex-shrink-0 items-center justify-center">
                    <span className="font-bold text-[#635BFF] text-xl">S</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">Conta Stripe</h3>
                    <div className="flex items-center gap-2 mt-1">
                      {stripeStatus === 'not_connected' && (
                        <Badge
                          variant="outline"
                          className="text-muted-foreground flex gap-1.5 items-center"
                        >
                          <AlertCircle className="w-3.5 h-3.5" /> Não Conectado
                        </Badge>
                      )}
                      {stripeStatus === 'pending' && (
                        <Badge
                          variant="secondary"
                          className="bg-amber-100 text-amber-800 hover:bg-amber-100 flex gap-1.5 items-center"
                        >
                          <Clock className="w-3.5 h-3.5" /> Pendente
                        </Badge>
                      )}
                      {stripeStatus === 'connected' && (
                        <Badge className="bg-green-100 text-green-800 hover:bg-green-100 border-green-200 flex gap-1.5 items-center">
                          <CheckCircle2 className="w-3.5 h-3.5" /> Conectado
                        </Badge>
                      )}
                    </div>
                  </div>
                </div>

                {stripeStatus === 'not_connected' && (
                  <Button
                    onClick={handleStripeConnect}
                    className="bg-[#635BFF] hover:bg-[#635BFF]/90 text-white font-medium w-full sm:w-auto shadow-sm"
                  >
                    Conectar com Stripe
                  </Button>
                )}
                {stripeStatus === 'pending' && (
                  <Button disabled variant="outline" className="w-full sm:w-auto">
                    Configurando...
                  </Button>
                )}
                {stripeStatus === 'connected' && (
                  <Button
                    variant="outline"
                    className="text-destructive hover:text-destructive hover:bg-destructive/10 w-full sm:w-auto"
                    onClick={() => setStripeStatus('not_connected')}
                  >
                    Desconectar
                  </Button>
                )}
              </div>

              <div className="text-sm text-muted-foreground bg-muted/50 p-5 rounded-xl">
                <p className="mb-3 font-medium text-foreground">
                  Por que usar a integração Stripe?
                </p>
                <ul className="space-y-2">
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#635BFF]" />
                    Receba pagamentos de alunos no mundo todo sem complicações.
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#635BFF]" />
                    Aceite cartões de crédito, Pix, boleto e outras formas locais.
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#635BFF]" />
                    Repasses diretos e automáticos para sua conta bancária.
                  </li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}

export default CreatorDashboard
