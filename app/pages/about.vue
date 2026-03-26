<template>
  <div class="about-page">
    <!-- Hero Section -->
    <section class="about-hero">
      <div class="container">
        <h1 class="page-title">О нашей кофейне</h1>
        <p class="page-subtitle">История любви к кофе, рассказанная в каждой чашке</p>
      </div>
    </section>

    <!-- Story Section -->
    <section class="section story-section">
      <div class="container">
        <div class="story-grid">
          <div class="story-content">
            <h2 class="section-title" style="text-align: left;">Наша история</h2>
            <p class="story-text">
              Кофейня «Аромат» открылась в 2020 году в небольшом уютном уголке города. 
              Всё началось с мечты двух друзей — Алексея и Марии — создать место, 
              где можно остановиться в быстром ритме города и насладиться моментом.
            </p>
            <p class="story-text">
              Мы сами выбираем зёрна на лучших плантациях Эфиопии, Колумбии и Бразилии, 
              обжариваем их небольшими партиями и готовим с такой же любовью, с какой 
              наши бабушки пекли пироги по воскресеньям.
            </p>
            <p class="story-text">
              Сегодня «Аромат» — это не просто кофейня, а место встречи друзей, 
              работы за ноутбуком, первых свиданий и тёплых разговоров до закрытия.
            </p>
          </div>
          <div class="story-image">
            <div class="image-placeholder">☕🏡</div>
          </div>
        </div>
      </div>
    </section>

    <!-- Values Section -->
    <section class="section values-section">
      <div class="container">
        <h2 class="section-title">Наши ценности</h2>
        <p class="section-subtitle">То, во что мы верим и что вкладываем в каждую чашку</p>
        
        <div class="values-grid">
          <div class="value-card">
            <div class="value-icon">🌿</div>
            <h3>Качество</h3>
            <p>Используем только 100% арабику спешелти класса и свежее фермерское молоко</p>
          </div>
          
          <div class="value-card">
            <div class="value-icon">❤️</div>
            <h3>Забота</h3>
            <p>Помним имена постоянных гостей и их любимые напитки</p>
          </div>
          
          <div class="value-card">
            <div class="value-icon">🌍</div>
            <h3>Экологичность</h3>
            <p>Используем биоразлагаемую посуду и поддерживаем местных поставщиков</p>
          </div>
          
          <div class="value-card">
            <div class="value-icon">🎨</div>
            <h3>Творчество</h3>
            <p>Проводим выставки местных художников и вечера живой музыки</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Team Section -->
    <section class="section team-section">
      <div class="container">
        <h2 class="section-title">Наша команда</h2>
        <p class="section-subtitle">Люди, которые создают для вас лучшие напитки</p>
        
        <div class="team-grid">
          <div class="team-card">
            <div class="team-avatar">👨‍🍳</div>
            <h3>Алексей</h3>
            <span class="team-role">Основатель и обжарщик</span>
            <p class="team-desc">10 лет в кофейной индустрии, объездил 15 стран в поисках лучших зёрен</p>
          </div>
          
          <div class="team-card">
            <div class="team-avatar">👩‍🍳</div>
            <h3>Мария</h3>
            <span class="team-role">Основатель и шеф-кондитер</span>
            <p class="team-desc">Автор всех десертов в меню, училась во Франции у лучших pâtissiers</p>
          </div>
          
          <div class="team-card">
            <div class="team-avatar">🧑‍🍳</div>
            <h3>Дмитрий</h3>
            <span class="team-role">Старший бариста</span>
            <p class="team-desc">Призёр чемпионата бариста 2024, знает о кофе всё и даже больше</p>
          </div>
          
          <div class="team-card">
            <div class="team-avatar">👩‍🎨</div>
            <h3>Анна</h3>
            <span class="team-role">Бариста и художник</span>
            <p class="team-desc">Мастер латте-арта, рисует на пенке настоящие шедевры</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Stats Section -->
    <section class="section stats-section">
      <div class="container">
        <div class="stats-grid">
          <div class="stat-item">
            <span class="stat-number">50 000+</span>
            <span class="stat-label">Чашек кофе в год</span>
          </div>
          <div class="stat-item">
            <span class="stat-number">12</span>
            <span class="stat-label">Видов зёрен</span>
          </div>
          <div class="stat-item">
            <span class="stat-number">5+</span>
            <span class="stat-label">Лет радости</span>
          </div>
          <div class="stat-item">
            <span class="stat-number">∞</span>
            <span class="stat-label">Улыбок гостей</span>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="section cta-section">
      <div class="container">
        <div class="cta-content">
          <h2 class="cta-title">Станьте частью нашей семьи</h2>
          <p class="cta-text">
            Заходите к нам за кофе, оставайтесь за атмосферой. 
            Мы всегда рады новым друзьям!
          </p>
          <NuxtLink to="/contact" class="btn btn-primary">Заглянуть в гости</NuxtLink>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
useHead({
  title: 'О нас | Кофейня Аромат'
})
</script>

<style scoped>
.about-hero {
  background: linear-gradient(135deg, var(--color-bg-secondary) 0%, var(--color-cream) 100%);
  padding: 80px 0 60px;
  text-align: center;
}

.page-title {
  font-size: 3rem;
  margin-bottom: 16px;
  color: var(--color-espresso);
}

.page-subtitle {
  font-size: 1.2rem;
  color: var(--color-text-light);
  max-width: 600px;
  margin: 0 auto;
}

.story-section {
  background: var(--color-white);
}

.story-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 60px;
  align-items: center;
}

.story-content {
  padding-right: 20px;
}

.story-text {
  font-size: 1.1rem;
  line-height: 1.8;
  color: var(--color-text);
  margin-bottom: 20px;
}

.story-image {
  display: flex;
  justify-content: center;
  align-items: center;
}

.image-placeholder {
  font-size: 10rem;
  background: var(--color-bg-secondary);
  border-radius: var(--radius-lg);
  padding: 60px;
  text-align: center;
}

.values-section {
  background: var(--color-bg);
}

.values-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 32px;
}

.value-card {
  text-align: center;
  padding: 32px 24px;
  background: var(--color-white);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-soft);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.value-card:hover {
  transform: translateY(-8px);
  box-shadow: var(--shadow-medium);
}

.value-icon {
  font-size: 3.5rem;
  margin-bottom: 16px;
}

.value-card h3 {
  font-size: 1.3rem;
  color: var(--color-primary);
  margin-bottom: 12px;
}

.value-card p {
  color: var(--color-text-light);
  line-height: 1.7;
}

.team-section {
  background: var(--color-white);
}

.team-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 32px;
}

.team-card {
  text-align: center;
  padding: 32px 24px;
  background: var(--color-bg);
  border-radius: var(--radius-lg);
  transition: transform 0.3s ease;
}

.team-card:hover {
  transform: translateY(-8px);
}

.team-avatar {
  font-size: 5rem;
  margin-bottom: 20px;
}

.team-card h3 {
  font-size: 1.3rem;
  margin-bottom: 8px;
  color: var(--color-espresso);
}

.team-role {
  display: block;
  color: var(--color-primary);
  font-weight: 600;
  margin-bottom: 12px;
}

.team-desc {
  font-size: 0.95rem;
  color: var(--color-text-light);
  line-height: 1.6;
}

.stats-section {
  background: linear-gradient(135deg, var(--color-primary) 0%, var(--color-primary-dark) 100%);
  color: var(--color-white);
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 40px;
  text-align: center;
}

.stat-number {
  display: block;
  font-size: 3rem;
  font-weight: 700;
  font-family: var(--font-heading);
  color: var(--color-accent);
  margin-bottom: 8px;
}

.stat-label {
  font-size: 1rem;
  opacity: 0.9;
}

.cta-section {
  background: var(--color-bg-secondary);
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
  line-height: 1.7;
}

@media (max-width: 768px) {
  .page-title {
    font-size: 2rem;
  }
  
  .story-grid {
    grid-template-columns: 1fr;
    gap: 40px;
  }
  
  .story-content {
    padding-right: 0;
  }
  
  .image-placeholder {
    font-size: 6rem;
    padding: 40px;
  }
  
  .values-grid,
  .team-grid,
  .stats-grid {
    grid-template-columns: 1fr;
  }
  
  .cta-title {
    font-size: 2rem;
  }
}
</style>
