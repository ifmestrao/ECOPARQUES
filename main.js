// Datos de ejemplo para la plataforma
const educationData = [
    {
        id: 1,
        title: "Beneficios del Reciclaje Creativo",
        description: "Descubre cómo la reutilización creativa impacta positivamente en nuestros parques y comunidades.",
        image: "https://images.unsplash.com/photo-1571624436279-b272aff752b5?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 2,
        title: "Materiales Ideales para Reutilizar",
        description: "Aprende qué materiales son más adecuados para proyectos de reutilización en espacios públicos.",
        image: "https://images.unsplash.com/photo-1587293852726-70cdb56c2866?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 3,
        title: "Impacto en los ODS",
        description: "Cómo nuestro proyecto contribuye a los Objetivos de Desarrollo Sostenible 11, 12 y 13.",
        image: "https://images.unsplash.com/photo-1618477388957-7a7ea1ea2a5a?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    }
];

const tutorialsData = [
    {
        id: 1,
        title: "Macetas con Botellas PET",
        description: "Aprende a crear macetas decorativas usando botellas plásticas.",
        difficulty: "facil",
        image: "https://images.unsplash.com/photo-1598887147622-a6e4e6c52a1e?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        steps: 5,
        time: "30 min"
    },
    {
        id: 2,
        title: "Bancos con Neumáticos",
        description: "Transforma neumáticos usados en bancos cómodos para el parque.",
        difficulty: "medio",
        image: "https://images.unsplash.com/photo-1589923188651-268a35c0d0bf?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        steps: 8,
        time: "2 horas"
    },
    {
        id: 3,
        title: "Esculturas con Metales",
        description: "Crea esculturas artísticas usando metales reciclados.",
        difficulty: "dificil",
        image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        steps: 12,
        time: "4 horas"
    }
];

const communityData = [
    {
        id: 1,
        user: "María González",
        title: "Jardín Vertical con Palets",
        description: "Comparto mi proyecto de jardín vertical creado con palets reciclados.",
        image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        likes: 24,
        date: "2024-01-15"
    },
    {
        id: 2,
        user: "Carlos Ruiz",
        title: "Juegos Infantiles con Neumáticos",
        description: "Ideas para crear áreas de juego usando neumáticos reciclados.",
        image: "https://images.unsplash.com/photo-1596461404967-8c6af2976a81?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        likes: 31,
        date: "2024-01-12"
    }
];

const challengesData = [
    {
        id: 1,
        title: "Reto del Mes: Jardinería Creativa",
        description: "Crea elementos de jardinería usando solo materiales reciclados.",
        participants: 45,
        endDate: "2024-02-15"
    },
    {
        id: 2,
        title: "Concurso de Esculturas",
        description: "Diseña una escultura usando plásticos reciclados.",
        participants: 28,
        endDate: "2024-02-28"
    }
];

// Funciones de inicialización
document.addEventListener('DOMContentLoaded', function() {
    loadEducationContent();
    loadTutorials();
    loadCommunityContent();
    loadChallenges();
    setupEventListeners();
});

function loadEducationContent() {
    const container = document.getElementById('educationCards');
    container.innerHTML = educationData.map(item => `
        <div class="card">
            <div class="card-img" style="background-image: url('${item.image}')"></div>
            <div class="card-content">
                <h3>${item.title}</h3>
                <p>${item.description}</p>
            </div>
        </div>
    `).join('');
}

function loadTutorials() {
    const container = document.getElementById('tutorialsGrid');
    container.innerHTML = tutorialsData.map(item => `
        <div class="tutorial-card" data-difficulty="${item.difficulty}">
            <div class="tutorial-img" style="background-image: url('${item.image}')"></div>
            <div class="tutorial-info">
                <span class="difficulty ${item.difficulty}">${item.difficulty.toUpperCase()}</span>
                <h3>${item.title}</h3>
                <p>${item.description}</p>
                <div class="tutorial-meta">
                    <span><i class="fas fa-list-ol"></i> ${item.steps} pasos</span>
                    <span><i class="fas fa-clock"></i> ${item.time}</span>
                </div>
            </div>
        </div>
    `).join('');
}

function loadCommunityContent() {
    const container = document.getElementById('communityGrid');
    container.innerHTML = communityData.map(item => `
        <div class="community-card">
            <div class="community-img" style="background-image: url('${item.image}')"></div>
            <div class="community-content">
                <div class="user-info">
                    <div class="user-avatar">${item.user.split(' ').map(n => n[0]).join('')}</div>
                    <span>${item.user}</span>
                </div>
                <h4>${item.title}</h4>
                <p>${item.description}</p>
                <div class="community-meta">
                    <span><i class="fas fa-heart"></i> ${item.likes}</span>
                    <span>${formatDate(item.date)}</span>
                </div>
            </div>
        </div>
    `).join('');
}

function loadChallenges() {
    const container = document.getElementById('challengesContainer');
    container.innerHTML = challengesData.map(item => `
        <div class="challenge-card">
            <h3>${item.title}</h3>
            <p>${item.description}</p>
            <div class="participants">
                <i class="fas fa-users"></i> ${item.participants} participantes
            </div>
            <p>Finaliza: ${formatDate(item.endDate)}</p>
            <button class="btn btn-primary">Participar</button>
        </div>
    `).join('');
}

function setupEventListeners() {
    // Filtros de tutoriales
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            const filter = this.dataset.filter;
            const tutorials = document.querySelectorAll('.tutorial-card');
            
            tutorials.forEach(tutorial => {
                if (filter === 'all' || tutorial.dataset.difficulty === filter) {
                    tutorial.style.display = 'block';
                } else {
                    tutorial.style.display = 'none';
                }
            });
        });
    });
    
    // Navegación suave
    document.querySelectorAll('nav a').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            
            if (targetSection) {
                window.scrollTo({
                    top: targetSection.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
}

function formatDate(dateString) {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('es-ES', options);
}

// js/main.js - AGREGAR ESTAS FUNCIONES

// Función para el botón "Comenzar Ahora"
function setupCallToAction() {
    const ctaButton = document.querySelector('.hero .btn-primary');
    if (ctaButton) {
        ctaButton.addEventListener('click', function() {
            // Redirigir a la sección de tutoriales
            const tutorialsSection = document.getElementById('tutoriales');
            if (tutorialsSection) {
                window.scrollTo({
                    top: tutorialsSection.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    }
}

// Función mejorada para cargar tutoriales
function loadTutorials() {
    const container = document.getElementById('tutorialsGrid');
    if (!container) return;
    
    container.innerHTML = tutorialsData.map(item => `
        <div class="tutorial-card" data-difficulty="${item.difficulty}">
            <div class="tutorial-img" style="background-image: url('${item.image}')"></div>
            <div class="tutorial-info">
                <span class="difficulty ${item.difficulty}">${item.difficulty.toUpperCase()}</span>
                <h3>${item.title}</h3>
                <p>${item.description}</p>
                <div class="tutorial-meta">
                    <span><i class="fas fa-list-ol"></i> ${item.steps} pasos</span>
                    <span><i class="fas fa-clock"></i> ${item.time}</span>
                </div>
                <button class="btn btn-primary btn-tutorial" data-id="${item.id}">
                    Ver Tutorial
                </button>
            </div>
        </div>
    `).join('');
    
    // Agregar event listeners a los botones de tutorial
    document.querySelectorAll('.btn-tutorial').forEach(btn => {
        btn.addEventListener('click', function() {
            const tutorialId = this.dataset.id;
            openTutorialModal(tutorialId);
        });
    });
}

// Modal de tutorial detallado
function openTutorialModal(tutorialId) {
    const tutorial = tutorialsData.find(t => t.id == tutorialId);
    if (!tutorial) return;
    
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.id = 'tutorialModal';
    modal.innerHTML = `
        <div class="modal-content large">
            <span class="close">&times;</span>
            <h2>${tutorial.title}</h2>
            <div class="tutorial-detail">
                <div class="tutorial-header">
                    <span class="difficulty ${tutorial.difficulty}">${tutorial.difficulty.toUpperCase()}</span>
                    <div class="tutorial-stats">
                        <span><i class="fas fa-list-ol"></i> ${tutorial.steps} pasos</span>
                        <span><i class="fas fa-clock"></i> ${tutorial.time}</span>
                    </div>
                </div>
                <div class="tutorial-content">
                    <div class="tutorial-image">
                        <img src="${tutorial.image}" alt="${tutorial.title}">
                    </div>
                    <div class="tutorial-steps">
                        <h3>Pasos a seguir:</h3>
                        <ol>
                            <li>Preparar los materiales necesarios</li>
                            <li>Limpiar y preparar los materiales reciclados</li>
                            <li>Seguir las instrucciones de ensamblaje</li>
                            <li>Decorar y personalizar el proyecto</li>
                            <li>Compartir el resultado con la comunidad</li>
                        </ol>
                    </div>
                </div>
                <div class="tutorial-actions">
                    <button class="btn btn-primary">
                        <i class="fas fa-download"></i> Descargar Guía
                    </button>
                    <button class="btn btn-outline">
                        <i class="fas fa-share"></i> Compartir
                    </button>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    modal.style.display = 'block';
    
    // Cerrar modal
    modal.querySelector('.close').addEventListener('click', function() {
        modal.style.display = 'none';
        document.body.removeChild(modal);
    });
    
    // Cerrar al hacer clic fuera
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            modal.style.display = 'none';
            document.body.removeChild(modal);
        }
    });
}

// Actualizar la función de inicialización
document.addEventListener('DOMContentLoaded', function() {
    loadEducationContent();
    loadTutorials();
    loadCommunityContent();
    loadChallenges();
    setupEventListeners();
    setupCallToAction(); // Nueva función agregada
});