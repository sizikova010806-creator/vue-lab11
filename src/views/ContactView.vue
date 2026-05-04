<template>
  <div class="contact">
    <h1>Контакты</h1>
    
    <div class="contact-info">
      <h2>Свяжитесь с нами:</h2>
      <p><strong>Email:</strong> info@example.com</p>
      <p><strong>Телефон:</strong> +7 (999) 999 99 99</p>

    </div>

    <div class="contact-form">
      <h2>Напишите нам:</h2>
      <form>
        <div>
          <label>Ваше имя:</label><br>
          <input type="text" placeholder="Введите имя">
        </div>
        <div>
          <label>Email:</label><br>
          <input type="email" placeholder="Введите email">
        </div>
        <div>
          <label>Сообщение:</label><br>
          <textarea rows="4" placeholder="Ваше сообщение"></textarea>
        </div>
        <button type="submit">Отправить</button>
      </form>
    </div>
  </div>
</template>

<script>
export default {
  name: 'ContactView'
}
</script>

<style scoped>
.contact-info, .contact-form {
  margin-top: 20px;
  padding: 15px;
  background-color: #f9f9f9;
  border-radius: 8px;
}
input, textarea {
  width: 100%;
  max-width: 300px;
  padding: 8px;
  margin: 5px 0;
  border: 1px solid #ddd;
  border-radius: 4px;
}
button {
  margin-top: 10px;
  padding: 10px 20px;
  background-color: #42b983;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}
</style>