function checkPass() {
    const pass = document.getElementById('admin-pass').value;
    if (pass === 'admin123') {
        document.getElementById('login-screen').style.display = 'none';
        renderAdminApps();
    } else {
        document.getElementById('error').style.display = 'block';
    }
}

function renderAdminApps() {
    const tbody = document.getElementById('admin-tbody');
    const apps = JSON.parse(localStorage.getItem('dental_apps') || '[]');

    if (apps.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6" style="text-align:center; padding: 4rem; color: #94a3b8;">Заявок пока нет</td></tr>';
        return;
    }

    tbody.innerHTML = apps.map(app => `
        <tr>
            <td style="font-weight: 500;">${app.date}</td>
            <td style="font-weight: 600;">${app.name}</td>
            <td>${app.service}</td>
            <td>${app.phone}</td>
            <td><span class="status-badge">Новая</span></td>
            <td><button onclick="deleteApp(${app.id})" class="delete-btn">Удалить</button></td>
        </tr>
    `).reverse().join('');
}

function deleteApp(id) {
    if (!confirm('Удалить эту заявку?')) return;
    let apps = JSON.parse(localStorage.getItem('dental_apps') || '[]');
    apps = apps.filter(a => a.id !== id);
    localStorage.setItem('dental_apps', JSON.stringify(apps));
    renderAdminApps();
}

function clearAll() {
    if (!confirm('Удалить ВСЕ заявки?')) return;
    localStorage.removeItem('dental_apps');
    renderAdminApps();
}

// Позволяем входить по Enter
document.getElementById('admin-pass').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') checkPass();
});
