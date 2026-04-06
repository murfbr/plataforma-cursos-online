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
import About from '@/pages/About'
import Contact from '@/pages/Contact'
import Privacy from '@/pages/Privacy'
import Terms from '@/pages/Terms'

const App = () => (
  <AppProvider>
    <BrowserRouter future={{ v7_startTransition: false, v7_relativeSplatPath: false }}>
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
)

export default App
