// ---- SCROLL REVEAL ----
const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            obs.unobserve(entry.target);
        }
    });
}, { threshold: 0.01, rootMargin: '0px 0px 140px 0px' });

// ---- NAVBAR SCROLL STATE ----
const navbar = document.getElementById('navbar');
if (navbar) {
    window.addEventListener('scroll', () => {
        navbar.classList.toggle('scrolled', window.scrollY > 30);
    }, { passive: true });
}

// ---- MOBILE MENU ----
const menuToggle = document.getElementById('menuToggle');
const mobileMenu = document.getElementById('mobileMenu');
if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', () => {
        mobileMenu.classList.toggle('open');
    });
    document.querySelectorAll('.mobile-link').forEach(link => {
        link.addEventListener('click', () => mobileMenu.classList.remove('open'));
    });
}

// ---- CUSTOM CURSOR DOT ----
const cursorDot = document.getElementById('cursorDot');
if (cursorDot && window.matchMedia('(pointer: fine)').matches) {
    let mouseX = -100;
    let mouseY = -100;
    let dotX = -100;
    let dotY = -100;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    }, { passive: true });

    const animateDot = () => {
        dotX += (mouseX - dotX) * 0.22;
        dotY += (mouseY - dotY) * 0.22;
        cursorDot.style.transform = `translate3d(${dotX - 8}px, ${dotY - 8}px, 0)`;
        requestAnimationFrame(animateDot);
    };
    requestAnimationFrame(animateDot);

    document.addEventListener('mouseover', (e) => {
        const interactive = e.target.closest('a, button, .tilted-card, .showcase-item, .gallery-item, .contact-card');
        cursorDot.classList.toggle('is-hovering', Boolean(interactive));
    });
}

// ---- DISCORD COPY ----
const discordCard = document.getElementById('discordCard');
if (discordCard) {
    discordCard.addEventListener('click', (e) => {
        e.preventDefault();
        const username = 'artsypige';
        navigator.clipboard.writeText(username).then(() => {
            const valEl = discordCard.querySelector('.contact-val') || discordCard.querySelector('.contact-value');
            if (valEl) {
                const originalText = valEl.innerText;
                valEl.innerText = 'Copied!';
                discordCard.classList.add('copied');
                setTimeout(() => {
                    valEl.innerText = originalText;
                    discordCard.classList.remove('copied');
                }, 2000);
            }
        });
    });
}

// ---- LIGHTBOX ----
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxClose = document.getElementById('lightboxClose');
const lightboxPrev = document.getElementById('lightboxPrev');
const lightboxNext = document.getElementById('lightboxNext');
const lightboxCounter = document.getElementById('lightboxCounter');

let currentAlbum = [];
let currentIndex = 0;

const LIGHTBOX_LIGHT_PATTERNS = [
    'ethernal-logo',
    'westside-logo',
    'flores-de-less-logo',
    'my-bro-logo',
    'dinner-time-logo-typeface',
    'dinner-time-logo-rough-drafts',
    'dinner-time-concept-drawing',
    'dinner-time-draft-',
];

function syncLightboxBackdrop(src) {
    const content = lightbox?.querySelector('.lightbox-content');
    if (!content) return;
    const lower = (src || '').toLowerCase();
    const needsLight = LIGHTBOX_LIGHT_PATTERNS.some(p => lower.includes(p));
    content.classList.toggle('is-light', needsLight);
}

function openLightbox(src) {
    if (!lightbox || !lightboxImg) return;
    currentAlbum = [src];
    currentIndex = 0;
    lightboxImg.src = src;
    syncLightboxBackdrop(src);
    lightbox.classList.remove('is-album');
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
}

function openLightboxAlbum(images, index = 0) {
    if (!lightbox || !lightboxImg || !images.length) return;
    currentAlbum = images;
    currentIndex = index;
    lightboxImg.src = currentAlbum[currentIndex];
    syncLightboxBackdrop(currentAlbum[currentIndex]);
    lightbox.classList.add('is-album', 'open');
    updateLightboxCounter();
    document.body.style.overflow = 'hidden';
}

function updateLightboxCounter() {
    if (lightboxCounter) {
        lightboxCounter.textContent = `${currentIndex + 1} / ${currentAlbum.length}`;
    }
}

function nextLightboxImage() {
    if (currentAlbum.length <= 1) return;
    currentIndex = (currentIndex + 1) % currentAlbum.length;
    lightboxImg.src = currentAlbum[currentIndex];
    syncLightboxBackdrop(currentAlbum[currentIndex]);
    updateLightboxCounter();
}

function prevLightboxImage() {
    if (currentAlbum.length <= 1) return;
    currentIndex = (currentIndex - 1 + currentAlbum.length) % currentAlbum.length;
    lightboxImg.src = currentAlbum[currentIndex];
    syncLightboxBackdrop(currentAlbum[currentIndex]);
    updateLightboxCounter();
}

function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove('open', 'is-album');
    document.body.style.overflow = '';
    setTimeout(() => {
        if (lightboxImg) lightboxImg.src = '';
        currentAlbum = [];
    }, 250);
}

if (lightbox) {
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox || e.target.classList.contains('lightbox-content')) closeLightbox();
    });
}
if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
if (lightboxNext) lightboxNext.addEventListener('click', (e) => { e.stopPropagation(); nextLightboxImage(); });
if (lightboxPrev) lightboxPrev.addEventListener('click', (e) => { e.stopPropagation(); prevLightboxImage(); });

document.addEventListener('keydown', (e) => {
    if (!lightbox || !lightbox.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowRight') nextLightboxImage();
    if (e.key === 'ArrowLeft') prevLightboxImage();
});

// ---- PORTFOLIO CONFIG ----
const REPO_OWNER = 'justapidgeon';
const REPO_NAME = 'pidgeon-portfolio';
const IMAGES_PATH = 'assets/images';
const STORAGE_KEY = 'pidgeon_portfolio';

const FEATURED_PROJECTS = [
    {
        id: 'esports-posters',
        title: 'Esports Posters',
        subtitle: 'Marvel Rivals Match-Day Series',
        description: 'Match-result victory and defeat posters featuring player signatures and breakout character art for competitive Marvel Rivals matchups.',
        tags: ['Advertising', 'Poster Design', 'Esports'],
        cover: 'assets/esports-posters-panel.png',
        contain: true,
        light: true,
        imagePaths: [
            'assets/images/Advertising/esports-poster-rgv-vs-drt.jpg',
            'assets/images/Advertising/esports-poster-wtb-vs-drt.png',
            'assets/images/Advertising/esports-poster-lgx-vs-drt.png',
            'assets/images/Advertising/esports-poster-ilr-vs-drt.png',
            'assets/images/Advertising/esports-poster-ffg-vs-drt.png',
            'assets/images/Advertising/esports-poster-rit-vs-drt.png',
        ],
    },
    {
        id: 'dinner-time',
        title: 'Dinner Time',
        subtitle: 'Brand Identity System',
        description: 'A complete brand identity deep-dive — including logo rough drafts, digital vector marks, wordmark, typography, custom monogram, mascot sketches, color palette, and tournament banners.',
        tags: ['Logo Design', 'Illustration', 'Brand Identity'],
        cover: 'assets/dinner-time-panel.png',
        contain: true,
        light: true,
        imagePaths: [
            'assets/images/Brand Identity/dinner-time-closed-qualifiers-banner.png',
            'assets/images/Brand Identity/dinner-time-logo-transparent.png',
            'assets/images/Brand Identity/dinner-time-logo-white.png',
            'assets/images/Brand Identity/dinner-time-logo-typeface.png',
            'assets/images/Brand Identity/dinner-time-logo-rough-drafts.png',
            'assets/images/Brand Identity/dinner-time-concept-drawing.png',
            'assets/images/Brand Identity/dinner-time-draft-mascot.png',
            'assets/images/Brand Identity/dinner-time-draft-wordmark.png',
            'assets/images/Brand Identity/dinner-time-draft-monogram.png',
            'assets/images/Brand Identity/dinner-time-color-palette.png',
            'assets/images/Advertising/dinner-time-season-10-final-ranking.jpg',
            'assets/images/Advertising/dinner-time-closed-quals-poster.png',
            'assets/images/Advertising/dinner-time-open-quals-poster.png',
            'assets/images/Advertising/dinner-time-open-qualifiers-roster.png',
            'assets/images/Advertising/dinner-time-closed-qualifiers-roster.jpg',
            'assets/images/Advertising/dinner-time-final-score-03-01-iron-fist.jpg',
            'assets/images/Advertising/dinner-time-win-03-01-daredevil.jpg',
            'assets/images/Advertising/dinner-time-victory-1-3-wts.png',
            'assets/images/Advertising/dinner-time-scrimmage-01-03-blue.jpg',
            'assets/images/Advertising/dinner-time-scrimmage-01-03-score.png',
        ],
    },
    {
        id: 'god-men',
        title: 'God Men',
        subtitle: 'Brand Identity & Esports Campaign',
        description: 'A dark, aggressive esports identity built for a competitive roster — spanning crest iterations, custom signatures, schedule posters, championship key art, and a full VS match-day banner series.',
        tags: ['Logo Design', 'Advertising', 'Brand Identity'],
        cover: 'assets/god-men-panel.png',
        contain: true,
        light: true,
        imagePaths: [
            'assets/images/Brand Identity/god-men-closed-qualifiers-banner.png',
            'assets/images/Advertising/god-men-mrc-poster.png',
            'assets/images/Brand Identity/god-men-logo-draft-3.png',
            'assets/images/Brand Identity/god-men-logo-draft-1.png',
            'assets/images/Brand Identity/god-men-logo-draft-2.png',
            'assets/images/Brand Identity/god-men-purple-logo.png',
            'assets/images/Brand Identity/god-men-white-logo.png',
            'assets/images/Brand Identity/god-men-artistic-logo.png',
            'assets/images/Brand Identity/god-men-signature-final.png',
            'assets/images/Brand Identity/godmen-signature-logo.png',
            'assets/images/Advertising/godmen-recruitment-poster.jpg',
            'assets/images/Advertising/god-men-break-week-poster.png',
            'assets/images/Advertising/god-men-final-ranking-poster.png',
            'assets/images/Advertising/god-men-schedule-week-one-poster.png',
            'assets/images/Advertising/god-men-schedule-week-two-poster.png',
            'assets/images/Advertising/god-men-vs-dinner-time-poster.png',
            'assets/images/Advertising/god-men-vs-dinner-time-banner.png',
            'assets/images/Advertising/god-men-vs-apexs-poster.png',
            'assets/images/Advertising/god-men-vs-apexs-banner.png',
            'assets/images/Advertising/god-men-vs-cynder-love-poster.png',
            'assets/images/Advertising/god-men-vs-cynder-love-banner.png',
            'assets/images/Advertising/god-men-vs-ethernal-poster.png',
            'assets/images/Advertising/god-men-vs-ethernal-banner.png',
            'assets/images/Advertising/god-men-vs-fallen-knights-poster.png',
            'assets/images/Advertising/god-men-vs-fallen-knights-banner.png',
            'assets/images/Advertising/god-men-vs-phreaky-phridays-poster.png',
            'assets/images/Advertising/god-men-vs-phreaky-phridays-banner.png',
            'assets/images/Advertising/god-men-vs-pyrotechnics-poster.png',
            'assets/images/Advertising/god-men-vs-pyrotechnics-banner.png',
            'assets/images/Advertising/god-men-vs-westside-poster.png',
            'assets/images/Advertising/god-men-vs-westside-banner.png',
        ],
    },
    {
        id: 'cars-and-clouds',
        title: 'Cars & Clouds',
        subtitle: 'Print & Brand Identity',
        description: 'Tactile, minimalist print identity and double-sided business card layout on warm kraft stock.',
        tags: ['Brand Identity', 'Print Design'],
        cover: 'assets/cars-and-clouds-panel.png',
        contain: true,
        light: true,
        imagePaths: [
            'assets/images/Advertising/cars-and-clouds-business-card-front.png',
            'assets/images/Advertising/cars-and-clouds-business-card-back.png',
        ],
    },
    {
        id: 'pidgeon-coffee',
        title: 'pidgeon Coffee',
        subtitle: 'Cafe Brand Identity',
        description: 'A warm, cozy cafe branding project featuring custom crest stamps, wordmark lockups, and concept sketches.',
        tags: ['Logo Design', 'Branding', 'Typography'],
        cover: 'assets/pidgeon-coffee-panel.png',
        contain: true,
        bg: '#D9D9D9',
        imagePaths: [
            'assets/images/Brand Identity/pidgeon-coffee-logo.png',
            'assets/images/Brand Identity/pidgeon-coffee-type-logo.png',
            'assets/images/Brand Identity/pidgeon-coffee-alternative-logo.png',
            'assets/images/Brand Identity/pidgeon-coffee-logo-draft.png',
            'assets/images/Logo Designs/pidgeon-co-final-logo.png',
        ],
    },
    {
        id: 'justapidgeon-portfolio',
        title: 'justapidgeon Studio',
        subtitle: 'Self-Promo Poster Series',
        description: 'Self-promotional editorial poster series exploring layout grids, typography, and mascot framing.',
        tags: ['Advertising', 'Poster Design', 'Typography'],
        cover: 'assets/justapidgeon-studio-panel.png',
        contain: true,
        bg: '#141414',
        imagePaths: [
            'assets/images/Advertising/justapidgeon-portfolio-poster.png',
            'assets/images/Advertising/justapidgeon-portfolio-draft-one.png',
            'assets/images/Advertising/justapidgeon-portfolio-draft-two.png',
            'assets/images/Advertising/justapidgeon-portfolio-draft-three.png',
            'assets/images/Advertising/justapidgeon-poster-draft.png',
        ],
    },
    {
        id: 'pidgeon-brand',
        title: 'pidgeon. Mascot Designs',
        subtitle: 'Personal Character Series',
        description: 'Seventeen thematic character variations of the core pidgeon mascot — spanning seasonal editions, pop-culture homages, and studio badges.',
        tags: ['Character Design', 'Branding', 'Illustration'],
        cover: 'assets/pidgeon-mascot-panel.png',
        contain: true,
        light: true,
        imagePaths: [
            'assets/images/Graphics/pidgeons/the-original.png',
            'assets/images/Graphics/pidgeons/beanie-pidge.png',
            'assets/images/Graphics/pidgeons/beanie-pidge-white.png',
            'assets/images/Graphics/pidgeons/red-pidgeon.png',
            'assets/images/Graphics/pidgeons/snow-pidgeon.png',
            'assets/images/Graphics/pidgeons/pumpgeon.png',
            'assets/images/Graphics/pidgeons/failed-pumpgeon.png',
            'assets/images/Graphics/pidgeons/cloak-and-pidgeon.png',
            'assets/images/Graphics/pidgeons/koalageon.png',
            'assets/images/Graphics/pidgeons/pidgeky.png',
            'assets/images/Graphics/pidgeons/skullgeon.png',
            'assets/images/Graphics/pidgeons/skullgeon-with-hat.png',
            'assets/images/Graphics/pidgeons/st.-pidgeon.png',
            'assets/images/Graphics/pidgeons/reign-the-pidgeon.png',
            'assets/images/Graphics/pidgeons/admin-pidgeon.png',
            'assets/images/Graphics/pidgeons/honey-pidgeon.png',
            'assets/images/Graphics/pidgeons/joseph-joestar-pidgeon.png',
        ],
    },
];

const FEATURED_PATHS = new Set(
    FEATURED_PROJECTS.flatMap(p => p.imagePaths.map(s => s.toLowerCase()))
);

const LOCAL_ARCHIVE_ITEMS = [
    { title: 'Camping Menu', cat: 'Advertising', img: 'assets/images/Advertising/camping-menu.png' },
    { title: 'Dinner Time In-House Custom Scrim', cat: 'Advertising', img: 'assets/images/Advertising/dinner-time-in-house-custom-scrim.png' },
    { title: 'NightJXS Banner', cat: 'Advertising', img: 'assets/images/Advertising/nightjxs-banner.png' },
    { title: 'MRC Closed Qualifiers', cat: 'Advertising', img: 'assets/images/Advertising/mrc-closed-qualifiers-poster.jpg' },
    { title: 'Scrim Poster Game 1', cat: 'Advertising', img: 'assets/images/Advertising/scrim-poster-game-1.jpg' },
    { title: 'Scrim Poster Game 2', cat: 'Advertising', img: 'assets/images/Advertising/scrim-poster-game-2.jpg' },
    { title: 'Scrim Poster Game 3', cat: 'Advertising', img: 'assets/images/Advertising/scrim-poster-game-3.jpg' },
    { title: 'Scrim Poster Game 4', cat: 'Advertising', img: 'assets/images/Advertising/scrim-poster-game-4.jpg' },
    { title: 'Scrim Poster Game 5', cat: 'Advertising', img: 'assets/images/Advertising/scrim-poster-game-5.jpg' },
    { title: 'Scrim Poster Game 6', cat: 'Advertising', img: 'assets/images/Advertising/scrim-poster-game-6.jpg' },
    { title: 'Scrim Poster Game 7', cat: 'Advertising', img: 'assets/images/Advertising/scrim-poster-game-7.jpg' },
    { title: 'Scrim Poster Game 8', cat: 'Advertising', img: 'assets/images/Advertising/scrim-poster-game-8.png' },
    { title: 'Flores-De-Less Logo', cat: 'Logo Design', img: 'assets/images/Logo Designs/flores-de-less-logo.png' },
    { title: 'Heavens Fall Logo', cat: 'Logo Design', img: 'assets/images/Logo Designs/heavens-fall-logo.png' },
    { title: 'Ink Fusion Logo', cat: 'Logo Design', img: 'assets/images/Logo Designs/ink-fusion-logo.jpg' },
    { title: 'Ethernal Logo', cat: 'Logo Design', img: 'assets/images/Logo Designs/ethernal-logo.png' },
    { title: 'Fallen Knights Logo', cat: 'Logo Design', img: 'assets/images/Logo Designs/fallen-knights-logo.png' },
    { title: 'Jeff Logo', cat: 'Logo Design', img: 'assets/images/Logo Designs/jeff-logo.png' },
    { title: 'MyBro Logo', cat: 'Logo Design', img: 'assets/images/Logo Designs/my-bro-logo.png' },
    { title: 'Phreaky Phridays Logo', cat: 'Logo Design', img: 'assets/images/Logo Designs/phreaky-phridays-logo.png' },
    { title: 'Spread The Word Logo', cat: 'Logo Design', img: 'assets/images/Logo Designs/spread-the-word-logo.png' },
    { title: 'Westside Logo', cat: 'Logo Design', img: 'assets/images/Logo Designs/westside-logo.png' },
    { title: 'LanceArt Logo Dark', cat: 'Logo Design', img: 'assets/images/Logo Designs/lanceart-logo-dark.png' },
    { title: 'LanceArt Logo Light', cat: 'Logo Design', img: 'assets/images/Logo Designs/lanceart-logo-light.png' },
    { title: 'Phi Pi Logo 1', cat: 'Logo Design', img: 'assets/images/Logo Designs/phi-pi-logo-1.png' },
    { title: 'Phi Pi Logo 2', cat: 'Logo Design', img: 'assets/images/Logo Designs/phi-pi-logo-2.png' },
    { title: 'Phi Pi Logo 3', cat: 'Logo Design', img: 'assets/images/Logo Designs/phi-pi-logo-3.png' },
    { title: 'Team Talk Typography', cat: 'Graphic', img: 'assets/images/Graphics/team-talk-typography.jpg' },
    { title: 'pidgeon Typography Study 1', cat: 'Graphic', img: 'assets/images/Graphics/pidgeon-typography-1.jpg' },
    { title: 'pidgeon Typography Study 2', cat: 'Graphic', img: 'assets/images/Graphics/pidgeon-typography-2.jpg' },
    { title: 'Cutesy Coffee', cat: 'Graphic', img: 'assets/images/Graphics/cutesy-coffee.png' },
    { title: 'Twitch Friend', cat: 'Graphic', img: 'assets/images/Graphics/twitch-friend.png' },
    { title: 'Americano', cat: 'Graphic', img: 'assets/images/Graphics/americano.png' },
    { title: 'Cappuccino', cat: 'Graphic', img: 'assets/images/Graphics/cappuccino.png' },
    { title: 'Cold Brew', cat: 'Graphic', img: 'assets/images/Graphics/cold-brew.png' },
    { title: 'Espresso', cat: 'Graphic', img: 'assets/images/Graphics/espresso.png' },
    { title: 'Flat White', cat: 'Graphic', img: 'assets/images/Graphics/flat-white.png' },
    { title: 'Iced Latte', cat: 'Graphic', img: 'assets/images/Graphics/iced-latte.png' },
    { title: 'Latte', cat: 'Graphic', img: 'assets/images/Graphics/latte.png' },
    { title: 'Macchiato', cat: 'Graphic', img: 'assets/images/Graphics/macchiato.png' },
    { title: 'Matcha', cat: 'Graphic', img: 'assets/images/Graphics/matcha.png' },
    { title: 'Mocha', cat: 'Graphic', img: 'assets/images/Graphics/mocha.png' },
    { title: 'Cyclops Line Art', cat: 'Graphic', img: 'assets/images/Graphics/cyclops-line-art.png' },
    { title: 'Deadpool Banner Line Art', cat: 'Graphic', img: 'assets/images/Graphics/deadpool-banner-line-art.png' },
    { title: 'Deadpool Line Art', cat: 'Graphic', img: 'assets/images/Graphics/deadpool-line-art.png' },
    { title: 'Gambit And Rogue Line Art', cat: 'Graphic', img: 'assets/images/Graphics/gambit-and-rogue-line-art.png' },
    { title: 'Invisible Woman Line Art', cat: 'Graphic', img: 'assets/images/Graphics/invisible-woman-line-art.png' },
    { title: 'Jolyne Cujoh Square', cat: 'Graphic', img: 'assets/images/Graphics/jolyne-cujoh-square.png' },
    { title: 'Jolyne Cujoh Breakout', cat: 'Graphic', img: 'assets/images/Graphics/jolyne-cujoh-breakout.png' },
    { title: 'Jolyne Cujoh Blossom', cat: 'Graphic', img: 'assets/images/Graphics/jolyne-cujoh-blossom.png' },
];

let allPortfolioItems = [];

async function fetchGitHubImages() {
    try {
        const categories = [
            { path: 'Advertising', name: 'Advertising' },
            { path: 'Graphics', name: 'Graphic' },
            { path: 'Logo Designs', name: 'Logo Design' },
            { path: 'Brand Identity', name: 'Logo Design' }
        ];

        let results = [];
        for (const cat of categories) {
            const items = await fetchFolderRecursive(`${IMAGES_PATH}/${cat.path}`, cat.name);
            results = results.concat(items);
        }
        return results.length > 0 ? results : LOCAL_ARCHIVE_ITEMS;
    } catch (e) {
        console.warn('Auto-discovery failed. Using local manifest.', e);
        return LOCAL_ARCHIVE_ITEMS;
    }
}

async function fetchFolderRecursive(path, categoryName) {
    try {
        const response = await fetch(`https://api.github.com/repos/${REPO_OWNER}/${REPO_NAME}/contents/${path}`);
        if (!response.ok) return [];
        const files = await response.json();

        let items = [];
        for (const file of files) {
            if (file.type === 'dir') {
                const subItems = await fetchFolderRecursive(file.path, categoryName);
                items = items.concat(subItems);
            } else if (file.name.match(/\.(jpg|jpeg|png|webp|gif)$/i)) {
                if (file.name.toLowerCase() === 'pp vs god men.png') continue;
                items.push({
                    title: formatTitle(file.name),
                    cat: categoryName,
                    img: file.path
                });
            }
        }
        return items;
    } catch (e) {
        return [];
    }
}

function formatTitle(filename) {
    const title = filename.split('.')[0].replace(/[-_]/g, ' ');
    return title.replace(/\b\w/g, c => c.toUpperCase());
}

function getLocalAdminItems() {
    try {
        const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
        return Array.isArray(saved) ? saved : [];
    } catch {
        return [];
    }
}

async function loadPortfolio() {
    const gallery = document.getElementById('gallery');
    const featuredContainer = document.getElementById('featuredProjects');

    if (featuredContainer) {
        renderFeaturedProjects(featuredContainer);
    }

    if (!gallery) return;

    const rawItems = await fetchGitHubImages();
    const adminItems = getLocalAdminItems();

    const mergedMap = new Map();
    [...LOCAL_ARCHIVE_ITEMS, ...rawItems, ...adminItems].forEach(item => {
        if (!item || !item.img) return;
        const key = item.img.toLowerCase();
        if (!FEATURED_PATHS.has(key) && !mergedMap.has(key)) {
            mergedMap.set(key, item);
        }
    });

    allPortfolioItems = groupArchiveItems(Array.from(mergedMap.values()));

    setupFilters();
    renderGallery('all');
}

function renderFeaturedProjects(container) {
    container.innerHTML = '';
    FEATURED_PROJECTS.forEach((project, i) => {
        const el = document.createElement('article');
        el.className = i === 0 ? 'showcase-item fade-in visible' : 'showcase-item fade-in';
        el.style.setProperty('--d', Math.min(i * 0.06, 0.24) + 's');

        const tagsHTML = project.tags.map(t => `<span class="showcase-tag">${t}</span>`).join('');
        const countLabel = project.imagePaths.length > 1
            ? `${project.imagePaths.length} Assets`
            : '1 Asset';

        const bgStyle = project.bg ? ` style="background: ${project.bg};"` : '';
        el.innerHTML = `
            <div class="showcase-frame${project.contain ? ' showcase-frame--contain' : ''}${project.light ? ' showcase-frame--light' : ''}"${bgStyle}>
                <img src="${project.cover}" alt="${project.title}" loading="lazy"${bgStyle}>
                <span class="showcase-count">${countLabel}</span>
            </div>
            <div class="showcase-meta">
                <h2 class="showcase-title">${project.title}</h2>
                <p class="showcase-sub">${project.description}</p>
                <div class="showcase-tags">${tagsHTML}</div>
            </div>
        `;

        el.addEventListener('click', () => {
            openLightboxAlbum(project.imagePaths, 0);
        });

        container.appendChild(el);
        observer.observe(el);
    });
}

function groupArchiveItems(items) {
    const grouped = [];
    const albums = {
        'Scrim Posters': { cat: 'Advertising', items: [] },
        'Coffee Illustrations': { cat: 'Graphic', items: [] },
        'Marvel Line Art': { cat: 'Graphic', items: [] },
        'Phi Pi Logos': { cat: 'Logo Design', items: [] },
        'LanceArt Logos': { cat: 'Logo Design', items: [] },
    };

    const coffeeNames = ['americano', 'cappuccino', 'cold-brew', 'espresso', 'flat-white', 'iced-latte', 'latte', 'macchiato', 'matcha', 'mocha'];
    const marvelNames = ['deadpool', 'cyclops', 'gambit', 'invisible-woman'];

    for (const item of items) {
        let added = false;
        const lowerImg = item.img.toLowerCase();

        if (lowerImg.includes('scrim-poster-')) {
            albums['Scrim Posters'].items.push(item);
            added = true;
        } else if (coffeeNames.some(name => lowerImg.includes(name))) {
            albums['Coffee Illustrations'].items.push(item);
            added = true;
        } else if (marvelNames.some(name => lowerImg.includes(name))) {
            albums['Marvel Line Art'].items.push(item);
            added = true;
        } else if (lowerImg.includes('phi-pi-logo')) {
            albums['Phi Pi Logos'].items.push(item);
            added = true;
        } else if (lowerImg.includes('lanceart-logo')) {
            albums['LanceArt Logos'].items.push(item);
            added = true;
        }

        if (!added) grouped.push(item);
    }

    for (const [albumTitle, albumData] of Object.entries(albums)) {
        if (albumData.items.length > 0) {
            grouped.push({
                isAlbum: true,
                title: albumTitle,
                cat: albumData.cat,
                img: albumData.items[0].img,
                images: albumData.items.map(i => i.img)
            });
        }
    }

    return grouped;
}

function setupFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderGallery(btn.dataset.filter, true);
        });
    });
}

function getGalleryWrapClass(imgPath) {
    const lower = (imgPath || '').toLowerCase();
    if (lower.includes('ethernal-logo')) {
        return 'gallery-img-wrap gallery-img-wrap--contain gallery-img-wrap--light';
    }
    if (
        lower.includes('westside-logo') ||
        lower.includes('flores-de-less-logo') ||
        lower.includes('my-bro-logo')
    ) {
        return 'gallery-img-wrap gallery-img-wrap--contain gallery-img-wrap--light';
    }
    if (
        lower.includes('heavens-fall-logo') ||
        lower.includes('spread-the-word-logo') ||
        lower.includes('lanceart-logo') ||
        lower.includes('phi-pi-logo') ||
        lower.includes('fallen-knights-logo')
    ) {
        return 'gallery-img-wrap gallery-img-wrap--contain gallery-img-wrap--dark';
    }
    return 'gallery-img-wrap';
}

function renderGallery(filter, immediate = false) {
    const gallery = document.getElementById('gallery');
    if (!gallery) return;

    gallery.innerHTML = '';

    const filteredItems = filter === 'all'
        ? allPortfolioItems
        : allPortfolioItems.filter(item => item.cat === filter);

    if (filteredItems.length === 0) {
        gallery.innerHTML = `<p class="work-hero-sub" style="padding: 3rem 0;">No items found in this category.</p>`;
        return;
    }

    filteredItems.forEach((item, i) => {
        const el = document.createElement('div');
        el.className = immediate ? 'gallery-item fade-in visible' : 'gallery-item fade-in';
        if (item.isAlbum) el.classList.add('is-album');
        el.style.setProperty('--d', Math.min(i * 0.03, 0.25) + 's');
        const wrapClass = getGalleryWrapClass(item.img);
        el.innerHTML = `
            <div class="${wrapClass}">
                <img src="${item.img}" alt="${item.title}" loading="lazy">
                ${item.isAlbum ? `<div class="album-badge">${item.images.length} Items</div>` : ''}
            </div>
            <div class="gallery-info">
                <span class="gallery-cat">${item.cat}</span>
                <h3 class="gallery-title">${item.title}</h3>
            </div>
        `;
        el.addEventListener('click', () => {
            if (item.isAlbum) {
                openLightboxAlbum(item.images, 0);
            } else {
                openLightbox(item.img);
            }
        });
        gallery.appendChild(el);
        if (!immediate) {
            observer.observe(el);
        }
    });
}

// ---- TILTED STRIP LIGHTBOX ----
function setupTiltedShowcase() {
    const cards = document.querySelectorAll('.tilted-card[data-lightbox-src]');
    cards.forEach(card => {
        card.addEventListener('click', () => {
            const src = card.getAttribute('data-lightbox-src');
            if (!src) return;
            const matchedProject = FEATURED_PROJECTS.find(p =>
                p.imagePaths.some(path => path.toLowerCase() === src.toLowerCase())
            );
            if (matchedProject) {
                const startIndex = matchedProject.imagePaths.findIndex(
                    path => path.toLowerCase() === src.toLowerCase()
                );
                openLightboxAlbum(matchedProject.imagePaths, Math.max(0, startIndex));
            } else {
                openLightbox(src);
            }
        });
    });
}

// ---- INIT ----
document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
    setupTiltedShowcase();
    loadPortfolio();
});
