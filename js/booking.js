
const bookingForm = document.getElementById('bookingForm');
const bookingSuccess = document.getElementById('bookingSuccess');

bookingForm.addEventListener('submit', function(event) {

    // Не отправляем форму на сервер
    event.preventDefault();

    // Проверяем обязательные поля
    if (!bookingForm.checkValidity()) {

        event.stopPropagation();

    } else {

        // Показываем сообщение об успешной записи
        bookingSuccess.classList.remove('d-none');

        // Очищаем поля формы
        bookingForm.reset();

    }

    // Показываем ошибки, если поля заполнены неправильно
    bookingForm.classList.add('was-validated');

});

