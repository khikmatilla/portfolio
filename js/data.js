/* =========================================================
   Hikmatilla Habibullayev — Portfolio content data
   Barcha matnlar shu yerda saqlanadi (UZ / RU / EN).
   Tahrirlash uchun faqat shu faylni o'zgartiring.
   ========================================================= */

const SITE_DATA = {

  /* ---------------- O'ZBEK ---------------- */
  uz: {
    nav: {
      about: "Men haqimda",
      skills: "Ko'nikmalar",
      experience: "Tajriba",
      education: "Ta'lim",
      contact: "Aloqa"
    },
    hero: {
      eyebrow: "Yangi imkoniyatlarga ochiqman",
      hi: "Salom, men",
      role: "Java Backend Developer",
      desc: "Mikroservis va monolit arxitekturalar asosida yuqori yuklamali tizimlar yarataman. To'lov tizimlari (Uzcard, Humo, Click, Payme), billing va CRM tizimlari bo'yicha amaliy tajribaga egaman.",
      ctaContact: "Bog'lanish",
      ctaEmail: "Email yozish"
    },
    about: {
      tag: "Tanishing",
      title: "Men haqimda",
      summary: "Yuqori yuklamali tizimlarni mikroservis va monolit arxitekturalar asosida qurish bo'yicha amaliy tajribaga ega Java Backend Developerman. REST API, gRPC, JSON-RPC, WebSocket va Apache Kafka texnologiyalarida malakaliman. To'lov tizimlari (Uzcard, Humo, Click, Payme), billing va CRM tizimlari bilan ishlagan tajribam bor. Xavfsizlik (AES, RSA), autentifikatsiya (Keycloak, API Gateway) va tizim barqarorligiga alohida e'tibor beraman.",
      langTitle: "Tillar",
      factsTitle: "Qisqacha",
      factExp: "Tajriba",
      factProjects: "Loyihalar",
      factBirth: "Tug'ilgan sana",
      factFocus: "Yo'nalish",
      factFocusVal: "High-Load Backend"
    },
    skills: {
      tag: "Texnologiyalar",
      title: "Ko'nikmalar va texnologik stek"
    },
    experience: {
      tag: "Portfolio",
      title: "Ish tajribasi va loyihalar",
      desc: "Yuqori yuklamali tizimlar, to'lov integratsiyalari va mikroservis arxitekturasi bo'yicha amalga oshirilgan asosiy loyihalar.",
      respLabel: "Vazifalar",
      resultLabel: "Natijalar"
    },
    education: {
      tag: "Bilim",
      title: "Ta'lim"
    },
    contact: {
      tag: "Aloqa",
      title: "Keling, bog'lanamiz",
      desc: "Loyiha, hamkorlik yoki ish taklifi bo'yicha bemalol murojaat qiling.",
      emailLabel: "Email",
      phoneLabel: "Telefon",
      telegramLabel: "Telegram",
      locationLabel: "Manzil",
      location: "Toshkent, O'zbekiston",
      formName: "Ismingiz",
      formEmail: "Sizning email",
      formMessage: "Xabar",
      formSend: "Yuborish",
      formNote: "Xabar yuborilgach, standart pochta ilovangiz orqali email tayyorlanadi.",
      formSuccess: "Rahmat! Pochta ilovangiz ochilmoqda."
    },
    footer: {
      rights: "Barcha huquqlar himoyalangan.",
      built: "Java · Spring Boot · Kafka bilan quvvatlangan."
    },
    common: { years: "yil" },

    skillGroups: [
      { icon: "☕", title: "Tillar va asos", items: ["Java", "SQL"] },
      { icon: "🌱", title: "Freymvorklar", items: ["Spring Boot", "Spring MVC", "Spring Data JPA", "Hibernate"] },
      { icon: "🔗", title: "API va xabar almashish", items: ["REST API", "gRPC", "JSON-RPC", "WebSocket", "Apache Kafka"] },
      { icon: "🗄️", title: "Ma'lumotlar bazasi", items: ["PostgreSQL", "MySQL", "Redis"] },
      { icon: "🐳", title: "DevOps asoslari va vositalar", items: ["Linux", "Docker", "Docker Compose", "Nginx", "CI/CD", "Git", "Maven"] },
      { icon: "🔐", title: "Xavfsizlik", items: ["Keycloak", "JWT", "AES", "RSA"] },
      { icon: "🧪", title: "Testlash", items: ["JUnit", "Mockito"] },
      { icon: "🛠️", title: "Yordamchi kutubxonalar", items: ["MapStruct", "Lombok"] },
      { icon: "📊", title: "Monitoring", items: ["Prometheus", "Grafana"] }
    ],

    languages: [
      { name: "O'zbek tili", level: "Ona tili" },
      { name: "Rus tili", level: "O'rta daraja" },
      { name: "Ingliz tili", level: "Texnik daraja" }
    ],

    competencies: [
      "Mikroservislar", "Yuqori yuklamali tizimlar", "Event-Driven arxitektura",
      "To'lov integratsiyasi", "REST / gRPC / JSON-RPC", "Apache Kafka",
      "Xavfsizlik va shifrlash", "Unumdorlikni optimallashtirish", "CI/CD", "Clean Architecture"
    ],

    education_list: [
      { icon: "🎓", school: "TUIT", program: "Iqtisodchi-dasturchi (bakalavr)", years: "2021 – 2026" },
      { icon: "💻", school: "PDP Academy", program: "Java Backend", years: "2022 – 2023" }
    ],

    projects: [
      {
        title: "OptShop.uz — Marketplace platformasi",
        stack: ["Java", "Spring Boot", "JSON-RPC", "Kafka", "PostgreSQL", "Redis"],
        responsibilities: [
          "Marketplace platformasi backendini mikroservis arxitekturasida ishlab chiqdim",
          "Mahsulot katalogi, buyurtma va to'lov jarayonlari logikasini ishlab chiqdim",
          "CI/CD pipeline orqali avtomatik build va deploy jarayonlarini sozladim"
        ],
        results: [
          "Katta hajmdagi mahsulot va buyurtmalarni barqaror qayta ishlashni ta'minladim",
          "CI/CD orqali reliz jarayonini tezlashtirdim va xatolarni kamaytirdim",
        ]
      },
      {
        title: "Auto Payment System — Billing",
        stack: ["Java", "Spring Boot", "gRPC", "Kafka", "PostgreSQL", "Redis"],
        responsibilities: [
          "Billing va to'lov tizimi integratsiya jarayonlarini ishlab chiqdim",
          "JSON-RPC va REST API'larni loyihalashtirdim va optimallashtirdim",
          "Ma'lumotlar bazasi sxemasini arxitektura qildim va optimallashtirdim",
          "AES va RSA yordamida shifrlangan ma'lumot almashish logikasini joriy qildim"
        ],
        results: [
          "So'rovlar va keshlashni optimallashtirish orqali API unumdorligini sezilarli oshirdim",
          "Xavfsiz ma'lumot almashish mexanizmini joriy qilib, tizim ishonchliligini oshirdim",
          "Avtomatlashtirilgan billing jarayonlari orqali operatsion yukni kamaytirdim"
        ]
      },
      {
        title: "To'lov tizimlari integratsiyasi — Uzcard, Humo, Click, Payme",
        stack: ["Java", "Spring Boot", "gRPC", "Kafka", "PostgreSQL"],
        responsibilities: [
          "Mikroservis arxitekturasi asosida to'lov tizimi backendini qurdim",
          "Uzcard, Humo, Click va Payme bilan real vaqt integratsiyasini amalga oshirdim",
          "gRPC orqali xizmatlar o'rtasida tez aloqani tashkil qildim",
          "Kafka yordamida event-driven arxitekturani joriy qildim"
        ],
        results: [
          "API javob vaqtini ~40% ga kamaytirdim",
          "Batch processing va rate limiter yordamida Kafka'dagi yuqori yuklama muammolarini hal qildim",
          "Retry, timeout va fallback mexanizmlarini joriy qildim"
        ]
      },
      {
        title: "CRM tizimi integratsiyasi",
        stack: ["Spring Boot", "REST API", "PostgreSQL"],
        responsibilities: [
          "CRM tizimi uchun API'larni ishlab chiqdim",
          "Tashqi xizmatlarni integratsiya qildim va ma'lumotlar sinxronizatsiyasini tashkil qildim"
        ],
        results: [
          "CRM va boshqa tizimlar orasida barqaror ma'lumot almashishni ta'minladim",
          "Ma'lumotlar izchilligini ta'minlab, xatoliklarni kamaytirdim"
        ]
      },
      {
        title: "Autentifikatsiya va Gateway xizmati",
        stack: ["Spring Boot", "Keycloak", "API Gateway"],
        responsibilities: [
          "Keycloak asosida autentifikatsiya va avtorizatsiya tizimini joriy qildim",
          "API Gateway orqali barcha xizmatlar uchun yagona kirish nuqtasini boshqardim",
          "Captcha orqali qo'shimcha xavfsizlik qatlamini qo'shdim"
        ],
        results: [
          "Tizim xavfsizligini sezilarli darajada oshirdim",
          "Markazlashgan autentifikatsiya orqali xizmatlarni boshqarishni soddalashtirdim"
        ]
      },
      {
        title: "Xabarnoma (SMS) xizmati",
        stack: ["Spring Boot", "Kafka"],
        responsibilities: [
          "Kafka producer/consumer asosida SMS yuborish xizmatini ishlab chiqdim",
          "Tashqi SMS provayder bilan integratsiya qildim"
        ],
        results: [
          "Yuqori yuklama ostida ishlaydigan barqaror xabarnoma tizimini qurdim",
          "Retry va backoff mexanizmlari orqali muvaffaqiyatsizliklarni kamaytirdim"
        ]
      }
    ]
  },

  /* ---------------- РУССКИЙ ---------------- */
  ru: {
    nav: {
      about: "Обо мне",
      skills: "Навыки",
      experience: "Опыт",
      education: "Образование",
      contact: "Контакты"
    },
    hero: {
      eyebrow: "Открыт к новым возможностям",
      hi: "Привет, я",
      role: "Java Backend Developer",
      desc: "Создаю высоконагруженные системы на основе микросервисной и монолитной архитектуры. Имею практический опыт работы с платёжными системами (Uzcard, Humo, Click, Payme), биллингом и CRM.",
      ctaContact: "Связаться",
      ctaEmail: "Написать письмо"
    },
    about: {
      tag: "Знакомство",
      title: "Обо мне",
      summary: "Java Backend Developer с практическим опытом создания высоконагруженных систем на основе микросервисной и монолитной архитектуры. Владею REST API, gRPC, JSON-RPC, WebSocket и Apache Kafka. Имею опыт работы с платёжными системами (Uzcard, Humo, Click, Payme), биллингом и CRM. Уделяю особое внимание безопасности (AES, RSA), аутентификации (Keycloak, API Gateway) и надёжности систем.",
      langTitle: "Языки",
      factsTitle: "Кратко",
      factExp: "Опыт",
      factProjects: "Проекты",
      factBirth: "Дата рождения",
      factFocus: "Направление",
      factFocusVal: "High-Load Backend"
    },
    skills: {
      tag: "Технологии",
      title: "Навыки и технологический стек"
    },
    experience: {
      tag: "Портфолио",
      title: "Опыт работы и проекты",
      desc: "Ключевые проекты в области высоконагруженных систем, платёжных интеграций и микросервисной архитектуры.",
      respLabel: "Обязанности",
      resultLabel: "Результаты"
    },
    education: {
      tag: "Знания",
      title: "Образование"
    },
    contact: {
      tag: "Контакты",
      title: "Давайте свяжемся",
      desc: "Пишите по вопросам проектов, сотрудничества или предложений о работе.",
      emailLabel: "Email",
      phoneLabel: "Телефон",
      telegramLabel: "Telegram",
      locationLabel: "Адрес",
      location: "Ташкент, Узбекистан",
      formName: "Ваше имя",
      formEmail: "Ваш email",
      formMessage: "Сообщение",
      formSend: "Отправить",
      formNote: "После отправки откроется ваше почтовое приложение для подготовки письма.",
      formSuccess: "Спасибо! Открывается почтовое приложение."
    },
    footer: {
      rights: "Все права защищены.",
      built: "Работает на Java · Spring Boot · Kafka."
    },
    common: { years: "лет" },

    skillGroups: [
      { icon: "☕", title: "Языки и основа", items: ["Java", "SQL"] },
      { icon: "🌱", title: "Фреймворки", items: ["Spring Boot", "Spring MVC", "Spring Data JPA", "Hibernate"] },
      { icon: "🔗", title: "API и обмен сообщениями", items: ["REST API", "gRPC", "JSON-RPC", "WebSocket", "Apache Kafka"] },
      { icon: "🗄️", title: "Базы данных", items: ["PostgreSQL", "MySQL", "Redis"] },
      { icon: "🐳", title: "Основы DevOps и инструменты", items: ["Linux", "Docker", "Docker Compose", "Nginx", "CI/CD", "Git", "Maven"] },
      { icon: "🔐", title: "Безопасность", items: ["Keycloak", "JWT", "AES", "RSA"] },
      { icon: "🧪", title: "Тестирование", items: ["JUnit", "Mockito"] },
      { icon: "🛠️", title: "Вспомогательные библиотеки", items: ["MapStruct", "Lombok"] },
      { icon: "📊", title: "Мониторинг", items: ["Prometheus", "Grafana"] }
    ],

    languages: [
      { name: "Узбекский язык", level: "Родной" },
      { name: "Русский язык", level: "Средний уровень" },
      { name: "Английский язык", level: "Технический уровень" }
    ],

    competencies: [
      "Микросервисы", "Высоконагруженные системы", "Event-Driven архитектура",
      "Интеграция платежей", "REST / gRPC / JSON-RPC", "Apache Kafka",
      "Безопасность и шифрование", "Оптимизация производительности", "CI/CD", "Clean Architecture"
    ],

    education_list: [
      { icon: "🎓", school: "TUIT", program: "Экономист-программист (бакалавр)", years: "2021 – 2026" },
      { icon: "💻", school: "PDP Academy", program: "Java Backend", years: "2022 – 2023" }
    ],

    projects: [
      {
        title: "OptShop.uz — Платформа маркетплейс",
        stack: ["Java", "Spring Boot", "JSON-RPC", "Kafka", "PostgreSQL", "Redis"],
        responsibilities: [
          "Разработал backend платформы маркетплейс на микросервисной архитектуре",
          "Разработал логику каталога товаров, заказов и платёжных процессов",
          "Настроил автоматические build и deploy через CI/CD pipeline"
        ],
        results: [
          "Обеспечил стабильную обработку большого объёма товаров и заказов",
          "Ускорил процесс релизов и снизил количество ошибок благодаря CI/CD",
        ]
      },
      {
        title: "Auto Payment System — Биллинг",
        stack: ["Java", "Spring Boot", "gRPC", "Kafka", "PostgreSQL", "Redis"],
        responsibilities: [
          "Разработал процессы интеграции биллинговой и платёжной системы",
          "Спроектировал и оптимизировал JSON-RPC и REST API",
          "Спроектировал и оптимизировал схему базы данных",
          "Реализовал логику обмена зашифрованными данными с использованием AES и RSA"
        ],
        results: [
          "Значительно повысил производительность API за счёт оптимизации запросов и кэширования",
          "Внедрил механизм безопасного обмена данными, повысив надёжность системы",
          "Снизил операционную нагрузку за счёт автоматизации биллинговых процессов"
        ]
      },
      {
        title: "Интеграция платёжных систем — Uzcard, Humo, Click, Payme",
        stack: ["Java", "Spring Boot", "gRPC", "Kafka", "PostgreSQL"],
        responsibilities: [
          "Построил backend платёжной системы на основе микросервисной архитектуры",
          "Реализовал интеграцию в реальном времени с Uzcard, Humo, Click и Payme",
          "Организовал быструю связь между сервисами через gRPC",
          "Внедрил event-driven архитектуру с использованием Kafka"
        ],
        results: [
          "Сократил время отклика API примерно на 40%",
          "Решил проблемы высокой нагрузки в Kafka с помощью batch processing и rate limiter",
          "Реализовал механизмы retry, timeout и fallback"
        ]
      },
      {
        title: "Интеграция CRM-системы",
        stack: ["Spring Boot", "REST API", "PostgreSQL"],
        responsibilities: [
          "Разработал API для CRM-системы",
          "Интегрировал внешние сервисы и организовал синхронизацию данных"
        ],
        results: [
          "Обеспечил стабильный обмен данными между CRM и другими системами",
          "Снизил количество ошибок за счёт обеспечения согласованности данных"
        ]
      },
      {
        title: "Сервис аутентификации и Gateway",
        stack: ["Spring Boot", "Keycloak", "API Gateway"],
        responsibilities: [
          "Реализовал систему аутентификации и авторизации на базе Keycloak",
          "Управлял единой точкой входа для всех сервисов через API Gateway",
          "Добавил дополнительный уровень безопасности через Captcha"
        ],
        results: [
          "Значительно повысил безопасность системы",
          "Упростил управление сервисами благодаря централизованной аутентификации"
        ]
      },
      {
        title: "Сервис уведомлений (SMS)",
        stack: ["Spring Boot", "Kafka"],
        responsibilities: [
          "Разработал сервис отправки SMS с настройкой Kafka producer/consumer",
          "Интегрировал внешнего SMS-провайдера"
        ],
        results: [
          "Построил стабильную систему уведомлений, работающую под высокой нагрузкой",
          "Снизил количество сбоев за счёт механизмов retry и backoff"
        ]
      }
    ]
  },

  /* ---------------- ENGLISH ---------------- */
  en: {
    nav: {
      about: "About",
      skills: "Skills",
      experience: "Experience",
      education: "Education",
      contact: "Contact"
    },
    hero: {
      eyebrow: "Available for opportunities",
      hi: "Hi, I'm",
      role: "Java Backend Developer",
      desc: "I build high-load systems using microservice and monolith architectures. Hands-on experience with payment systems (Uzcard, Humo, Click, Payme), billing and CRM systems.",
      ctaContact: "Get in touch",
      ctaEmail: "Send an email"
    },
    about: {
      tag: "Get to know me",
      title: "About me",
      summary: "Java Backend Developer with hands-on experience building high-load systems using microservice and monolith architectures. Proficient in REST API, gRPC, JSON-RPC, WebSocket and Apache Kafka. Experienced with payment systems (Uzcard, Humo, Click, Payme), billing and CRM systems. Focused on security (AES, RSA), authentication (Keycloak, API Gateway) and system reliability.",
      langTitle: "Languages",
      factsTitle: "Quick facts",
      factExp: "Experience",
      factProjects: "Projects",
      factBirth: "Date of birth",
      factFocus: "Focus",
      factFocusVal: "High-Load Backend"
    },
    skills: {
      tag: "Technologies",
      title: "Skills & Tech Stack"
    },
    experience: {
      tag: "Portfolio",
      title: "Work Experience & Projects",
      desc: "Key projects delivered in high-load systems, payment integrations and microservice architecture.",
      respLabel: "Responsibilities",
      resultLabel: "Results"
    },
    education: {
      tag: "Background",
      title: "Education"
    },
    contact: {
      tag: "Contact",
      title: "Let's get in touch",
      desc: "Feel free to reach out about projects, collaboration or job opportunities.",
      emailLabel: "Email",
      phoneLabel: "Phone",
      telegramLabel: "Telegram",
      locationLabel: "Location",
      location: "Tashkent, Uzbekistan",
      formName: "Your name",
      formEmail: "Your email",
      formMessage: "Message",
      formSend: "Send message",
      formNote: "Submitting will open your default mail app with the message prepared.",
      formSuccess: "Thanks! Opening your mail app."
    },
    footer: {
      rights: "All rights reserved.",
      built: "Powered by Java · Spring Boot · Kafka."
    },
    common: { years: "yrs" },

    skillGroups: [
      { icon: "☕", title: "Languages & Core", items: ["Java", "SQL"] },
      { icon: "🌱", title: "Frameworks", items: ["Spring Boot", "Spring MVC", "Spring Data JPA", "Hibernate"] },
      { icon: "🔗", title: "APIs & Messaging", items: ["REST API", "gRPC", "JSON-RPC", "WebSocket", "Apache Kafka"] },
      { icon: "🗄️", title: "Databases", items: ["PostgreSQL", "MySQL", "Redis"] },
      { icon: "🐳", title: "DevOps Fundamentals & Tools", items: ["Linux", "Docker", "Docker Compose", "Nginx", "CI/CD", "Git", "Maven"] },
      { icon: "🔐", title: "Security", items: ["Keycloak", "JWT", "AES", "RSA"] },
      { icon: "🧪", title: "Testing", items: ["JUnit", "Mockito"] },
      { icon: "🛠️", title: "Utilities", items: ["MapStruct", "Lombok"] },
      { icon: "📊", title: "Monitoring", items: ["Prometheus", "Grafana"] }
    ],

    languages: [
      { name: "Uzbek", level: "Native" },
      { name: "Russian", level: "Intermediate" },
      { name: "English", level: "Technical" }
    ],

    competencies: [
      "Microservices", "High-Load Systems", "Event-Driven Architecture",
      "Payment Integration", "REST / gRPC / JSON-RPC", "Apache Kafka",
      "Security & Encryption", "Performance Optimization", "CI/CD", "Clean Architecture"
    ],

    education_list: [
      { icon: "🎓", school: "TUIT", program: "Economist-Programmer (Bachelor)", years: "2021 – 2026" },
      { icon: "💻", school: "PDP Academy", program: "Java Backend", years: "2022 – 2023" }
    ],

    projects: [
      {
        title: "OptShop.uz — Marketplace Platform",
        stack: ["Java", "Spring Boot", "JSON-RPC", "Kafka", "PostgreSQL", "Redis"],
        responsibilities: [
          "Developed the marketplace platform backend on a microservice architecture",
          "Implemented product catalog, order and payment processing logic",
          "Configured automated build and deploy via CI/CD pipeline"
        ],
        results: [
          "Ensured stable processing of large volumes of products and orders",
          "Accelerated the release process and reduced errors through CI/CD",
        ]
      },
      {
        title: "Auto Payment System — Billing",
        stack: ["Java", "Spring Boot", "gRPC", "Kafka", "PostgreSQL", "Redis"],
        responsibilities: [
          "Developed billing and payment system integration processes",
          "Designed and optimized JSON-RPC and REST APIs",
          "Architected and optimized database schema",
          "Implemented encrypted data exchange logic using AES and RSA"
        ],
        results: [
          "Significantly improved API performance via query and caching optimization",
          "Introduced secure data exchange mechanism, increasing system reliability",
          "Reduced operational load through automated billing processes"
        ]
      },
      {
        title: "Payment Systems Integration — Uzcard, Humo, Click, Payme",
        stack: ["Java", "Spring Boot", "gRPC", "Kafka", "PostgreSQL"],
        responsibilities: [
          "Built payment system backend based on microservice architecture",
          "Implemented real-time integration with Uzcard, Humo, Click and Payme",
          "Organized fast inter-service communication via gRPC",
          "Introduced event-driven architecture using Kafka"
        ],
        results: [
          "Reduced API response time by ~40%",
          "Resolved high-load issues in Kafka using batch processing and rate limiter",
          "Implemented retry, timeout and fallback mechanisms"
        ]
      },
      {
        title: "CRM System Integration",
        stack: ["Spring Boot", "REST API", "PostgreSQL"],
        responsibilities: [
          "Developed APIs for CRM system",
          "Integrated external services and organized data synchronization processes"
        ],
        results: [
          "Established stable data exchange between CRM and other systems",
          "Reduced errors by ensuring data consistency"
        ]
      },
      {
        title: "Authentication & Gateway Service",
        stack: ["Spring Boot", "Keycloak", "API Gateway"],
        responsibilities: [
          "Implemented authentication and authorization system based on Keycloak",
          "Managed single entry point for all services via API Gateway",
          "Added additional security layer via Captcha"
        ],
        results: [
          "Significantly enhanced system security",
          "Simplified service management through centralized authentication"
        ]
      },
      {
        title: "Notification (SMS) Service",
        stack: ["Spring Boot", "Kafka"],
        responsibilities: [
          "Developed SMS sending service with Kafka producer/consumer setup",
          "Integrated with external SMS provider"
        ],
        results: [
          "Built stable notification system operating under high-load",
          "Reduced failures via retry and backoff mechanisms"
        ]
      }
    ]
  }
};
