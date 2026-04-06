import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react'

export type UserRole = 'visitor' | 'student' | 'creator'

type ProgressRecord = Record<string, Record<string, boolean>> // courseId -> lessonId -> completed

interface AppContextType {
  role: UserRole
  setRole: (role: UserRole) => void
  enrolledCourses: string[]
  enroll: (courseId: string) => void
  progress: ProgressRecord
  markLessonComplete: (courseId: string, lessonId: string, completed?: boolean) => void
  isLessonCompleted: (courseId: string, lessonId: string) => boolean
  getCourseProgress: (courseId: string, totalLessons: number) => number
}

const AppContext = createContext<AppContextType | null>(null)

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [role, setRole] = useState<UserRole>('visitor')
  const [enrolledCourses, setEnrolledCourses] = useState<string[]>([])
  const [progress, setProgress] = useState<ProgressRecord>({})

  // Mock initial state for presentation purposes
  useEffect(() => {
    setEnrolledCourses(['c1'])
    setProgress({
      c1: {
        l1: true,
      },
    })
  }, [])

  const enroll = (courseId: string) => {
    if (!enrolledCourses.includes(courseId)) {
      setEnrolledCourses((prev) => [...prev, courseId])
    }
  }

  const markLessonComplete = (courseId: string, lessonId: string, completed = true) => {
    setProgress((prev) => ({
      ...prev,
      [courseId]: {
        ...(prev[courseId] || {}),
        [lessonId]: completed,
      },
    }))
  }

  const isLessonCompleted = (courseId: string, lessonId: string) => {
    return !!progress[courseId]?.[lessonId]
  }

  const getCourseProgress = (courseId: string, totalLessons: number) => {
    if (totalLessons === 0) return 0
    const completedCount = Object.values(progress[courseId] || {}).filter(Boolean).length
    return Math.round((completedCount / totalLessons) * 100)
  }

  const value = React.useMemo(
    () => ({
      role,
      setRole,
      enrolledCourses,
      enroll,
      progress,
      markLessonComplete,
      isLessonCompleted,
      getCourseProgress,
    }),
    [role, enrolledCourses, progress],
  )

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export const useAppStore = () => {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useAppStore must be used within an AppProvider')
  }
  return context
}
