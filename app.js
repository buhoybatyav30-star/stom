// Данные услуг
const services = [
    { title: 'Лечение кариеса', price: 'от 3 500 ₽', desc: 'Профессиональное лечение с использованием современных композитов.' },
    { title: 'Проф. гигиена', price: '4 900 ₽', desc: 'Ультразвуковая чистка и AirFlow для сияющей улыбки.' },
    { title: 'Имплантация', price: 'от 45 000 ₽', desc: 'Восстановление зубов лучшими мировыми системами.' },
    { title: 'Отбеливание', price: '15 000 ₽', desc: 'Безопасное профессиональное осветление эмали.' }
];

// Отрисовка услуг
function renderServices() {
    const grid = document.getElementById('services-grid');
    if (!grid) return;
    
    grid.innerHTML = services.map(s => `
        <div class="service-card">
            <h3>${s.title}</h3>
            <p>${s.desc}</p>
            <div class="price-tag">${s.price}</div>
        </div>
    `).join('');
}

// Управление заявками через localStorage
const bookingForm = document.getElementById('booking-form');
if (bookingForm) {
    bookingForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const appointment = {
            id: Date.now(),
            name: document.getElementById('name').value,
            phone: document.getElementById('phone').value,
            service: document.getElementById('service-select').value,
            date: new Date().toLocaleString(),
            status: 'Новая'
        };

        const appointments = JSON.parse(localStorage.getItem('dental_apps') || '[]');
        appointments.push(appointment);
        localStorage.setItem('dental_apps', JSON.stringify(appointments));

        alert('Спасибо! Ваша заявка принята. Мы перезвоним вам в ближайшее время.');
        bookingForm.reset();
    });
}

// Инициализация при загрузке
window.addEventListener('DOMContentLoaded', () => {
    renderServices();
    console.log('Dentio App Initialized');
});
