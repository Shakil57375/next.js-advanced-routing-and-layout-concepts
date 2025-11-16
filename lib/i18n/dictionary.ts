// Complete multilingual dictionary for the entire platform
export const dictionary = {
  en: {
    // Navigation
    nav: {
      home: 'Home',
      learn: 'Learn',
      docs: 'Documentation',
      dashboard: 'Dashboard',
      beginner: 'Beginner',
      intermediate: 'Intermediate',
      advanced: 'Advanced',
      about: 'About',
      contact: 'Contact',
    },
    // Main Heading
    learn: {
      hub: 'Learn Next.js Comprehensively',
      subtitle:
        'From complete beginner to expert developer. Multilingual, interactive, and hands-on learning paths.',
      learnHub: 'Next.js Learning Hub',
      what: 'What Makes This Special',
    },
    // Beginner section
    beginner: {
      title: 'Beginner Path',
      emoji: '🟢',
      description:
        'Learn the basics of Next.js routing like a 10-year-old would understand',
      learnDesc: 'Learn routing basics with ELI5 explanations',
      whatIsRouting: 'What is Routing?',
      whatIsRoutingDesc:
        'Routing is like different doors in a building. Each door takes you to a different room. In Next.js, each URL takes you to a different page.',
      staticRoutes: 'Static Routes',
      staticRoutesDesc:
        'A static route is a fixed door that always leads to the same room. For example, /about always shows the About page.',
      fileBasedRouting: 'File-Based Routing',
      fileBasedRoutingDesc:
        'In Next.js, you create files in folders and they automatically become URLs. No setup needed!',
      pages: 'Pages',
      example: 'Example',
      tryIt: 'Try It',
      explanation: 'Explanation',
    },
    // Intermediate section
    intermediate: {
      title: 'Intermediate Path',
      emoji: '🔵',
      description: 'Build real applications with dynamic features',
      learnDesc: 'Master dynamic routes and advanced patterns',
      dynamicRoutes: 'Dynamic Routes',
      dynamicRoutesDesc:
        'Dynamic routes use square brackets [id] to catch different values in the URL',
      catchAllRoutes: 'Catch-All Routes',
      catchAllRoutesDesc:
        'Catch-all routes [...slug] capture any remaining URL segments',
      optionalCatchAll: 'Optional Catch-All',
      optionalCatchAllDesc:
        'Optional catch-all [[...slug]] works with or without segments',
      suspense: 'Suspense Boundaries',
      suspenseDesc: 'Show loading states while data is being fetched',
    },
    // Advanced section
    advanced: {
      title: 'Advanced Path',
      emoji: '🟣',
      description: 'Master professional Next.js patterns',
      learnDesc: 'Professional patterns and optimization',
      serverComponents: 'Server Components',
      serverComponentsDesc:
        'Render components on the server for better performance',
      rscPatterns: 'RSC Patterns',
      rscPatternsDesc:
        'React Server Components allow server-only code execution',
      middleware: 'Middleware',
      middlewareDesc:
        'Intercept and modify requests before they reach your routes',
      useClient: 'Use Client',
      i18n: 'Internationalization',
      i18nDesc: 'Support multiple languages and locales in your app',
      performance: 'Performance Optimization',
      performanceDesc: 'Learn techniques to make your app faster',
    },
    // Features
    features: {
      multilingual: 'Multilingual',
      multilingualDesc: 'Learn in English, Français, 中文, or Español',
      interactive: 'Interactive',
      interactiveDesc: 'Run code directly in your browser',
      hands: 'Hands-On',
      handsDesc: 'Real examples you can modify and learn from',
      progressive: 'Progressive',
      progressiveDesc: 'Build skills step by step',
    },
    // Footer
    footer: {
      text: 'Next.js Comprehensive Learning Platform • Learn from Beginner to Expert • Multilingual Support',
    },
  },
  fr: {
    nav: {
      home: 'Accueil',
      learn: 'Apprendre',
      docs: 'Documentation',
      dashboard: 'Tableau de Bord',
      beginner: 'Débutant',
      intermediate: 'Intermédiaire',
      advanced: 'Avancé',
      about: 'À propos',
      contact: 'Contact',
    },
    learn: {
      hub: 'Apprenez Next.js de Manière Complète',
      subtitle:
        "Du débutant complet au développeur expert. Parcours d'apprentissage multilingues, interactifs et pratiques.",
      learnHub: "Hub d'Apprentissage Next.js",
      what: 'Ce Qui Rend Ceci Spécial',
    },
    beginner: {
      title: 'Chemin pour Débutants',
      emoji: '🟢',
      description:
        'Apprenez les bases du routage Next.js comme un enfant de 10 ans le comprendrait',
      learnDesc: 'Apprenez les bases du routage avec des explications simples',
      whatIsRouting: "Qu'est-ce que le Routage?",
      whatIsRoutingDesc:
        'Le routage est comme des portes différentes dans un bâtiment. Chaque porte vous mène à une salle différente. Dans Next.js, chaque URL vous mène à une page différente.',
      staticRoutes: 'Routes Statiques',
      staticRoutesDesc:
        'Une route statique est une porte fixe qui mène toujours à la même salle. Par exemple, /about affiche toujours la page À Propos.',
      fileBasedRouting: 'Routage Basé sur les Fichiers',
      fileBasedRoutingDesc:
        'Dans Next.js, vous créez des fichiers dans des dossiers et ils deviennent automatiquement des URLs. Aucune configuration nécessaire!',
      pages: 'Pages',
      example: 'Exemple',
      tryIt: 'Essayez',
      explanation: 'Explication',
    },
    intermediate: {
      title: 'Chemin Intermédiaire',
      emoji: '🔵',
      description:
        'Créez des applications réelles avec des fonctionnalités dynamiques',
      learnDesc: 'Maîtrisez les routes dynamiques et les modèles avancés',
      dynamicRoutes: 'Routes Dynamiques',
      dynamicRoutesDesc:
        "Les routes dynamiques utilisent des crochets [id] pour capturer différentes valeurs dans l'URL",
      catchAllRoutes: 'Routes Catch-All',
      catchAllRoutesDesc:
        "Les routes catch-all [...slug] capturent tous les segments d'URL restants",
      optionalCatchAll: 'Catch-All Optionnel',
      optionalCatchAllDesc:
        'Le catch-all optionnel [[...slug]] fonctionne avec ou sans segments',
      suspense: 'Limites Suspense',
      suspenseDesc:
        'Affiche les états de chargement pendant la récupération des données',
    },
    advanced: {
      title: 'Chemin Avancé',
      emoji: '🟣',
      description: 'Maîtrisez les modèles professionnels de Next.js',
      learnDesc: 'Modèles professionnels et optimisation',
      serverComponents: 'Composants Serveur',
      serverComponentsDesc:
        'Rendez les composants sur le serveur pour de meilleures performances',
      rscPatterns: 'Modèles RSC',
      rscPatternsDesc:
        "Les composants serveur React permettent l'exécution de code côté serveur uniquement",
      middleware: 'Middleware',
      middlewareDesc:
        "Interceptez et modifiez les requêtes avant qu'elles n'atteignent vos routes",
      useClient: 'Use Client',
      i18n: 'Internationalisation',
      i18nDesc:
        'Prenez en charge plusieurs langues et paramètres régionaux dans votre application',
      performance: 'Optimisation des Performances',
      performanceDesc:
        'Apprenez les techniques pour rendre votre application plus rapide',
    },
    features: {
      multilingual: 'Multilingue',
      multilingualDesc: 'Apprenez en English, Français, 中文 ou Español',
      interactive: 'Interactif',
      interactiveDesc: 'Exécutez du code directement dans votre navigateur',
      hands: 'Pratique',
      handsDesc: 'Des exemples réels que vous pouvez modifier et apprendre',
      progressive: 'Progressif',
      progressiveDesc: 'Construisez vos compétences étape par étape',
    },
    footer: {
      text: "Plateforme d'apprentissage complète Next.js • Apprenez du débutant à l'expert • Support multilingue",
    },
  },
  zh: {
    nav: {
      home: '首页',
      learn: '学习',
      docs: '文档',
      dashboard: '仪表板',
      beginner: '初级',
      intermediate: '中级',
      advanced: '高级',
      about: '关于',
      contact: '联系',
    },
    learn: {
      hub: '全面学习 Next.js',
      subtitle: '从完全初学者到专家开发者。多语言、互动式和实践性的学习路径。',
      learnHub: 'Next.js 学习中心',
      what: '特别之处',
    },
    beginner: {
      title: '初级学习路径',
      emoji: '🟢',
      description: '像10岁孩子一样理解Next.js路由基础知识',
      learnDesc: '用简单解释学习路由基础知识',
      whatIsRouting: '什么是路由?',
      whatIsRoutingDesc:
        '路由就像建筑物中的不同门。每扇门都会带你去不同的房间。在Next.js中，每个URL都会带你去不同的页面。',
      staticRoutes: '静态路由',
      staticRoutesDesc:
        '静态路由是一扇固定的门，总是通向同一个房间。例如，/about总是显示关于页面。',
      fileBasedRouting: '基于文件的路由',
      fileBasedRoutingDesc:
        '在Next.js中，你在文件夹中创建文件，它们会自动变成URL。不需要任何设置!',
      pages: '页面',
      example: '示例',
      tryIt: '试试看',
      explanation: '解释',
    },
    intermediate: {
      title: '中级学习路径',
      emoji: '🔵',
      description: '用动态功能构建真实应用程序',
      learnDesc: '掌握动态路由和高级模式',
      dynamicRoutes: '动态路由',
      dynamicRoutesDesc: '动态路由使用方括号[id]来捕获URL中的不同值',
      catchAllRoutes: '捕获所有路由',
      catchAllRoutesDesc: '捕获所有路由[...slug]捕获任何剩余的URL段',
      optionalCatchAll: '可选捕获所有',
      optionalCatchAllDesc: '可选捕获所有[[...slug]]可以有或没有段工作',
      suspense: 'Suspense 边界',
      suspenseDesc: '在获取数据时显示加载状态',
    },
    advanced: {
      title: '高级学习路径',
      emoji: '🟣',
      description: '掌握专业的Next.js模式',
      learnDesc: '专业模式和优化',
      serverComponents: '服务器组件',
      serverComponentsDesc: '在服务器上渲染组件以获得更好的性能',
      rscPatterns: 'RSC 模式',
      rscPatternsDesc: 'React 服务器组件允许仅执行服务器端代码',
      middleware: '中间件',
      middlewareDesc: '在请求到达路由之前拦截和修改请求',
      useClient: 'Use Client',
      i18n: '国际化',
      i18nDesc: '在你的应用中支持多种语言和地区',
      performance: '性能优化',
      performanceDesc: '学习使应用更快的技术',
    },
    features: {
      multilingual: '多语言',
      multilingualDesc: '用英语、法语、中文或西班牙语学习',
      interactive: '互动',
      interactiveDesc: '直接在浏览器中运行代码',
      hands: '实践',
      handsDesc: '你可以修改和学习的真实例子',
      progressive: '渐进',
      progressiveDesc: '逐步建立你的技能',
    },
    footer: {
      text: 'Next.js 综合学习平台 • 从初级到高级学习 • 多语言支持',
    },
  },
  es: {
    nav: {
      home: 'Inicio',
      learn: 'Aprender',
      docs: 'Documentación',
      dashboard: 'Panel de Control',
      beginner: 'Principiante',
      intermediate: 'Intermedio',
      advanced: 'Avanzado',
      about: 'Acerca de',
      contact: 'Contacto',
    },
    learn: {
      hub: 'Aprende Next.js de Manera Integral',
      subtitle:
        'Del principiante completo al desarrollador experto. Rutas de aprendizaje multilingües, interactivas y prácticas.',
      learnHub: 'Centro de Aprendizaje Next.js',
      what: 'Lo Que Hace Esto Especial',
    },
    beginner: {
      title: 'Ruta para Principiantes',
      emoji: '🟢',
      description:
        'Aprende lo básico del enrutamiento de Next.js como lo entendería un niño de 10 años',
      learnDesc:
        'Aprende los conceptos básicos del enrutamiento con explicaciones simples',
      whatIsRouting: '¿Qué es el Enrutamiento?',
      whatIsRoutingDesc:
        'El enrutamiento es como diferentes puertas en un edificio. Cada puerta te lleva a una habitación diferente. En Next.js, cada URL te lleva a una página diferente.',
      staticRoutes: 'Rutas Estáticas',
      staticRoutesDesc:
        'Una ruta estática es una puerta fija que siempre te lleva a la misma sala. Por ejemplo, /about siempre muestra la página Acerca de.',
      fileBasedRouting: 'Enrutamiento Basado en Archivos',
      fileBasedRoutingDesc:
        '¡En Next.js, creas archivos en carpetas y se convierten automáticamente en URL! ¡No se necesita configuración!',
      pages: 'Páginas',
      example: 'Ejemplo',
      tryIt: 'Pruébalo',
      explanation: 'Explicación',
    },
    intermediate: {
      title: 'Ruta Intermedia',
      emoji: '🔵',
      description:
        'Construye aplicaciones reales con características dinámicas',
      learnDesc: 'Domina rutas dinámicas y patrones avanzados',
      dynamicRoutes: 'Rutas Dinámicas',
      dynamicRoutesDesc:
        'Las rutas dinámicas usan corchetes [id] para capturar diferentes valores en la URL',
      catchAllRoutes: 'Rutas Captura Todo',
      catchAllRoutesDesc:
        'Las rutas catch-all [...slug] capturan cualquier segmento de URL restante',
      optionalCatchAll: 'Captura Todo Opcional',
      optionalCatchAllDesc:
        'La captura todo opcional [[...slug]] funciona con o sin segmentos',
      suspense: 'Límites Suspense',
      suspenseDesc: 'Muestra estados de carga mientras se obtienen datos',
    },
    advanced: {
      title: 'Ruta Avanzada',
      emoji: '🟣',
      description: 'Domina los patrones profesionales de Next.js',
      learnDesc: 'Patrones profesionales y optimización',
      serverComponents: 'Componentes del Servidor',
      serverComponentsDesc:
        'Renderiza componentes en el servidor para un mejor rendimiento',
      rscPatterns: 'Patrones RSC',
      rscPatternsDesc:
        'Los componentes del servidor React permiten la ejecución de código solo en el servidor',
      middleware: 'Middleware',
      middlewareDesc:
        'Intercepta y modifica solicitudes antes de que lleguen a tus rutas',
      useClient: 'Usar Cliente',
      i18n: 'Internacionalización',
      i18nDesc:
        'Admite múltiples idiomas y configuraciones regionales en tu aplicación',
      performance: 'Optimización del Rendimiento',
      performanceDesc: 'Aprende técnicas para hacer tu aplicación más rápida',
    },
    features: {
      multilingual: 'Multilingüe',
      multilingualDesc: 'Aprende en Inglés, Francés, Chino o Español',
      interactive: 'Interactivo',
      interactiveDesc: 'Ejecuta código directamente en tu navegador',
      hands: 'Práctico',
      handsDesc: 'Ejemplos reales que puedes modificar y aprender',
      progressive: 'Progresivo',
      progressiveDesc: 'Construye tus habilidades paso a paso',
    },
    footer: {
      text: 'Plataforma Integral de Aprendizaje Next.js • Aprende del Principiante al Experto • Soporte Multilingüe',
    },
  },
} as const;
