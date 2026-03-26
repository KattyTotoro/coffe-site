<template>
  <div class="home">
    <!-- Hero Section -->
    <section class="hero">
      <div class="hero-overlay"></div>
      <div class="container hero-content">
        <h1 class="hero-title">
          Добро пожаловать в<br>
          <span class="highlight">кофейню «Аромат»</span>
        </h1>
        <p class="hero-subtitle">
          Место, где время замедляется, а каждая чашка кофе становится маленьким праздником
        </p>
        <div class="hero-buttons">
          <NuxtLink to="/menu" class="btn btn-primary">Смотреть меню</NuxtLink>
          <NuxtLink to="/about" class="btn btn-secondary">Узнать больше</NuxtLink>
        </div>
      </div>
    </section>

    <!-- Features Section -->
    <section class="section features">
      <div class="container">
        <h2 class="section-title">Почему нас любят</h2>
        <p class="section-subtitle">Мы создаём не просто кофе, а настоящие моменты счастья</p>
        
        <div class="features-grid">
          <div class="feature-card">
            <div class="feature-icon">🌱</div>
            <h3>Свежая обжарка</h3>
            <p>Зёрна обжариваем небольшими партиями каждую неделю для максимального аромата</p>
          </div>
          
          <div class="feature-card">
            <div class="feature-icon">🤲</div>
            <h3>Ручная работа</h3>
            <p>Каждый напиток готовится бариста с любовью и вниманием к деталям</p>
          </div>
          
          <div class="feature-card">
            <div class="feature-icon">🏡</div>
            <h3>Уютная атмосфера</h3>
            <p>Тёплый интерьер, мягкий свет и приятная музыка для вашего комфорта</p>
          </div>
          
          <div class="feature-card">
            <div class="feature-icon">🥐</div>
            <h3>Домашние десерты</h3>
            <p>Выпекаем круассаны, торты и печенье каждое утро по семейным рецептам</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Popular Items Section -->
    <section class="section popular">
      <div class="container">
        <h2 class="section-title">Популярное в меню</h2>
        <p class="section-subtitle">Наши гости особенно любят эти напитки</p>
        
        <div class="popular-grid">
          <div class="popular-card">
            <div class="popular-image">☕</div>
            <div class="popular-info">
              <h3>Капучино</h3>
              <p>Классический итальянский кофе с идеально взбитой молочной пенкой</p>
              <span class="price">от 250 ₽</span>
            </div>
          </div>
          
          <div class="popular-card">
            <div class="popular-image">🍫</div>
            <div class="popular-info">
              <h3>Горячий шоколад</h3>
              <p>Насыщенный шоколад на бельгийском шоколаде с маршмеллоу</p>
              <span class="price">от 290 ₽</span>
            </div>
          </div>
          
          <div class="popular-card">
            <div class="popular-image">🥐</div>
            <div class="popular-info">
              <h3>Свежий круассан</h3>
              <p>Воздушный французский круассан с маслом или миндалём</p>
              <span class="price">от 180 ₽</span>
            </div>
          </div>
        </div>
        
        <div class="popular-cta">
          <NuxtLink to="/menu" class="btn btn-primary">Всё меню</NuxtLink>
        </div>
      </div>
    </section>

    <!-- Testimonial Section -->
    <section class="section testimonial">
      <div class="container">
        <div class="testimonial-content">
          <div class="testimonial-quote">
            <span class="quote-mark">"</span>
            <p class="testimonial-text">
              Это не просто кофейня, а настоящее место силы. Здесь я работаю, встречаюсь с друзьями и просто отдыхаю. 
              Лучший капучино в городе!
            </p>
            <span class="quote-mark">"</span>
          </div>
          <div class="testimonial-author">
            <div class="author-avatar">👤</div>
            <div class="author-info">
              <span class="author-name">Анна Петрова</span>
              <span class="author-role">Постоянная гостья</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="section cta">
      <div class="container">
        <div class="cta-content">
          <h2 class="cta-title">Заходите в гости!</h2>
          <p class="cta-text">
            Ждём вас каждый день за чашечкой вкусного кофе и душевными разговорами
          </p>
          <NuxtLink to="/contact" class="btn btn-primary">Как нас найти</NuxtLink>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.hero {
  position: relative;
  min-height: 90vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, var(--color-bg-secondary) 0%, var(--color-cream) 100%);
  overflow: hidden;
}

.hero::before {
  content: '';
  position: absolute;
  top: -50%;
  right: -20%;
  width: 80%;
  height: 200%;
  background: radial-gradient(circle, var(--color-accent) 0%, transparent 70%);
  opacity: 0.1;
  transform: rotate(15deg);
}

.hero-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><circle cx="50" cy="50" r="2" fill="%238B5A2B" opacity="0.03"/></svg>');
  background-size: 50px 50px;
}

.hero-content {
  position: relative;
  z-index: 1;
  text-align: center;
  max-width: 800px;
}

.hero-title {
  font-size: 4rem;
  line-height: 1.2;
  margin-bottom: 24px;
  color: var(--color-espresso);
}

.hero-title .highlight {
  color: var(--color-primary);
  display: block;
}

.hero-subtitle {
  font-size: 1.3rem;
  color: var(--color-text-light);
  margin-bottom: 40px;
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
}

.hero-buttons {
  display: flex;
  gap: 16px;
  justify-content: center;
  flex-wrap: wrap;
}

.features {
  background: var(--color-white);
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 32px;
}

.feature-card {
  text-align: center;
  padding: 32px 24px;
  background: var(--color-bg);
  border-radius: var(--radius-lg);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.feature-card:hover {
  transform: translateY(-8px);
  box-shadow: var(--shadow-medium);
}

.feature-icon {
  font-size: 3rem;
  margin-bottom: 16px;
}

.feature-card h3 {
  font-size: 1.3rem;
  margin-bottom: 12px;
  color: var(--color-primary);
}

.feature-card p {
  color: var(--color-text-light);
  line-height: 1.7;
}

.popular {
  background: var(--color-bg-secondary);
}

.popular-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 32px;
  margin-bottom: 48px;
}

.popular-card {
  display: flex;
  gap: 20px;
  padding: 24px;
  background: var(--color-white);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-soft);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.popular-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-medium);
}

.popular-image {
  font-size: 3.5rem;
  min-width: 80px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--color-bg-secondary);
  border-radius: var(--radius-md);
}

.popular-info h3 {
  font-size: 1.2rem;
  margin-bottom: 8px;
  color: var(--color-espresso);
}

.popular-info p {
  font-size: 0.95rem;
  color: var(--color-text-light);
  margin-bottom: 12px;
  line-height: 1.5;
}

.price {
  display: inline-block;
  font-weight: 700;
  color: var(--color-primary);
  font-size: 1.1rem;
}

.popular-cta {
  text-align: center;
}

.testimonial {
  background: linear-gradient(135deg, var(--color-primary) 0%, var(--color-primary-dark) 100%);
  color: var(--color-white);
}

.testimonial-content {
  max-width: 800px;
  margin: 0 auto;
  text-align: center;
}

.testimonial-quote {
  margin-bottom: 32px;
}

.quote-mark {
  font-size: 4rem;
  color: var(--color-accent);
  opacity: 0.5;
  line-height: 1;
}

.testimonial-text {
  font-size: 1.4rem;
  font-style: italic;
  line-height: 1.8;
  margin: -20px 0;
}

.testimonial-author {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 16px;
}

.author-avatar {
  font-size: 3rem;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 50%;
  width: 70px;
  height: 70px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.author-info {
  text-align: left;
}

.author-name {
  display: block;
  font-weight: 700;
  font-size: 1.1rem;
  margin-bottom: 4px;
}

.author-role {
  font-size: 0.9rem;
  opacity: 0.8;
}

.cta {
  background: var(--color-cream);
  text-align: center;
}

.cta-content {
  max-width: 600px;
  margin: 0 auto;
}

.cta-title {
  font-size: 2.5rem;
  margin-bottom: 16px;
}

.cta-text {
  font-size: 1.1rem;
  color: var(--color-text-light);
  margin-bottom: 32px;
}

@media (max-width: 768px) {
  .hero-title {
    font-size: 2.5rem;
  }
  
  .hero-subtitle {
    font-size: 1.1rem;
  }
  
  .hero-buttons {
    flex-direction: column;
    align-items: center;
  }
  
  .features-grid,
  .popular-grid {
    grid-template-columns: 1fr;
  }
  
  .popular-card {
    flex-direction: column;
    text-align: center;
  }
  
  .popular-image {
    margin: 0 auto;
  }
  
  .testimonial-text {
    font-size: 1.1rem;
  }
  
  .cta-title {
    font-size: 2rem;
  }
}
</style>
