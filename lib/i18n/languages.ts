// Comprehensive multilingual dictionary for entire platform
// Supports: English, French, Chinese (Simplified), Spanish

export const languages = {
  en: 'English',
  fr: 'Français',
  zh: '中文',
  es: 'Español',
} as const

export type Language = keyof typeof languages

export const defaultLanguage: Language = 'en'

export const translations = {
  en: {
    // Navigation
    nav: {
      home: 'Home',
      learn: 'Learn',
      advanced: 'Advanced',
      playground: 'Playground',
      docs: 'Documentation',
      contact: 'Contact',
    },
    // Learning Levels
    level: {
      beginner: 'Beginner (Fundamentals)',
      intermediate: 'Intermediate (Practical)',
      advanced: 'Advanced (Expert)',
    },
    // Common
    common: {
      explore: 'Explore',
      learn: 'Learn',
      tryNow: 'Try Now',
      viewCode: 'View Code',
      nextStep: 'Next Step',
      prevStep: 'Previous Step',
      readMore: 'Read More',
      example: 'Example',
      explanation: 'Explanation',
      difficulty: 'Difficulty',
      duration: 'Duration',
    },
    // Home
    home: {
      title: 'Master Next.js from Beginner to Expert',
      subtitle: 'Interactive learning platform with real examples, multilingual support, and progressive difficulty levels',
      cta: 'Start Learning',
      features: 'Features',
    },
    // Sections
    sections: {
      routing: {
        title: 'File-Based Routing',
        desc: 'Understand how Next.js creates routes from files',
        easy: 'How folders become URLs',
      },
      dynamicRoutes: {
        title: 'Dynamic Routes',
        desc: 'Create flexible URLs with parameters like [id]',
      },
      catchAll: {
        title: 'Catch-All Routes',
        desc: 'Learn [...slug] and [[...slug]] patterns',
      },
      rsc: {
        title: 'Server Components',
        desc: 'React Server Components (RSC) fundamentals',
      },
      useClient: {
        title: 'Client Components',
        desc: 'Interactive components with use client directive',
      },
      suspense: {
        title: 'Suspense & Loading',
        desc: 'Streaming and concurrent rendering with Suspense',
      },
      middleware: {
        title: 'Middleware',
        desc: 'Request/response handling and redirects',
      },
      i18n: {
        title: 'Internationalization',
        desc: 'Multi-language routing and content',
      },
      performance: {
        title: 'Performance',
        desc: 'Optimization techniques and best practices',
      },
    },
  },
  fr: {
    nav: {
      home: 'Accueil',
      learn: 'Apprendre',
      advanced: 'Avancé',
      playground: 'Terrain de jeu',
      docs: 'Documentation',
      contact: 'Contact',
    },
    level: {
      beginner: 'Débutant (Fondamentaux)',
      intermediate: 'Intermédiaire (Pratique)',
      advanced: 'Avancé (Expert)',
    },
    common: {
      explore: 'Explorer',
      learn: 'Apprendre',
      tryNow: 'Essayer maintenant',
      viewCode: 'Voir le code',
      nextStep: 'Étape suivante',
      prevStep: 'Étape précédente',
      readMore: 'En savoir plus',
      example: 'Exemple',
      explanation: 'Explication',
      difficulty: 'Difficulté',
      duration: 'Durée',
    },
    home: {
      title: 'Maîtrisez Next.js du Débutant à l\'Expert',
      subtitle: 'Plateforme d\'apprentissage interactive avec des exemples réels, support multilingue et niveaux de difficulté progressifs',
      cta: 'Commencer l\'apprentissage',
      features: 'Caractéristiques',
    },
    sections: {
      routing: {
        title: 'Routage basé sur les fichiers',
        desc: 'Comprendre comment Next.js crée les routes à partir de fichiers',
        easy: 'Comment les dossiers deviennent des URL',
      },
      dynamicRoutes: {
        title: 'Routes dynamiques',
        desc: 'Créer des URL flexibles avec des paramètres comme [id]',
      },
      catchAll: {
        title: 'Routes de capture',
        desc: 'Apprenez les motifs [...slug] et [[...slug]]',
      },
      rsc: {
        title: 'Composants serveur',
        desc: 'Fondamentaux des composants serveur React (RSC)',
      },
      useClient: {
        title: 'Composants client',
        desc: 'Composants interactifs avec directive use client',
      },
      suspense: {
        title: 'Suspense et chargement',
        desc: 'Streaming et rendu concurrent avec Suspense',
      },
      middleware: {
        title: 'Middleware',
        desc: 'Gestion des requêtes/réponses et redirections',
      },
      i18n: {
        title: 'Internationalisation',
        desc: 'Routage multi-langues et contenu',
      },
      performance: {
        title: 'Performance',
        desc: 'Techniques d\'optimisation et meilleures pratiques',
      },
    },
  },
  zh: {
    nav: {
      home: '首页',
      learn: '学习',
      advanced: '高级',
      playground: '游乐场',
      docs: '文档',
      contact: '联系',
    },
    level: {
      beginner: '初级（基础）',
      intermediate: '中级（实践）',
      advanced: '高级（专家）',
    },
    common: {
      explore: '探索',
      learn: '学习',
      tryNow: '立即尝试',
      viewCode: '查看代码',
      nextStep: '下一步',
      prevStep: '上一步',
      readMore: '阅读更多',
      example: '示例',
      explanation: '解释',
      difficulty: '难度',
      duration: '持续时间',
    },
    home: {
      title: '从初级到专家掌握 Next.js',
      subtitle: '交互式学习平台，包含真实示例、多语言支持和渐进式难度级别',
      cta: '开始学习',
      features: '功能',
    },
    sections: {
      routing: {
        title: '基于文件的路由',
        desc: '了解 Next.js 如何从文件创建路由',
        easy: '文件夹如何变成 URL',
      },
      dynamicRoutes: {
        title: '动态路由',
        desc: '使用 [id] 等参数创建灵活的 URL',
      },
      catchAll: {
        title: '捕获路由',
        desc: '学习 [...slug] 和 [[...slug]] 模式',
      },
      rsc: {
        title: '服务器组件',
        desc: 'React 服务器组件 (RSC) 基础',
      },
      useClient: {
        title: '客户端组件',
        desc: '带有 use client 指令的交互式组件',
      },
      suspense: {
        title: 'Suspense 和加载',
        desc: '使用 Suspense 进行流式传输和并发呈现',
      },
      middleware: {
        title: '中间件',
        desc: '请求/响应处理和重定向',
      },
      i18n: {
        title: '国际化',
        desc: '多语言路由和内容',
      },
      performance: {
        title: '性能',
        desc: '优化技术和最佳实践',
      },
    },
  },
  es: {
    nav: {
      home: 'Inicio',
      learn: 'Aprender',
      advanced: 'Avanzado',
      playground: 'Área de juegos',
      docs: 'Documentación',
      contact: 'Contacto',
    },
    level: {
      beginner: 'Principiante (Fundamentos)',
      intermediate: 'Intermedio (Práctico)',
      advanced: 'Avanzado (Experto)',
    },
    common: {
      explore: 'Explorar',
      learn: 'Aprender',
      tryNow: 'Intentar ahora',
      viewCode: 'Ver código',
      nextStep: 'Siguiente paso',
      prevStep: 'Paso anterior',
      readMore: 'Leer más',
      example: 'Ejemplo',
      explanation: 'Explicación',
      difficulty: 'Dificultad',
      duration: 'Duración',
    },
    home: {
      title: 'Domina Next.js de Principiante a Experto',
      subtitle: 'Plataforma de aprendizaje interactiva con ejemplos reales, soporte multilingüe y niveles de dificultad progresivos',
      cta: 'Comenzar aprendizaje',
      features: 'Características',
    },
    sections: {
      routing: {
        title: 'Enrutamiento basado en archivos',
        desc: 'Entender cómo Next.js crea rutas a partir de archivos',
        easy: 'Cómo las carpetas se convierten en URL',
      },
      dynamicRoutes: {
        title: 'Rutas dinámicas',
        desc: 'Crear URL flexibles con parámetros como [id]',
      },
      catchAll: {
        title: 'Rutas de captura',
        desc: 'Aprende los patrones [...slug] y [[...slug]]',
      },
      rsc: {
        title: 'Componentes del servidor',
        desc: 'Fundamentos de componentes del servidor React (RSC)',
      },
      useClient: {
        title: 'Componentes del cliente',
        desc: 'Componentes interactivos con directiva use client',
      },
      suspense: {
        title: 'Suspense y carga',
        desc: 'Transmisión y representación concurrente con Suspense',
      },
      middleware: {
        title: 'Middleware',
        desc: 'Manejo de solicitudes/respuestas y redirecciones',
      },
      i18n: {
        title: 'Internacionalización',
        desc: 'Enrutamiento multiidioma y contenido',
      },
      performance: {
        title: 'Rendimiento',
        desc: 'Técnicas de optimización y mejores prácticas',
      },
    },
  },
} as const
