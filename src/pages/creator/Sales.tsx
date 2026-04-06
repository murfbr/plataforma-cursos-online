import { useAppStore } from '@/stores/useAppStore'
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
import { Navigate } from 'react-router-dom'
import { Download, TrendingUp } from 'lucide-react'
import { Button } from '@/components/ui/button'

const CreatorSales = () => {
  const { role } = useAppStore()

  if (role !== 'creator') return <Navigate to="/" />

  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Vendas</h1>
          <p className="text-muted-foreground">Histórico de transações e recebimentos.</p>
        </div>
        <Button variant="outline" className="shadow-sm rounded-full px-6">
          <Download className="mr-2 w-4 h-4" />
          Exportar Relatório
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card className="p-6 flex flex-col justify-center shadow-sm border-border/50">
          <span className="text-sm font-medium text-muted-foreground mb-2">Vendas Hoje</span>
          <div className="text-3xl font-bold">R$ 1.250,00</div>
          <span className="text-xs text-secondary font-medium flex items-center mt-2">
            <TrendingUp className="w-3 h-3 mr-1" /> +12% vs ontem
          </span>
        </Card>
        <Card className="p-6 flex flex-col justify-center shadow-sm border-border/50">
          <span className="text-sm font-medium text-muted-foreground mb-2">Vendas 7 Dias</span>
          <div className="text-3xl font-bold">R$ 8.430,00</div>
          <span className="text-xs text-secondary font-medium flex items-center mt-2">
            <TrendingUp className="w-3 h-3 mr-1" /> +5% vs semana anterior
          </span>
        </Card>
        <Card className="p-6 flex flex-col justify-center shadow-sm border-border/50">
          <span className="text-sm font-medium text-muted-foreground mb-2">Saldo Disponível</span>
          <div className="text-3xl font-bold text-primary">R$ 4.500,00</div>
          <Button variant="link" className="p-0 h-auto text-xs justify-start mt-2">
            Solicitar Saque
          </Button>
        </Card>
      </div>

      <Card className="shadow-sm border-border/50 overflow-hidden">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader className="bg-muted/50">
              <TableRow>
                <TableHead>Data</TableHead>
                <TableHead>Produto</TableHead>
                <TableHead>Cliente</TableHead>
                <TableHead>Valor</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {[
                {
                  date: '12/05/2026 14:30',
                  product: 'Desenvolvimento Web Moderno',
                  client: 'joao.silva@email.com',
                  value: 297.0,
                  status: 'Aprovado',
                },
                {
                  date: '12/05/2026 11:15',
                  product: 'Design System Pro',
                  client: 'maria.c@email.com',
                  value: 197.0,
                  status: 'Aprovado',
                },
                {
                  date: '11/05/2026 18:45',
                  product: 'Desenvolvimento Web Moderno',
                  client: 'pedro.t@email.com',
                  value: 297.0,
                  status: 'Reembolsado',
                },
                {
                  date: '11/05/2026 09:20',
                  product: 'Marketing para Devs',
                  client: 'lucas.m@email.com',
                  value: 147.0,
                  status: 'Pendente',
                },
                {
                  date: '10/05/2026 15:10',
                  product: 'Design System Pro',
                  client: 'ana.p@email.com',
                  value: 197.0,
                  status: 'Aprovado',
                },
              ].map((sale, i) => (
                <TableRow key={i}>
                  <TableCell className="text-muted-foreground text-sm">{sale.date}</TableCell>
                  <TableCell className="font-medium">{sale.product}</TableCell>
                  <TableCell className="text-muted-foreground">{sale.client}</TableCell>
                  <TableCell className="font-medium">
                    R$ {sale.value.toFixed(2).replace('.', ',')}
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant="default"
                      className={`border-none ${
                        sale.status === 'Aprovado'
                          ? 'bg-green-500/20 text-green-600 hover:bg-green-500/30'
                          : sale.status === 'Reembolsado'
                            ? 'bg-destructive/20 text-destructive hover:bg-destructive/30'
                            : 'bg-amber-500/20 text-amber-600 hover:bg-amber-500/30'
                      }`}
                    >
                      {sale.status}
                    </Badge>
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

export default CreatorSales
