/**
 * Main Script for Task-4 Web Application
 * Portfolio, To-Do App, and Product Logic
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. NAVIGATION & GENERAL LOGIC
    initNavigation();
    
    // 2. TO-DO APP LOGIC
    initTodoApp();
    
    // 3. PRODUCT LISTING LOGIC
    initProductStore();
    
    // 4. CONTACT FORM LOGIC
    initContactForm();

    // Prevent default on placeholder links to avoid unintended jumps/refreshes
    document.querySelectorAll('a[href="#"]').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
        });
    });
});

// --- 1. NAVIGATION LOGIC ---
function initNavigation() {
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    const links = document.querySelectorAll('.nav-links a');

    if (!hamburger || !navLinks) return;

    hamburger.addEventListener('click', () => {
        const icon = hamburger.querySelector('i'); 
        if (icon) {
            icon.classList.toggle('fa-bars');
            icon.classList.toggle('fa-times');
        }
        navLinks.classList.toggle('active');
    });

    links.forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            const icon = hamburger.querySelector('i');
            if (icon) {
                icon.classList.add('fa-bars');
                icon.classList.remove('fa-times');
            }
        });
    });
}

// --- 2. TO-DO APP LOGIC ---
function initTodoApp() {
    const todoInput = document.getElementById('todo-input');
    const addTaskBtn = document.getElementById('add-task-btn');
    const todoList = document.getElementById('todo-list');
    const todoSearch = document.getElementById('todo-search');
    const filterBtns = document.querySelectorAll('.filter-btn');

    if (!todoInput || !addTaskBtn || !todoList) return;

    let tasks = [];
    try {
        const savedTasks = localStorage.getItem('tasks');
        tasks = savedTasks ? JSON.parse(savedTasks) : [];
    } catch (e) {
        console.error("Error loading tasks from localStorage:", e);
        tasks = [];
    }

    let currentFilter = 'all';

    const saveTasks = () => {
        try {
            localStorage.setItem('tasks', JSON.stringify(tasks));
        } catch (e) {
            console.error("Error saving tasks to localStorage:", e);
        }
    };

    const renderTasks = () => {
        const searchTerm = (todoSearch?.value || '').toLowerCase();
        const filteredTasks = tasks.filter(task => {
            const matchesFilter = 
                currentFilter === 'all' || 
                (currentFilter === 'completed' && task.completed) || 
                (currentFilter === 'pending' && !task.completed);
            const matchesSearch = (task.text || '').toLowerCase().includes(searchTerm);
            return matchesFilter && matchesSearch;
        });

        if (filteredTasks.length === 0) {
            todoList.innerHTML = `<div class="empty-state">No tasks found.</div>`;
            return;
        }

        todoList.innerHTML = '';
        filteredTasks.forEach(task => {
            const todoItem = document.createElement('div');
            todoItem.className = `todo-item ${task.completed ? 'completed' : ''}`;
            todoItem.innerHTML = `
                <span class="task-text">${task.text}</span>
                <div class="todo-actions">
                    <button class="action-btn complete-btn" onclick="toggleTask(${task.id})">
                        <i class="fas ${task.completed ? 'fa-undo' : 'fa-check'}"></i>
                    </button>
                    <button class="action-btn edit-btn" onclick="editTask(${task.id})">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="action-btn delete-btn" onclick="deleteTask(${task.id})">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            `;
            todoList.appendChild(todoItem);
        });
    };

    window.toggleTask = (id) => {
        tasks = tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t);
        saveTasks();
        renderTasks();
    };

    window.deleteTask = (id) => {
        tasks = tasks.filter(t => t.id !== id);
        saveTasks();
        renderTasks();
    };

    window.editTask = (id) => {
        const task = tasks.find(t => t.id === id);
        if (!task) return;
        const newText = prompt('Edit task:', task.text);
        if (newText && newText.trim() !== '') {
            tasks = tasks.map(t => t.id === id ? { ...t, text: newText.trim() } : t);
            saveTasks();
            renderTasks();
        }
    };

    addTaskBtn.addEventListener('click', () => {
        const text = todoInput.value.trim();
        if (text) {
            tasks.push({ id: Date.now(), text, completed: false });
            todoInput.value = '';
            saveTasks();
            renderTasks();
        }
    });

    todoInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') addTaskBtn.click();
    });

    if (todoSearch) {
        todoSearch.addEventListener('input', renderTasks);
    }

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentFilter = btn.dataset.filter;
            renderTasks();
        });
    });

    renderTasks();
}

// --- 3. PRODUCT LISTING LOGIC ---
function initProductStore() {
    const products = [
        { id: 1, name: "Wireless Headphones", price: 99.99, category: "electronics", rating: 4.5, image: "./assets/images/headphone.webp" },
        { id: 2, name: "Smart Watch", price: 199.99, category: "electronics", rating: 4.8, image: "./assets/images/smartwatch.webp" },
        { id: 3, name: "Denim Jacket", price: 59.99, category: "fashion", rating: 4.2, image: "./assets/images/denim.webp" },
        { id: 4, name: "Casual Sneakers", price: 79.99, category: "fashion", rating: 4.4, image: "./assets/images/sneaker.webp" },
        { id: 5, name: "Modern Lamp", price: 45.00, category: "home", rating: 4.6, image: "./assets/images/lamp.webp" },
        { id: 6, name: "Ceramic Vase", price: 30.00, category: "home", rating: 4.1, image: "./assets/images/decorate.webp" },
        { id: 7, name: "Bluetooth Speaker", price: 85.00, category: "electronics", rating: 4.3, image: "./assets/images/speaker.webp" },
        { id: 8, name: "Leather Wallet", price: 40.00, category: "fashion", rating: 4.7, image: "./assets/images/belt.webp" }
    ];

    const productGrid = document.getElementById('product-grid');
    const searchInput = document.getElementById('product-search');
    const categoryFilter = document.getElementById('category-filter');
    const priceFilter = document.getElementById('price-filter');
    const priceVal = document.getElementById('price-val');
    const sortFilter = document.getElementById('sort-filter');

    if (!productGrid) return;

    const renderProducts = (filtered) => {
        productGrid.innerHTML = '';
        if (filtered.length === 0) {
            productGrid.innerHTML = '<p class="empty-state">No products match your criteria.</p>';
            return;
        }

        filtered.forEach(product => {
            const card = document.createElement('div');
            card.className = 'product-card-store';
            card.innerHTML = `
                <img src="${product.image}" alt="${product.name}">
                <div class="product-info">
                    <span class="product-category">${product.category}</span>
                    <h3 class="product-title">${product.name}</h3>
                    <div class="product-rating">
                        ${'<i class="fas fa-star"></i>'.repeat(Math.floor(product.rating))}
                        <span>(${product.rating})</span>
                    </div>
                    <div class="product-price">$${product.price.toFixed(2)}</div>
                </div>
            `;
            productGrid.appendChild(card);
        });
    };

    const handleFilters = () => {
        const search = (searchInput?.value || '').toLowerCase();
        const category = categoryFilter?.value || 'all';
        const maxPrice = priceFilter ? parseFloat(priceFilter.value) : 1000;
        
        if (priceVal) priceVal.textContent = maxPrice;

        let filtered = products.filter(p => {
            return (category === 'all' || p.category === category) &&
                   (p.name.toLowerCase().includes(search)) &&
                   (p.price <= maxPrice);
        });

        // Sorting
        const sortBy = sortFilter?.value || 'default';
        if (sortBy === 'price-asc') filtered.sort((a, b) => a.price - b.price);
        else if (sortBy === 'price-desc') filtered.sort((a, b) => b.price - a.price);
        else if (sortBy === 'rating') filtered.sort((a, b) => b.rating - a.rating);
        else if (sortBy === 'alpha') filtered.sort((a, b) => a.name.localeCompare(b.name));

        renderProducts(filtered);
    };

    [searchInput, categoryFilter, priceFilter, sortFilter].forEach(el => {
        if (el) el.addEventListener('input', handleFilters);
    });

    renderProducts(products);
}

// --- 4. CONTACT FORM LOGIC ---
function initContactForm() {
    const form = document.getElementById('contact-form');
    if (!form) return;
    
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const nameEl = document.getElementById('name');
        const emailEl = document.getElementById('email');
        
        if (!nameEl || !emailEl) return;

        const name = nameEl.value;
        const email = emailEl.value;
        
        // Simple email regex validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            alert('Please enter a valid email address.');
            return;
        }

        // Simulate success
        alert(`Thank you, ${name}! Your message has been sent successfully.`);
        form.reset();
    });
}