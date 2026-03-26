<template>
  <footer class="footer">
    <div class="container">
      <div class="footer-content">
        <div class="footer-section">
          <h3 class="footer-title">
            <span class="footer-icon">☕</span>
            Аромат
          </h3>
          <p class="footer-text">
            Уютная кофейня, где каждая чашка рассказываёт историю.
          </p>
        </div>
        
        <div class="footer-section">
          <h4 class="footer-heading">Навигация</h4>
          <ul class="footer-links">
            <li><NuxtLink to="/">Главная</NuxtLink></li>
            <li><NuxtLink to="/menu">Меню</NuxtLink></li>
            <li><NuxtLink to="/about">О нас</NuxtLink></li>
            <li><NuxtLink to="/contact">Контакты</NuxtLink></li>
          </ul>
        </div>
        
        <div class="footer-section">
          <h4 class="footer-heading">Контакты</h4>
          <ul class="footer-contact">
            <li>📍 ул. Кофейная, 12</li>
            <li>📞 +7 (999) 123-45-67</li>
            <li>✉️ hello@aromat.ru</li>
          </ul>
        </div>
        
        <div class="footer-section">
          <h4 class="footer-heading">Режим работы</h4>
          <ul class="footer-hours">
            <li>Пн-Пт: 8:00 - 22:00</li>
            <li>Сб-Вс: 9:00 - 23:00</li>
          </ul>
        </div>
      </div>
      
      <div class="footer-bottom">
        <p>&copy; 2026 Кофейня «Аромат». Все права защищены.</p>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  background: var(--color-espresso);
  color: var(--color-bg);
  padding: 60px 0 24px;
  margin-top: 80px;
}

.footer-content {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 40px;
  margin-bottom: 40px;
}

.footer-title {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 1.5rem;
  color: var(--color-accent);
  margin-bottom: 16px;
}

.footer-icon {
  font-size: 1.8rem;
}

.footer-text {
  color: var(--color-bg-secondary);
  line-height: 1.8;
}

.footer-heading {
  font-family: var(--font-body);
  font-size: 1rem;
  font-weight: 700;
  color: var(--color-accent);
  margin-bottom: 20px;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.footer-links,
.footer-contact,
.footer-hours {
  list-style: none;
}

.footer-links li,
.footer-contact li,
.footer-hours li {
  margin-bottom: 12px;
}

.footer-links a {
  color: var(--color-bg-secondary);
  transition: color 0.3s ease;
}

.footer-links a:hover {
  color: var(--color-accent);
}

.footer-contact li,
.footer-hours li {
  color: var(--color-bg-secondary);
}

.footer-bottom {
  border-top: 1px solid rgba(212, 165, 116, 0.3);
  padding-top: 24px;
  text-align: center;
  color: var(--color-bg-secondary);
  font-size: 0.9rem;
}

@media (max-width: 768px) {
  .footer {
    padding: 40px 0 20px;
  }
  
  .footer-content {
    grid-template-columns: 1fr;
    gap: 32px;
  }
}
</style>
