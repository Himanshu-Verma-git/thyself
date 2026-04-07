document.addEventListener('DOMContentLoaded', async () => {
    // --- Elements ---
    const hamburgerBtn = document.getElementById('hamburger-btn');
    const navbar = document.getElementById('navbar');
    const contentArea = document.getElementById('content-area');
    const navLinks = document.querySelectorAll('.navbar a');

    // --- State ---
    let currentRoute = 'home';

    // --- Navigation Toggle ---
    hamburgerBtn.addEventListener('click', () => {
        navbar.classList.toggle('closed');
        if (navbar.classList.contains('closed')) {
            hamburgerBtn.textContent = '≡';
        } else {
            hamburgerBtn.textContent = 'X';
        }
    });

    // Close navbar when clicking outside
    document.addEventListener('click', (e) => {
        if (!navbar.contains(e.target) && e.target !== hamburgerBtn && !navbar.classList.contains('closed')) {
            navbar.classList.add('closed');
            hamburgerBtn.textContent = '≡';
        }
    });

    // --- Routing & Rendering ---
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const route = e.target.getAttribute('data-route');
            window.location.hash = route === 'home' ? '' : route;
            navigate(route);
            // Close mobile menu
            if(window.innerWidth < 768) {
                navbar.classList.add('closed');
                hamburgerBtn.textContent = '≡';
            }
        });
    });

    async function navigate(route) {
        currentRoute = route;
        contentArea.innerHTML = `<p>Loading ${route}... <span class="blinking-cursor">_</span></p>`;
        
        try {
            if (['home', 'about'].includes(route)) {
                await renderSingleMarkdown(route);
            } else if (['blogs', 'projects', 'thoughts'].includes(route)) {
                await renderIndexPage(route);
            } else {
                await renderSingleMarkdown('home'); // default
            }
        } catch (error) {
            contentArea.innerHTML = `<p style="color: red;">Error executing operation: ${error.message}</p>`;
        }
    }

    async function renderSingleMarkdown(slug, folder = '') {
        let apiPath = `/api/content/${slug}`;
        if (folder) apiPath = `/api/content/${folder}/${slug}`;

        try {
            const res = await fetch(apiPath);
            if (!res.ok) throw new Error('File not found');
            const data = await res.json();
            
            const html = marked.parse(data.content);
            contentArea.innerHTML = `<div class="markdown-body">${html}</div>`;
        } catch (e) {
            contentArea.innerHTML = `<p>No content found for ${slug}. Please check the server or your /content directory.</p>`;
        }
    }

    async function renderIndexPage(type) {
        const filterHtml = `
            <h2>${type.toUpperCase()} INDEX</h2>
            <div class="filter-bar">
                <input type="text" id="search-input" placeholder="Search title...">
                <input type="text" id="tag-input" placeholder="Filter by tag (e.g. devops)">
                <input type="date" id="date-input">
                <button id="filter-btn">[ FILTER ]</button>
            </div>
            <ul class="item-list" id="item-list"></ul>
        `;
        contentArea.innerHTML = filterHtml;

        let items = [];
        try {
            const res = await fetch(`/api/content/${type}`);
            if(!res.ok) throw new Error();
            items = await res.json();
            
            // Map actual fetched keys to front-end keys
            items = items.map(i => ({
                id: i.id,
                title: i.title,
                date: i.date,
                tags: typeof i.tags === 'string' ? i.tags.split(',') : (i.tags || [])
            }));
            
        } catch (e) {
            // Mock empty if dir missing
            items = [];
            contentArea.innerHTML += '<p>No items found or backend not running.</p>';
        }

        const renderItems = (filtered) => {
            const listObj = document.getElementById('item-list');
            if(!listObj) return;
            listObj.innerHTML = '';
            filtered.forEach(item => {
                const li = document.createElement('li');
                li.innerHTML = `
                    <span class="date">[${item.date}]</span>
                    <a href="#${type}/${item.id}" class="item-link" data-id="${item.id}">${item.title}</a>
                    <span class="tags">${item.tags.map(t=>`#${typeof t === 'string' ? t.trim() : t}`).join(' ')}</span>
                `;
                listObj.appendChild(li);
            });

            document.querySelectorAll('.item-link').forEach(link => {
                link.addEventListener('click', (e) => {
                    e.preventDefault();
                    renderSingleMarkdown(e.target.getAttribute('data-id'), type);
                });
            });
        };

        renderItems(items);

        // Filter Logic
        document.getElementById('filter-btn').addEventListener('click', () => {
            const search = document.getElementById('search-input').value.toLowerCase();
            const tag = document.getElementById('tag-input').value.toLowerCase();
            const date = document.getElementById('date-input').value;

            const filtered = items.filter(item => {
                const matchSearch = item.title.toLowerCase().includes(search);
                const tagArr = item.tags.map(t=>typeof t === 'string'?t.toLowerCase().trim():t);
                const matchTag = !tag || tagArr.includes(tag);
                const matchDate = !date || item.date === date;
                return matchSearch && matchTag && matchDate;
            });
            renderItems(filtered);
        });
    }



    // --- Init ---
    const hash = window.location.hash.replace('#', '');
    if(hash) {
        navigate(hash);
    } else {
        navigate('home');
    }
});
