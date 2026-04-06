import { Component, ReactNode } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Toaster } from '@/components/ui/toaster'
import { Toaster as Sonner } from '@/components/ui/sonner'
import { TooltipProvider } from '@/components/ui/tooltip'
import { AppProvider } from '@/stores/useAppStore'

import Layout from '@/components/Layout'
import Index from '@/pages/Index'
import NotFound from '@/pages/NotFound'
import CourseDetail from '@/pages/CourseDetail'
import MyCourses from '@/pages/MyCourses'
import Learn from '@/pages/Learn'
import CreatorDashboard from '@/pages/creator/Dashboard'
import CreatorCourses from '@/pages/creator/Courses'
import CreatorSales from '@/pages/creator/Sales'
import CourseEditor from '@/pages/creator/CourseEditor'
import PaymentSuccess from '@/pages/payment/Success'
import PaymentCancel from '@/pages/payment/Cancel'
import About from '@/pages/About'
import Contact from '@/pages/Contact'
import Privacy from '@/pages/Privacy'
import Terms from '@/pages/Terms'

class AppErrorBoundary extends Component<{ children: ReactNode }, { hasError: boolean }> {
  constructor(props: { children: ReactNode }) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    console.error('ErrorBoundary caught an error:', error, info)
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-background text-foreground p-4">
          <h1 className="text-2xl font-bold mb-4">Algo deu errado</h1>
          <p className="text-muted-foreground mb-6 text-center max-w-md">
            Desculpe, ocorreu um erro inesperado na aplicação. Por favor, tente recarregar a página.
          </p>
          <button
            onClick={() => window.location.reload()}
            className="px-6 py-2 bg-primary text-primary-foreground rounded-full hover:bg-primary/90 transition-colors"
          >
            Recarregar Página
          </button>
        </div>
      )
    }
    return this.props.children
  }
}

const App = () => (
  <AppErrorBoundary>
    <AppProvider>
      <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <Routes>
            <Route element={<Layout />}>
              <Route path="/" element={<Index />} />
              <Route path="/course/:slug" element={<CourseDetail />} />
              <Route path="/my-courses" element={<MyCourses />} />
              <Route path="/creator" element={<CreatorDashboard />} />
              <Route path="/creator/courses" element={<CreatorCourses />} />
              <Route path="/creator/courses/new" element={<CourseEditor />} />
              <Route path="/creator/courses/:id" element={<CourseEditor />} />
              <Route path="/creator/sales" element={<CreatorSales />} />
              <Route path="/payment/success" element={<PaymentSuccess />} />
              <Route path="/payment/cancel" element={<PaymentCancel />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/privacy" element={<Privacy />} />
              <Route path="/terms" element={<Terms />} />
            </Route>

            {/* Learn route is outside Layout to have full screen capability with Sidebar */}
            <Route path="/learn/:slug/:lessonId?" element={<Learn />} />

            <Route path="*" element={<NotFound />} />
          </Routes>
        </TooltipProvider>
      </BrowserRouter>
    </AppProvider>
  </AppErrorBoundary>
)

export default App
