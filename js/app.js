// NexoNews - Premium News Portal

document.addEventListener('DOMContentLoaded', function() {
    loadArticles();
    setupMobileMenu();
    setupNewsletter();
});

async function loadArticles() {
    try {
        const response = await fetch('articles.json?' + Date.now());
        const data = await response.json();
        renderHero(data);
        renderSection('latestNews', data.latest);
        renderSection('techNews', data.tech);
        renderSection('cryptoNews', data.crypto);
        renderSection('economyNews', data.economy);
    } catch (error) {
        console.error('Error loading articles:', error);
    }
}

function renderHero(data) {
    const featured = data.featured;
    const heroMain = document.getElementById('heroMain');
    heroMain.dataset.id = featured.id;
    heroMain.dataset.url = featured.url || '#';
    heroMain.onclick = () => openArticle(featured.id, featured.url);
    heroMain.innerHTML = `
        <img src="${featured.image}" alt="${featured.title}">
        <div class="hero-content">
            <span class="category">${featured.category}</span>
            <h1>${featured.title}</h1>
            <div class="meta">
                <span>📝 ${featured.author}</span>
                <span>📅 ${featured.date}</span>
                <span>⏱️ ${featured.readTime}</span>
            </div>
        </div>
    `;

    const sidebarHTML = data.sidebar.map(article => `
        <article onclick="openArticle('${article.id}', '${article.url || '#'}')">
            <img src="${article.image}" alt="${article.title}">
            <div class="article-content">
                <span class="category">${article.category}</span>
                <h3>${article.title}</h3>
            </div>
        </article>
    `).join('');
    
    document.getElementById('heroSidebar').innerHTML = sidebarHTML;
}

function renderSection(containerId, articles) {
    const container = document.getElementById(containerId);
    if (!container || !articles) return;

    container.innerHTML = articles.map(article => `
        <article class="news-card" onclick="openArticle('${article.id}', '${article.url || '#'}')">
            <div class="card-image">
                <img src="${article.image}" alt="${article.title}" loading="lazy">
            </div>
            <div class="card-content">
                <span class="category">${article.category}</span>
                <h3>${article.title}</h3>
                <p>${article.excerpt}</p>
                <div class="meta">
                    <span>${article.date}</span>
                    <span>${article.readTime} lectura</span>
                </div>
            </div>
        </article>
    `).join('');
}

function openArticle(id, url) {
    // Navigate to article page
    if (url && url !== '#') {
        window.location.href = url;
    } else {
        // Fallback to old article.html for articles without dedicated pages
        window.location.href = `article.html?id=${id}`;
    }
}

function setupMobileMenu() {
    const menuBtn = document.getElementById('menuBtn');
    const mobileMenu = document.getElementById('mobileMenu');
    
    if (menuBtn && mobileMenu) {
        menuBtn.addEventListener('click', function() {
            mobileMenu.classList.toggle('active');
            this.textContent = mobileMenu.classList.contains('active') ? '✕' : '☰';
        });
    }
}

function setupNewsletter() {
    const form = document.querySelector('.newsletter-form');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = this.querySelector('input[type="email"]').value;
            alert(`¡Gracias por suscribirte! ${email} recibirá nuestro newsletter diario.`);
            this.reset();
        });
    }
}

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

// Auto-refresh articles every 5 minutes
setInterval(loadArticles, 300000);
