<template>
  <div class="about">
    <h1>О нас</h1>
    <p>Информация о нашей компании</p>
    
    <div class="advantages">
      <h2>Наши преимущества:</h2>
      <ul>
        <li>Современные технологии</li>
        <li>Профессиональная команда</li>
        <li>Индивидуальный подход</li>
        <li>Поддержка 24/7</li>
      </ul>
    </div>
  </div>
</template>

<script>
export default {
  name: 'AboutView'
}
</script>

<style scoped>
.advantages {
  margin-top: 20px;
}
.advantages ul {
  list-style-type: disc;
  margin-left: 20px;
}
</style>