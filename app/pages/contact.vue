<template>
  <div class="contact-page">
    <!-- Hero Section -->
    <section class="contact-hero">
      <div class="container">
        <h1 class="page-title">Контакты</h1>
        <p class="page-subtitle">Ждём вас в гости за чашечкой вкусного кофе</p>
      </div>
    </section>

    <section class="section contact-section">
      <div class="container">
        <div class="contact-grid">
          <!-- Contact Info -->
          <div class="contact-info">
            <h2 class="info-title">Как нас найти</h2>

            <div class="contact-card">
              <div class="contact-icon">📍</div>
              <div class="contact-details">
                <h3>Адрес</h3>
                <p>ул. Кофейная, дом 12</p>
                <p class="hint">Метро Центральная, 5 минут пешком</p>
              </div>
            </div>

            <div class="contact-card">
              <div class="contact-icon">📞</div>
              <div class="contact-details">
                <h3>Телефон</h3>
                <p><a href="tel:+79991234567">+7 (999) 123-45-67</a></p>
                <p class="hint">Звоните с 8:00 до 22:00</p>
              </div>
            </div>

            <div class="contact-card">
              <div class="contact-icon">✉️</div>
              <div class="contact-details">
                <h3>Email</h3>
                <p><a href="mailto:hello@aromat.ru">hello@aromat.ru</a></p>
                <p class="hint">Отвечаем в течение дня</p>
              </div>
            </div>

            <div class="contact-card">
              <div class="contact-icon">🕐</div>
              <div class="contact-details">
                <h3>Режим работы</h3>
                <p>Пн-Пт: 8:00 - 22:00</p>
                <p>Сб-Вс: 9:00 - 23:00</p>
              </div>
            </div>

            <div class="social-links">
              <h3>Мы в соцсетях</h3>
              <div class="social-icons">
                <a href="#" class="social-icon" aria-label="Telegram">✈️</a>
                <a href="#" class="social-icon" aria-label="VK">📘</a>
                <a href="#" class="social-icon" aria-label="Instagram">📷</a>
              </div>
            </div>
          </div>

          <!-- Map -->
          <div class="contact-map">
            <div class="map-placeholder">
              <div class="map-content">
                <span class="map-icon">🗺️</span>
                <p>Интерактивная карта</p>
                <p class="map-hint">ул. Кофейная, 12</p>
                <a href="https://yandex.ru/maps" target="_blank" class="btn btn-primary">
                  Открыть в Яндекс.Картах
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Contact Form Section -->
    <section class="section form-section">
      <div class="container">
        <h2 class="section-title">Напишите нам</h2>
        <p class="section-subtitle">Есть вопрос или предложение? Будем рады услышать!</p>

        <div class="form-wrapper">
          <form class="contact-form" @submit.prevent="submitForm">
            <div class="form-row">
              <div class="form-group">
                <label for="name">Ваше имя</label>
                <input type="text" id="name" v-model="form.name" placeholder="Иван Иванов" required />
              </div>

              <div class="form-group">
                <label for="phone">Телефон</label>
                <input type="tel" id="phone" v-model="form.phone" placeholder="+7 (___) ___-__-__" required />
              </div>
            </div>

            <div class="form-group">
              <label for="email">Email</label>
              <input type="email" id="email" v-model="form.email" placeholder="example@mail.ru" required />
            </div>

            <div class="form-group">
              <label for="message">Сообщение</label>
              <textarea id="message" v-model="form.message" placeholder="Расскажите, что у вас на уме..." rows="5"
                required></textarea>
            </div>

            <button type="submit" class="btn btn-primary btn-submit">
              Отправить сообщение
            </button>

            <p v-if="formSubmitted" class="success-message">
              Спасибо! Ваше сообщение отправлено. Мы свяжемся с вами в ближайшее время. ☕
            </p>
          </form>
        </div>
      </div>
    </section>

    <!-- FAQ Section -->
    <section class="section faq-section">
      <div class="container">
        <h2 class="section-title">Частые вопросы</h2>
        <p class="section-subtitle">Ответы на популярные вопросы наших гостей</p>

        <div class="faq-grid">
          <div class="faq-item" v-for="(faq, index) in faqs" :key="index">
            <button class="faq-question" @click="toggleFaq(index)">
              <span>{{ faq.question }}</span>
              <span class="faq-toggle">{{ faq.open ? '−' : '+' }}</span>
            </button>
            <div v-show="faq.open" class="faq-answer">
              {{ faq.answer }}
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const form = ref({
  name: '',
  phone: '',
  email: '',
  message: ''
})

const formSubmitted = ref(false)

const faqs = ref([
  {
    question: 'Можно ли у вас забронировать столик?',
    answer: 'Да, вы можете позвонить нам по телефону +7 (999) 123-45-67 и забронировать столик на удобное время. Особенно рекомендуем бронировать места на вечер пятницы и выходные.',
    open: false
  },
  {
    question: 'Есть ли у вас бесплатный Wi-Fi?',
    answer: 'Да, у нас бесплатный высокоскоростной Wi-Fi. Пароль можно узнать у бариста. Мы рады гостям, которые работают за ноутбуком!',
    open: false
  },
  {
    question: 'Можно ли с детьми?',
    answer: 'Конечно! У нас есть детские стульчики, специальное детское меню и даже небольшие раскраски для маленьких гостей.',
    open: false
  },
  {
    question: 'Проводите ли вы мероприятия?',
    answer: 'Да! Мы организуем вечера живой музыки, выставки местных художников, кофейные мастер-классы. Следите за анонсами в наших соцсетях.',
    open: false
  },
  {
    question: 'Есть ли веганские опции?',
    answer: 'Да, у нас есть растительное молоко (овсяное, миндальное, кокосовое) и несколько веганских десертов. Спросите бариста о доступных опциях.',
    open: false
  }
])

const toggleFaq = (index) => {
  faqs.value[index].open = !faqs.value[index].open
}

const submitForm = () => {
  formSubmitted.value = true
  form.value = { name: '', phone: '', email: '', message: '' }
  setTimeout(() => {
    formSubmitted.value = false
  }, 5000)
}

useHead({
  title: 'Контакты | Кофейня Аромат'
})
</script>

<style scoped>
.contact-hero {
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

.contact-section {
  background: var(--color-white);
}

.contact-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 60px;
}

.info-title {
  font-size: 2rem;
  margin-bottom: 32px;
  color: var(--color-espresso);
}

.contact-card {
  display: flex;
  gap: 20px;
  padding: 20px;
  background: var(--color-bg);
  border-radius: var(--radius-lg);
  margin-bottom: 20px;
  transition: transform 0.3s ease;
}

.contact-card:hover {
  transform: translateX(8px);
}

.contact-icon {
  font-size: 2.5rem;
  min-width: 50px;
}

.contact-details h3 {
  font-size: 1.1rem;
  margin-bottom: 8px;
  color: var(--color-primary);
}

.contact-details p {
  color: var(--color-text);
  line-height: 1.5;
}

.contact-details a {
  color: var(--color-primary);
  font-weight: 500;
}

.hint {
  font-size: 0.9rem;
  color: var(--color-text-light) !important;
}

.social-links {
  margin-top: 32px;
  padding-top: 32px;
  border-top: 1px solid var(--color-bg-secondary);
}

.social-links h3 {
  font-size: 1.1rem;
  margin-bottom: 16px;
  color: var(--color-espresso);
}

.social-icons {
  display: flex;
  gap: 16px;
}

.social-icon {
  font-size: 2rem;
  transition: transform 0.3s ease;
}

.social-icon:hover {
  transform: scale(1.2);
}

.contact-map {
  display: flex;
  align-items: center;
}

.map-placeholder {
  width: 100%;
  aspect-ratio: 1;
  background: linear-gradient(135deg, var(--color-bg-secondary), var(--color-cream));
  border-radius: var(--radius-lg);
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: var(--shadow-soft);
}

.map-content {
  text-align: center;
  padding: 40px;
}

.map-icon {
  font-size: 5rem;
  display: block;
  margin-bottom: 16px;
}

.map-content p {
  font-size: 1.2rem;
  color: var(--color-text);
  margin-bottom: 8px;
}

.map-hint {
  color: var(--color-text-light) !important;
  margin-bottom: 24px;
}

.form-section {
  background: var(--color-bg-secondary);
}

.form-wrapper {
  max-width: 700px;
  margin: 0 auto;
}

.contact-form {
  background: var(--color-white);
  padding: 40px;
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-soft);
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}

.form-group {
  margin-bottom: 24px;
}

.form-group label {
  display: block;
  font-weight: 600;
  margin-bottom: 8px;
  color: var(--color-espresso);
}

.form-group input,
.form-group textarea {
  width: 100%;
  padding: 14px 16px;
  border: 2px solid var(--color-bg-secondary);
  border-radius: var(--radius-md);
  font-family: var(--font-body);
  font-size: 1rem;
  color: var(--color-text);
  transition: border-color 0.3s ease;
}

.form-group input:focus,
.form-group textarea:focus {
  outline: none;
  border-color: var(--color-primary);
}

.form-group textarea {
  resize: vertical;
  min-height: 120px;
}

.btn-submit {
  width: 100%;
  padding: 16px 32px;
}

.success-message {
  text-align: center;
  padding: 20px;
  background: #d4edda;
  color: #155724;
  border-radius: var(--radius-md);
  margin-top: 20px;
  font-weight: 500;
}

.faq-section {
  background: var(--color-white);
}

.faq-grid {
  max-width: 800px;
  margin: 0 auto;
}

.faq-item {
  background: var(--color-bg);
  border-radius: var(--radius-lg);
  margin-bottom: 16px;
  overflow: hidden;
}

.faq-question {
  width: 100%;
  padding: 20px 24px;
  background: none;
  border: none;
  text-align: left;
  font-family: var(--font-body);
  font-size: 1.1rem;
  font-weight: 600;
  color: var(--color-espresso);
  cursor: pointer;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.faq-toggle {
  font-size: 1.5rem;
  color: var(--color-primary);
  min-width: 30px;
}

.faq-answer {
  padding: 0 24px 20px;
  color: var(--color-text-light);
  line-height: 1.7;
}

@media (max-width: 768px) {
  .page-title {
    font-size: 2rem;
  }

  .contact-grid {
    grid-template-columns: 1fr;
    gap: 40px;
  }

  .form-row {
    grid-template-columns: 1fr;
  }

  .contact-form {
    padding: 24px;
  }

  .map-placeholder {
    aspect-ratio: auto;
    min-height: 300px;
  }
}
</style>
