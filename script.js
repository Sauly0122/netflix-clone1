// --- "Base de datos" de todo el contenido del sitio ---
const masterContentList = [
    { title: 'Stranger Things', img: 'https://www.themoviedb.org/t/p/w533_and_h300_bestv2/56v2KjBlU4XaP4aosAD1grmQ5bE.jpg' },
    { title: 'Extraction', img: 'https://www.themoviedb.org/t/p/w533_and_h300_bestv2/gGzP2iG8y1y1e1p22mCdaJGw22B.jpg' },
    { title: 'John Wick', img: 'https://www.themoviedb.org/t/p/w533_and_h300_bestv2/vVpEOvdxVBP2aV166j5Xlvb5Cdc.jpg' },
    { title: 'Viaje 2: La Isla Misteriosa', img: 'https://www.themoviedb.org/t/p/w533_and_h300_bestv2/n5AS2L2CHaTf2yI6I0i9dZ3tJ2i.jpg' },
    { title: 'Fast & Furious X', img: 'https://www.themoviedb.org/t/p/w533_and_h300_bestv2/l1f4LXnWB3Sg4hQRtsj21I4p31n.jpg' },
    { title: 'Mission Impossible 3', img: 'https://www.themoviedb.org/t/p/w533_and_h300_bestv2/pNB0gq13s5swA8Nmnv4HwDAbc3O.jpg' },
    { title: 'Narcos', img: 'https://www.themoviedb.org/t/p/w533_and_h300_bestv2/s9Y9hIk2n8Ag2gaM2kltJ6e5T8G.jpg' },
    { title: 'Furiosa', img: 'https://www.themoviedb.org/t/p/w533_and_h300_bestv2/a3363dl21mIeA2E1n0fS3zNqLwA.jpg' },
    { title: 'The Witcher', img: 'https://www.themoviedb.org/t/p/w533_and_h300_bestv2/foGkMAian172g1wF1E7tA92nS2c.jpg' },
    { title: 'La Casa de Papel', img: 'https://www.themoviedb.org/t/p/w533_and_h300_bestv2/gFZriCkpJYsApPZEF3jhxL4yLzG.jpg' },
    { title: 'Grey\'s Anatomy', img: 'https://www.themoviedb.org/t/p/w533_and_h300_bestv2/mphY13I4p2G204g2nuhLde2s02x.jpg' },
    { title: 'Breaking Bad', img: 'https://www.themoviedb.org/t/p/w533_and_h300_bestv2/tsRy63Mu5cu8etL1X7ZLyf7UP1M.jpg' }
];

// --- LÓGICA PRINCIPAL AL CARGAR CADA PÁGINA ---
document.addEventListener('DOMContentLoaded', function() {
    const pageUrl = window.location.pathname.split('/').pop();

    // Lógica específica para cada página
    if (pageUrl === 'login.html') {
        const loginForm = document.getElementById('login-form');
        if (loginForm) loginForm.addEventListener('submit', login);
    } else if (pageUrl === 'signup.html') {
        // La lógica de esta página se maneja con funciones onclick en el HTML (selectPlan, goToStep2, etc.)
    } else if (pageUrl === 'profiles.html') {
        loadProfiles();
    } else if (pageUrl === 'edit-profile.html') {
        loadProfileForEditing();
    } else if (pageUrl === 'milista.html') {
        loadMyList();
    } else if (pageUrl === 'search.html') {
        loadSearchResults();
    } else if (pageUrl === 'cuenta.html') {
        loadAccountPage();
    }
    
    // Lógica común para páginas internas (después del login)
    const internalPages = ['home.html', 'series.html', 'peliculas.html', 'milista.html', 'cuenta.html', 'profiles.html', 'edit-profile.html'];
    if (internalPages.includes(pageUrl)) {
        configureNavLinks();
        displayActiveProfileInNav();
    }
});

// --- FUNCIONES DE AUTENTICACIÓN Y FLUJO DE REGISTRO ---
function login(event) {
    event.preventDefault();
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;
    const users = JSON.parse(localStorage.getItem('netflixUsers')) || [];
    
    const foundUser = users.find(user => user.email === email && user.password === password);

    if (foundUser) {
        sessionStorage.setItem('activeUser', JSON.stringify(foundUser));
        window.location.href = 'profiles.html';
    } else {
        alert("Correo o contraseña incorrectos.");
    }
}

// Lógica para el flujo de inscripción en signup.html
function selectPlan(planName, element) {
    sessionStorage.setItem('selectedPlan', planName);
    const allPlans = document.querySelectorAll('.plan-box');
    allPlans.forEach(p => p.classList.remove('selected'));
    element.classList.add('selected');
}

function goToStep2() {
    if (!sessionStorage.getItem('selectedPlan')) {
        alert("Por favor, selecciona un plan.");
        return;
    }
    document.getElementById('step-1-plan').style.display = 'none';
    document.getElementById('step-2-account').style.display = 'block';
}

function goToStep3(event) {
    event.preventDefault();
    const email = document.getElementById('signup-email').value;
    const password = document.getElementById('signup-password').value;

    if (!email || !password) {
        alert("Por favor, completa todos los campos.");
        return;
    }

    let users = JSON.parse(localStorage.getItem('netflixUsers')) || [];
    if (users.some(user => user.email === email)) {
        alert("Este correo electrónico ya está registrado. Por favor, inicia sesión.");
        return;
    }
    
    sessionStorage.setItem('newUserEmail', email);
    sessionStorage.setItem('newUserPassword', password);

    document.getElementById('step-2-account').style.display = 'none';
    document.getElementById('step-3-payment').style.display = 'block';
}

function finishSignup(event) {
    event.preventDefault();
    const email = sessionStorage.getItem('newUserEmail');
    const password = sessionStorage.getItem('newUserPassword');
    const plan = sessionStorage.getItem('selectedPlan');

    let users = JSON.parse(localStorage.getItem('netflixUsers')) || [];
    users.push({ email, password, plan });
    localStorage.setItem('netflixUsers', JSON.stringify(users));

    sessionStorage.removeItem('selectedPlan');
    sessionStorage.removeItem('newUserEmail');
    sessionStorage.removeItem('newUserPassword');

    alert("¡Membresía iniciada! Tu cuenta ha sido creada. Ahora puedes iniciar sesión.");
    window.location.href = 'login.html';
}

// --- FUNCIONES PARA LA PÁGINA DE CUENTA ---
function loadAccountPage() {
    const urlParams = new URLSearchParams(window.location.search);
    const profileName = urlParams.get('profileName') || "usuario@ejemplo.com";
    
    const profileNameElement = document.getElementById('profile-name-display');
    if (profileNameElement) {
        profileNameElement.textContent = profileName;
    }
    
    const backLink = document.getElementById('back-link');
    if (backLink) {
        backLink.href = `home.html${window.location.search}`;
    }
}

function cancelMembership() {
    if (confirm('¿Estás seguro de que quieres cancelar tu membresía? Esta acción eliminará todos los perfiles y no se puede deshacer.')) {
        localStorage.removeItem('netflixProfiles');
        localStorage.removeItem('myList');
        alert('Tu membresía ha sido cancelada.');
        window.location.href = 'login.html';
    }
}

// --- FUNCIONES DE BÚSQUEDA ---
function handleSearch(event) {
    event.preventDefault();
    const searchInput = document.getElementById('search-input');
    const query = searchInput.value.trim();
    if (query) {
        window.location.href = `search.html?query=${encodeURIComponent(query)}`;
    }
}

function loadSearchResults() {
    const urlParams = new URLSearchParams(window.location.search);
    const query = urlParams.get('query');
    const titleElement = document.getElementById('search-title');
    const gridElement = document.getElementById('search-results-grid');
    if (!query) {
        titleElement.textContent = "Introduce un término de búsqueda.";
        return;
    }
    titleElement.textContent = `Resultados para "${query}"`;
    const lowerCaseQuery = query.toLowerCase();
    const results = masterContentList.filter(item => item.title.toLowerCase().includes(lowerCaseQuery));
    gridElement.innerHTML = '';
    if (results.length > 0) {
        results.forEach(item => {
            gridElement.innerHTML += `<div class="movie-item"><img src="${item.img}" alt="${item.title}"></div>`;
        });
    } else {
        gridElement.innerHTML = `<p class="no-results">No se encontraron resultados para tu búsqueda.</p>`;
    }
}

// --- FUNCIONES PARA GESTIONAR PERFILES ---
function toggleManageMode() {
    const urlParams = new URLSearchParams(window.location.search);
    window.location.href = urlParams.get('manage') ? 'profiles.html' : 'profiles.html?manage=true';
}

function loadProfiles() {
    if (!localStorage.getItem('netflixProfiles')) {
        const defaultProfiles = [
            { name: 'Sauly', img: 'https://i.ibb.co/6YZn92S/profile-pic.png' },
            { name: 'Pepe', img: 'https://i.ibb.co/L8p5BKc/profile-pic-2.png' },
            { name: 'Pedro', img: 'https://i.ibb.co/JqgNf2k/profile-pic-3.png' }
        ];
        localStorage.setItem('netflixProfiles', JSON.stringify(defaultProfiles));
    }
    const profiles = JSON.parse(localStorage.getItem('netflixProfiles'));
    
    const profilesList = document.getElementById('profiles-list');
    const mainTitle = document.getElementById('main-title');
    const manageButton = document.getElementById('manage-button');
    if (!profilesList) return;
    
    const urlParams = new URLSearchParams(window.location.search);
    const isManageMode = urlParams.get('manage') === 'true';

    profilesList.innerHTML = '';
    mainTitle.textContent = isManageMode ? 'Administrar perfiles' : '¿Quién está viendo ahora?';
    manageButton.textContent = isManageMode ? 'Listo' : 'Administrar perfiles';

    profiles.forEach((profile, index) => {
        const action = isManageMode ? `goToEditProfile(${index})` : `selectProfile('${profile.name}', '${profile.img}')`;
        const overlay = isManageMode ? `<div class="edit-overlay"><img src="https://i.ibb.co/b3bSKvh/pencil-edit-icon.png" alt="editar"></div>` : '';
        profilesList.innerHTML += `<div class="profile" onclick="${action}"><img src="${profile.img}" alt="${profile.name}">${overlay}<span>${profile.name}</span></div>`;
    });

    if (!isManageMode) {
        profilesList.innerHTML += `<div class="profile add-profile" onclick="window.location.href='add-profile.html'"><div class="add-icon">+</div><span>Agregar Perfil</span></div>`;
    }
}

function saveProfile() {
    const nameInput = document.getElementById('profile-name-input');
    const newName = nameInput.value.trim();
    if (!newName) { alert('Por favor, introduce un nombre.'); return; }
    
    const newImage = 'https://i.ibb.co/3MzqG4X/profile-emoji.png';
    let profiles = JSON.parse(localStorage.getItem('netflixProfiles')) || [];
    profiles.push({ name: newName, img: newImage });
    localStorage.setItem('netflixProfiles', JSON.stringify(profiles));
    window.location.href = 'profiles.html';
}

function goToEditProfile(index) {
    window.location.href = `edit-profile.html?index=${index}`;
}

function loadProfileForEditing() {
    const urlParams = new URLSearchParams(window.location.search);
    const profileIndex = urlParams.get('index');
    if (profileIndex === null) { window.location.href = 'profiles.html'; return; }
    
    const profiles = JSON.parse(localStorage.getItem('netflixProfiles'));
    const profile = profiles[profileIndex];
    
    document.getElementById('profile-img').src = profile.img;
    document.getElementById('profile-name-input').value = profile.name;
}

function saveEditedProfile() {
    const urlParams = new URLSearchParams(window.location.search);
    const profileIndex = urlParams.get('index');
    const newName = document.getElementById('profile-name-input').value.trim();
    if (!newName) { alert('El nombre no puede estar vacío.'); return; }

    let profiles = JSON.parse(localStorage.getItem('netflixProfiles'));
    profiles[profileIndex].name = newName;
    localStorage.setItem('netflixProfiles', JSON.stringify(profiles));
    window.location.href = 'profiles.html?manage=true';
}

function deleteProfile() {
    if (!confirm('¿Estás seguro de que quieres eliminar este perfil?')) return;
    const urlParams = new URLSearchParams(window.location.search);
    const profileIndex = urlParams.get('index');
    
    let profiles = JSON.parse(localStorage.getItem('netflixProfiles'));
    profiles.splice(profileIndex, 1);
    localStorage.setItem('netflixProfiles', JSON.stringify(profiles));
    window.location.href = 'profiles.html';
}

// --- FUNCIONES DE "MI LISTA" ---
function addToMyList(title, imageUrl) {
    let myList = JSON.parse(localStorage.getItem('myList')) || [];
    if (!myList.some(movie => movie.title === title)) {
        myList.push({ title: title, img: imageUrl });
        localStorage.setItem('myList', JSON.stringify(myList));
        alert(`'${title}' ha sido añadido a tu lista.`);
    } else {
        alert(`'${title}' ya está en tu lista.`);
    }
}

function loadMyList() {
    const myList = JSON.parse(localStorage.getItem('myList')) || [];
    const gridContainer = document.getElementById('my-list-grid');
    if (!gridContainer) return;
    gridContainer.innerHTML = '';
    if (myList.length === 0) {
        gridContainer.innerHTML = '<p class="empty-list-message">Aún no has añadido nada a tu lista.</p>';
    } else {
        myList.forEach(movie => {
            gridContainer.innerHTML += `<div class="movie-item"><img src="${movie.img}" alt="${movie.title}"></div>`;
        });
    }
}

// --- FUNCIONES DE NAVEGACIÓN Y UTILIDAD ---
function selectProfile(name, imageUrl) {
    const encodedName = encodeURIComponent(name);
    const encodedImg = encodeURIComponent(imageUrl);
    window.location.href = `home.html?profileName=${encodedName}&profileImg=${encodedImg}`;
}

function configureNavLinks() {
    const urlParams = new URLSearchParams(window.location.search);
    const profileName = urlParams.get('profileName');
    const profileImg = urlParams.get('profileImg');
    if (!profileName) return;

    const encodedName = encodeURIComponent(profileName);
    const encodedImg = encodeURIComponent(profileImg);
    
    const setLink = (id, page) => {
        const link = document.getElementById(id);
        if (link) link.href = `${page}?profileName=${encodedName}&profileImg=${encodedImg}`;
    };

    setLink('home-link', 'home.html');
    setLink('series-link', 'series.html');
    setLink('peliculas-link', 'peliculas.html');
    setLink('milista-link', 'milista.html');
    setLink('cuenta-link', 'cuenta.html');
}

function displayActiveProfileInNav() {
    const urlParams = new URLSearchParams(window.location.search);
    const profileImg = urlParams.get('profileImg');
    const profileName = urlParams.get('profileName');
    const profileImageElement = document.getElementById('profile-img');
    const profileNameElement = document.getElementById('profile-name');

    if (profileImageElement) profileImageElement.src = profileImg || 'https://i.ibb.co/6nL1MWf/minion-profile.jpg';
    if (profileNameElement) profileNameElement.textContent = profileName || "Perfil";
}

function scrollRow(rowId, direction) {
    const container = document.getElementById(rowId);
    if(container) {
        const scrollAmount = container.clientWidth * 0.8;
        container.scrollBy({ left: scrollAmount * direction, behavior: 'smooth' });
    }
}

function logout() {
    if (confirm('¿Estás seguro de que quieres cerrar sesión?')) {
        sessionStorage.removeItem('activeUser');
        window.location.href = 'login.html';
    }
}

function playVideo() {
    alert('Reproduciendo... (simulación)');
}