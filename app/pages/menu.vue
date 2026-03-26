<template>
  <div class="menu-page">
    <section class="menu-hero">
      <div class="container">
        <h1 class="page-title">Наше меню</h1>
        <p class="page-subtitle">
          Свежеобжаренный кофе, авторские напитки и домашние десерты
        </p>
      </div>
    </section>

    <section class="section menu-section">
      <div class="container">
        <!-- Category Tabs -->
        <div class="category-tabs">
          <button v-for="category in categories" :key="category.id"
            :class="['tab-btn', { active: activeCategory === category.id }]" @click="activeCategory = category.id">
            {{ category.icon }} {{ category.name }}
          </button>
        </div>

        <!-- Menu Items -->
        <div class="menu-grid">
          <div v-for="item in filteredItems" :key="item.id" class="menu-item">
            <div class="menu-item-image">{{ item.icon }}</div>
            <div class="menu-item-info">
              <div class="menu-item-header">
                <h3 class="menu-item-title">{{ item.name }}</h3>
                <span class="menu-item-price">{{ item.price }} ₽</span>
              </div>
              <p class="menu-item-description">{{ item.description }}</p>
              <div v-if="item.tags" class="menu-item-tags">
                <span v-for="tag in item.tags" :key="tag" class="tag">
                  {{ tag }}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Special Offers -->
    <section class="section special-offers">
      <div class="container">
        <h2 class="section-title">Спецпредложения</h2>
        <p class="section-subtitle">Выгодные комбинации для наших гостей</p>

        <div class="offers-grid">
          <div class="offer-card">
            <div class="offer-badge">-15%</div>
            <div class="offer-content">
              <h3>Утренний набор</h3>
              <p>Любой кофе + свежий круассан</p>
              <div class="offer-price">
                <span class="old-price">430 ₽</span>
                <span class="new-price">365 ₽</span>
              </div>
              <p class="offer-time">Действует до 11:00</p>
            </div>
          </div>

          <div class="offer-card">
            <div class="offer-badge">-20%</div>
            <div class="offer-content">
              <h3>Вечерний отдых</h3>
              <p>Чай + десерт после 18:00</p>
              <div class="offer-price">
                <span class="old-price">400 ₽</span>
                <span class="new-price">320 ₽</span>
              </div>
              <p class="offer-time">Действует после 18:00</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const activeCategory = ref('coffee')

const categories = [
  { id: 'coffee', name: 'Кофе', icon: '☕' },
  { id: 'tea', name: 'Чай', icon: '🍵' },
  { id: 'desserts', name: 'Десерты', icon: '🍰' },
  { id: 'bakery', name: 'Выпечка', icon: '🥐' }
]

const menuItems = [
  // Кофе
  { id: 1, category: 'coffee', name: 'Эспрессо', price: 180, description: 'Классический итальянский эспрессо, 30 мл', icon: '☕', tags: ['хит'] },
  { id: 2, category: 'coffee', name: 'Американо', price: 200, description: 'Эспрессо с горячей водой, 120 мл', icon: '☕' },
  { id: 3, category: 'coffee', name: 'Капучино', price: 250, description: 'Эспрессо с молоком и плотной пенкой, 180 мл', icon: '☕', tags: ['хит', 'рекомендуем'] },
  { id: 4, category: 'coffee', name: 'Латте', price: 270, description: 'Мягкий кофейный напиток с большим количеством молока, 240 мл', icon: '☕' },
  { id: 5, category: 'coffee', name: 'Флэт уайт', price: 280, description: 'Двойной эспрессо с молоком, 160 мл', icon: '☕', tags: ['новый'] },
  { id: 6, category: 'coffee', name: 'Раф', price: 320, description: 'Сливочный кофе с ванильным сахаром, 200 мл', icon: '☕', tags: ['рекомендуем'] },
  { id: 7, category: 'coffee', name: 'Мокачино', price: 310, description: 'Кофе с шоколадом и молоком, 220 мл', icon: '🍫☕' },
  { id: 8, category: 'coffee', name: 'Айс-латте', price: 290, description: 'Холодный латте со льдом, 300 мл', icon: '🧊☕', tags: ['сезонное'] },

  // Чай
  { id: 9, category: 'tea', name: 'Чёрный чай', price: 180, description: 'Крепкий чёрный чай с цитрусовыми нотами', icon: '🍵' },
  { id: 10, category: 'tea', name: 'Зелёный чай', price: 180, description: 'Лёгкий зелёный чай с травяными нотами', icon: '🍵' },
  { id: 11, category: 'tea', name: 'Облепиховый чай', price: 290, description: 'Витаминный чай с облепихой и мёдом, 300 мл', icon: '🍵', tags: ['рекомендуем'] },
  { id: 12, category: 'tea', name: 'Имбирный чай', price: 270, description: 'Согревающий чай с имбирём и лимоном', icon: '🍵' },
  { id: 13, category: 'tea', name: 'Ромашковый чай', price: 200, description: 'Успокаивающий травяной чай', icon: '🌼' },
  { id: 14, category: 'tea', name: 'Чайная коллекция', price: 350, description: 'Набор из трёх видов чая на выбор', icon: '🍵🍵🍵' },

  // Десерты
  { id: 15, category: 'desserts', name: 'Тирамису', price: 320, description: 'Классический итальянский десерт с маскарпоне', icon: '🍰', tags: ['хит'] },
  { id: 16, category: 'desserts', name: 'Чизкейк', price: 340, description: 'Нежный сливочный чизкейк с ягодным соусом', icon: '🍰', tags: ['рекомендуем'] },
  { id: 17, category: 'desserts', name: 'Шоколадный брауни', price: 280, description: 'Тёплый шоколадный пирог с шариком мороженого', icon: '🍫' },
  { id: 18, category: 'desserts', name: 'Панна-котта', price: 290, description: 'Ванильная панна-котта с малиновым кули', icon: '🍮' },
  { id: 19, category: 'desserts', name: 'Медовик', price: 260, description: 'Традиционный медовик со сметанным кремом', icon: '🍰' },
  { id: 20, category: 'desserts', name: 'Фруктовый салат', price: 320, description: 'Свежие сезонные фрукты с йогуртом', icon: '🥗', tags: ['лёгкое'] },

  // Выпечка
  { id: 21, category: 'bakery', name: 'Круассан классический', price: 180, description: 'Свежий французский круассан с маслом', icon: '🥐', tags: ['хит'] },
  { id: 22, category: 'bakery', name: 'Круассан с миндалём', price: 220, description: 'Круассан с миндальным кремом', icon: '🥐' },
  { id: 23, category: 'bakery', name: 'Круассан с шоколадом', price: 210, description: 'Круассан с бельгийским шоколадом', icon: '🥐🍫' },
  { id: 24, category: 'bakery', name: 'Синнабон', price: 240, description: 'Булочка с корицей и сливочной глазурью', icon: '🥐', tags: ['рекомендуем'] },
  { id: 25, category: 'bakery', name: 'Маффин', price: 170, description: 'Домашний маффин на выбор: шоколад/ягода', icon: '🧁' },
  { id: 26, category: 'bakery', name: 'Печенье дня', price: 120, description: 'Свежее печенье по рецепту шефа', icon: '🍪' }
]

const filteredItems = computed(() => {
  return menuItems.filter(item => item.category === activeCategory.value)
})

useHead({
  title: 'Меню | Кофейня Аромат'
})
</script>

<style scoped>
.menu-hero {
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

.category-tabs {
  display: flex;
  gap: 12px;
  justify-content: center;
  flex-wrap: wrap;
  margin-bottom: 40px;
}

.tab-btn {
  padding: 12px 24px;
  border: 2px solid var(--color-bg-secondary);
  background: var(--color-white);
  border-radius: var(--radius-md);
  font-family: var(--font-body);
  font-size: 1rem;
  font-weight: 500;
  color: var(--color-text);
  cursor: pointer;
  transition: all 0.3s ease;
}

.tab-btn:hover {
  border-color: var(--color-primary);
  color: var(--color-primary);
}

.tab-btn.active {
  background: var(--color-primary);
  border-color: var(--color-primary);
  color: var(--color-white);
}

.menu-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 24px;
}

.menu-item {
  display: flex;
  gap: 20px;
  padding: 24px;
  background: var(--color-white);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-soft);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.menu-item:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-medium);
}

.menu-item-image {
  font-size: 3rem;
  min-width: 70px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--color-bg-secondary);
  border-radius: var(--radius-md);
}

.menu-item-info {
  flex: 1;
}

.menu-item-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 8px;
}

.menu-item-title {
  font-size: 1.15rem;
  color: var(--color-espresso);
}

.menu-item-price {
  font-weight: 700;
  color: var(--color-primary);
  font-size: 1.1rem;
  white-space: nowrap;
}

.menu-item-description {
  font-size: 0.95rem;
  color: var(--color-text-light);
  line-height: 1.5;
  margin-bottom: 12px;
}

.menu-item-tags {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.tag {
  padding: 4px 10px;
  background: var(--color-bg-secondary);
  border-radius: var(--radius-sm);
  font-size: 0.8rem;
  font-weight: 500;
  color: var(--color-primary);
}

.special-offers {
  background: var(--color-bg-secondary);
}

.offers-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 32px;
}

.offer-card {
  position: relative;
  background: var(--color-white);
  border-radius: var(--radius-lg);
  padding: 32px;
  box-shadow: var(--shadow-soft);
  overflow: hidden;
}

.offer-badge {
  position: absolute;
  top: 20px;
  right: 20px;
  background: linear-gradient(135deg, #e74c3c, #c0392b);
  color: white;
  padding: 8px 16px;
  border-radius: var(--radius-md);
  font-weight: 700;
  font-size: 1.1rem;
}

.offer-content h3 {
  font-size: 1.4rem;
  margin-bottom: 8px;
  color: var(--color-espresso);
}

.offer-content p {
  color: var(--color-text-light);
  margin-bottom: 16px;
}

.offer-price {
  display: flex;
  gap: 16px;
  align-items: center;
  margin-bottom: 12px;
}

.old-price {
  text-decoration: line-through;
  color: var(--color-text-light);
  font-size: 1.1rem;
}

.new-price {
  font-size: 1.5rem;
  font-weight: 700;
  color: #27ae60;
}

.offer-time {
  font-size: 0.9rem;
  color: var(--color-primary);
  font-weight: 500;
}

@media (max-width: 768px) {
  .page-title {
    font-size: 2rem;
  }

  .category-tabs {
    flex-direction: column;
    align-items: stretch;
  }

  .tab-btn {
    text-align: center;
  }

  .menu-grid {
    grid-template-columns: 1fr;
  }

  .menu-item {
    flex-direction: column;
    text-align: center;
  }

  .menu-item-image {
    margin: 0 auto;
  }

  .menu-item-header {
    flex-direction: column;
    align-items: center;
    gap: 8px;
  }

  .menu-item-tags {
    justify-content: center;
  }

  .offers-grid {
    grid-template-columns: 1fr;
  }
}
</style>
