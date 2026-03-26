export default defineNuxtConfig({
  devtools: { enabled: true },
  srcDir: 'app/',
  css: ['~/assets/css/main.css'],
  app: {
    baseURL: '/coffe-site/',
    buildAssetsDir: 'assets',
    head: {
      title: 'Уютная Кофейня | Ароматный кофе в атмосфере тепла',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: 'Маленькая уютная кофейня с домашней атмосферой. Свежеобжаренный кофе, десерты ручной работы.' }
      ],
      link: [
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: 'anonymous' },
        { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700&family=Lato:wght@300;400;700&display=swap' }
      ]
    }
  }
})
