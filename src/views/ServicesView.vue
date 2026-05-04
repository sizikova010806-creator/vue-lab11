<template>
  <div class="services">
    <h1>Наши услуги</h1>
    
    <div class="services-list">
      <div class="service-card">
        <h3>Веб-разработка</h3>
        <p>Создание современных веб-приложений на Vue.js</p>
        <span class="price">от 5000 руб.</span>
      </div>
      
      <div class="service-card">
        <h3>Мобильная разработка</h3>
        <p>Разработка мобильных приложений</p>
        <span class="price">от 10000 руб.</span>
      </div>
      
      <div class="service-card">
        <h3>Консалтинг</h3>
        <p>Помощь в выборе технологий и архитектуры</p>
        <span class="price">от 3000 руб.</span>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'ServicesView'
}
</script>

<style scoped>
.services-list {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 20px;
  margin-top: 20px;
}
.service-card {
  padding: 20px;
  border: 1px solid #ddd;
  border-radius: 8px;
  background-color: white;
  transition: transform 0.3s;
}
.service-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 5px 15px rgba(0,0,0,0.1);
}
.price {
  display: inline-block;
  margin-top: 10px;
  padding: 5px 10px;
  background-color: #42b983;
  color: white;
  border-radius: 4px;
  font-weight: bold;
}
</style>