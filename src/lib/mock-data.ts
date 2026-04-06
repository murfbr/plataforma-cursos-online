export type Question = {
  id: string
  text: string
  options: string[]
  correctAnswer: number
}

export type Lesson = {
  id: string
  title: string
  type: 'video' | 'quiz'
  duration: string
  videoUrl?: string
  content?: string
  quiz?: Question[]
}

export type Module = {
  id: string
  title: string
  lessons: Lesson[]
}

export type Course = {
  id: string
  slug: string
  title: string
  description: string
  price: number
  rating: number
  studentsCount: number
  thumbnail: string
  category: string
  instructor: {
    name: string
    avatar: string
    bio: string
  }
  modules: Module[]
}

export const CATEGORIES = [
  { id: '1', name: 'Tecnologia', icon: '💻' },
  { id: '2', name: 'Negócios', icon: '📈' },
  { id: '3', name: 'Design', icon: '🎨' },
  { id: '4', name: 'Marketing', icon: '📱' },
]

export const MOCK_COURSES: Course[] = [
  {
    id: 'c1',
    slug: 'react-mastery',
    title: 'React Mastery: Do Zero ao Avançado',
    description:
      'Aprenda a construir aplicações web modernas, escaláveis e de alta performance utilizando o ecossistema React, Next.js e TailwindCSS. Este curso abrange desde os fundamentos até padrões de arquitetura corporativa.',
    price: 297.0,
    rating: 4.9,
    studentsCount: 1250,
    thumbnail: 'https://img.usecurling.com/p/800/450?q=code&color=blue',
    category: 'Tecnologia',
    instructor: {
      name: 'Diego Fernandes',
      avatar: 'https://img.usecurling.com/ppl/thumbnail?gender=male&seed=1',
      bio: 'Engenheiro de Software Sênior com 10 anos de experiência em desenvolvimento Front-end. Criador de conteúdo apaixonado por educação tecnológica.',
    },
    modules: [
      {
        id: 'm1',
        title: 'Módulo 1: Fundamentos do React',
        lessons: [
          {
            id: 'l1',
            title: 'Entendendo Componentes e Props',
            type: 'video',
            duration: '15:20',
            content: 'Nesta aula, exploramos o core do React: a componentização.',
          },
          {
            id: 'l2',
            title: 'Estado e Ciclo de Vida',
            type: 'video',
            duration: '22:10',
            content: 'Como usar o useState e entender re-renderizações.',
          },
          {
            id: 'l3',
            title: 'Quiz: Fundamentos',
            type: 'quiz',
            duration: '10:00',
            quiz: [
              {
                id: 'q1',
                text: 'O que é um Hook no React?',
                options: [
                  'Uma classe',
                  'Uma função que permite "conectar-se" aos recursos do React',
                  'Um componente de UI',
                  'Um tipo de erro',
                ],
                correctAnswer: 1,
              },
            ],
          },
        ],
      },
      {
        id: 'm2',
        title: 'Módulo 2: Roteamento e Estado Global',
        lessons: [
          {
            id: 'l4',
            title: 'React Router DOM',
            type: 'video',
            duration: '18:45',
            content: 'Navegação SPA de forma eficiente.',
          },
          {
            id: 'l5',
            title: 'Introdução ao Zustand',
            type: 'video',
            duration: '25:30',
            content: 'Gerenciamento de estado global sem dor de cabeça.',
          },
        ],
      },
    ],
  },
  {
    id: 'c2',
    slug: 'ui-ux-design',
    title: 'Design de Interfaces UI/UX',
    description:
      'Domine o Figma e aprenda os princípios de design centrado no usuário para criar interfaces belas, acessíveis e funcionais para web e mobile.',
    price: 197.0,
    rating: 4.8,
    studentsCount: 890,
    thumbnail: 'https://img.usecurling.com/p/800/450?q=design&color=purple',
    category: 'Design',
    instructor: {
      name: 'Marina Silva',
      avatar: 'https://img.usecurling.com/ppl/thumbnail?gender=female&seed=2',
      bio: 'Product Designer no Nubank. Especialista em sistemas de design e acessibilidade.',
    },
    modules: [
      {
        id: 'm1',
        title: 'Fundamentos Visuais',
        lessons: [
          {
            id: 'l1',
            title: 'Teoria das Cores',
            type: 'video',
            duration: '12:00',
            content: 'Como aplicar cores que convertem.',
          },
          {
            id: 'l2',
            title: 'Tipografia na Prática',
            type: 'video',
            duration: '14:30',
            content: 'Escolhendo fontes que melhoram a legibilidade.',
          },
        ],
      },
    ],
  },
  {
    id: 'c3',
    slug: 'marketing-digital-360',
    title: 'Marketing Digital 360',
    description:
      'Estratégias completas de tráfego pago, SEO, copywriting e redes sociais para alavancar qualquer negócio na internet.',
    price: 347.0,
    rating: 4.7,
    studentsCount: 2100,
    thumbnail: 'https://img.usecurling.com/p/800/450?q=marketing&color=orange',
    category: 'Marketing',
    instructor: {
      name: 'Carlos Eduardo',
      avatar: 'https://img.usecurling.com/ppl/thumbnail?gender=male&seed=3',
      bio: 'Estrategista Digital e CEO de Agência de Performance.',
    },
    modules: [
      {
        id: 'm1',
        title: 'Tráfego Pago',
        lessons: [
          {
            id: 'l1',
            title: 'Facebook Ads do Zero',
            type: 'video',
            duration: '30:00',
            content: 'Criando sua primeira campanha.',
          },
        ],
      },
    ],
  },
]
