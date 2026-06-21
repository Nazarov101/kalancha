document.addEventListener('DOMContentLoaded', function() {
    // Находим все ссылки внутри мобильного меню, которые ведут на якоря (#)
    const mobileLinks = document.querySelectorAll('.mobile-menu__link[href^="#"]');
    
    // Получаем экземпляр Offcanvas меню Bootstrap
    const menuElement = document.getElementById('mobileMenu');
    const bsOffcanvas = bootstrap.Offcanvas.getOrCreateInstance(menuElement);

    mobileLinks.forEach(link => {
        link.addEventListener('click', function() {
            // Закрываем меню
            bsOffcanvas.hide();
            
            // Плавный скролл (Bootstrap сам это делает через data-bs-scroll, 
            // но для надежности можно добавить JS, если нужно)
        });
    });

    // Обработка формы (простая имитация)
    const form = document.querySelector('form');
    if(form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Спасибо! Ваша заявка отправлена. Мы свяжемся с вами.');
            form.reset();
        });
    }
});