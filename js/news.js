// News CRUD Logic with localStorage

const STORAGE_KEY = "schoolNews";
let editingId = null;

// DOM Elements
const newsForm = document.getElementById("newsForm");
const newsList = document.getElementById("newsList");
const emptyState = document.getElementById("emptyState");
const formTitle = document.getElementById("formTitle");
const cancelBtn = document.getElementById("cancelBtn");

// Initialize on page load
document.addEventListener("DOMContentLoaded", () => {
    loadNews();
    setDefaultDate();
});

// Set today's date as default
function setDefaultDate() {
    const today = new Date().toISOString().split('T')[0];
    document.getElementById("newsDate").value = today;
}

// Load news from localStorage
function loadNews() {
    const news = getNewsFromStorage();
    renderNews(news);
}

// Get news from localStorage
function getNewsFromStorage() {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
}

// Save news to localStorage
function saveNewsToStorage(news) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(news));
}

// Render news cards
function renderNews(newsArray) {
    newsList.innerHTML = "";

    if (newsArray.length === 0) {
        emptyState.style.display = "block";
        return;
    }

    emptyState.style.display = "none";

    // Sort by date (newest first)
    newsArray.sort((a, b) => new Date(b.date) - new Date(a.date));

    newsArray.forEach(item => {
        const card = createNewsCard(item);
        newsList.appendChild(card);
    });
}

// Create a news card element
function createNewsCard(news) {
    const card = document.createElement("div");
    card.className = "news-card";
    card.innerHTML = `
        <div class="news-card-header">
            <h3 class="news-card-title">${escapeHtml(news.title)}</h3>
            <div class="news-card-date">
                <i class="fas fa-calendar-alt"></i>
                ${formatDate(news.date)}
            </div>
        </div>
        <div class="news-card-content">
            ${escapeHtml(news.content)}
        </div>
        <div class="news-card-actions">
            <button class="btn-edit" onclick="editNews(${news.id})">
                <i class="fas fa-edit"></i> Edit
            </button>
            <button class="btn-delete" onclick="deleteNews(${news.id})">
                <i class="fas fa-trash"></i> Hapus
            </button>
        </div>
    `;
    return card;
}

// Handle form submission
newsForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const title = document.getElementById("newsTitle").value.trim();
    const date = document.getElementById("newsDate").value;
    const content = document.getElementById("newsContent").value.trim();

    // Validation
    if (!title || !date || !content) {
        alert("Harap isi semua field!");
        return;
    }

    const news = getNewsFromStorage();

    if (editingId !== null) {
        // Update existing news
        const index = news.findIndex(item => item.id === editingId);
        if (index !== -1) {
            news[index] = {
                id: editingId,
                title,
                date,
                content
            };
        }
        editingId = null;
        formTitle.textContent = "Tambah Berita Baru";
        cancelBtn.style.display = "none";
    } else {
        // Create new news
        const newItem = {
            id: Date.now(),
            title,
            date,
            content
        };
        news.push(newItem);
    }

    saveNewsToStorage(news);
    loadNews();
    newsForm.reset();
    setDefaultDate();

    // Scroll to news list
    newsList.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
});

// Edit news
function editNews(id) {
    const news = getNewsFromStorage();
    const item = news.find(n => n.id === id);

    if (item) {
        document.getElementById("newsTitle").value = item.title;
        document.getElementById("newsDate").value = item.date;
        document.getElementById("newsContent").value = item.content;

        editingId = id;
        formTitle.textContent = "Edit Berita";
        cancelBtn.style.display = "inline-block";

        // Scroll to form
        newsForm.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

// Delete news
function deleteNews(id) {
    if (!confirm("Apakah Anda yakin ingin menghapus berita ini?")) {
        return;
    }

    let news = getNewsFromStorage();
    news = news.filter(item => item.id !== id);
    saveNewsToStorage(news);
    loadNews();
}

// Cancel edit
cancelBtn.addEventListener("click", () => {
    newsForm.reset();
    setDefaultDate();
    editingId = null;
    formTitle.textContent = "Tambah Berita Baru";
    cancelBtn.style.display = "none";
});

// Utility: Format date
function formatDate(dateString) {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('id-ID', options);
}

// Utility: Escape HTML to prevent XSS
function escapeHtml(text) {
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    };
    return text.replace(/[&<>"']/g, m => map[m]);
}
