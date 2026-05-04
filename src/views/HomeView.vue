<template>
  <div class="home">
    <h1>Добро пожаловать!</h1>
    <p>Это главная страница нашего приложения</p>
    <div class="info-block">
      <h2>О приложении</h2>
      <p>Лабораторная работа №11</p>
    </div>
  </div>
</template>

<script>
export default {
  name: 'HomeView'
}
</script>

<style scoped>

h1 {
  color: #2c3e50;
}
.info-block {
  margin-top: 20px;
  padding: 15px;
  background-color: #f0f0f0;
  border-radius: 8px;
}
</style>