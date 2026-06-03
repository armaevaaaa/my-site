// Подсчёт фото и лайков
document.addEventListener('DOMContentLoaded', () => {
    // Счётчик фотографий
    const cards = document.querySelectorAll('.card');
    const photoCounter = document.getElementById('photo-counter');
    if (photoCounter) photoCounter.textContent = cards.length;

    // Система лайков
    let totalLikes = 0;
    const totalLikesSpan = document.getElementById('total-likes');
    const likeBtns = document.querySelectorAll('.like-btn');

    function updateTotalLikes() {
        if (totalLikesSpan) totalLikesSpan.textContent = totalLikes;
    }

    likeBtns.forEach(btn => {
        const likesSpan = btn.querySelector('.likes');
        let likes = parseInt(likesSpan.textContent) || 0;
        
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            if (btn.classList.contains('liked')) {
                likes--;
                totalLikes--;
                btn.classList.remove('liked');
            } else {
                likes++;
                totalLikes++;
                btn.classList.add('liked');
            }
            likesSpan.textContent = likes;
            updateTotalLikes();
            
            // Анимация
            btn.style.transform = 'scale(1.2)';
            setTimeout(() => btn.style.transform = 'scale(1)', 150);
        });
    });

    // Обработка отправки формы (демо)
    const form = document.getElementById('contactForm');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Спасибо! Сообщение отправлено (демо-режим).');
            form.reset();
        });
    }
});