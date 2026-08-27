/**
 * PORTFOLIO 2026 - SERIGNE MODOU ABLAYE SARR (MASS)
 * Script d'interactivité : Navigation, Galerie Dynamique, Filtres & Visionneuse HD
 */

// Données complètes des 37 réalisations du portfolio
const portfolioProjects = [
  // 1. PROJET RÉCENT (3)
  {
    id: 1,
    title: "Toge de Cérémonie Brodée Traditionnelle",
    category: "projet recent",
    categoryLabel: "Projet récent",
    image: "assets/projet recent/potfolio version ful HD4.png"
  },
  {
    id: 2,
    title: "Affiche & Conception Graphique - Projet Récent",
    category: "projet recent",
    categoryLabel: "Projet récent",
    image: "assets/projet recent/potfolio version ful HD5.png"
  },
  {
    id: 3,
    title: "Identité Visuelle & Direction Artistique",
    category: "projet recent",
    categoryLabel: "Projet récent",
    image: "assets/projet recent/potfolio version ful HD6.png"
  },

  // 2. LOGOS (4)
  {
    id: 4,
    title: "Identité de Marque - Logo Japandil",
    category: "logo",
    categoryLabel: "Logos",
    image: "assets/logo/potfolio version ful HD8.png"
  },
  {
    id: 5,
    title: "Recherche Typographique & Emblème - Étude 1",
    category: "logo",
    categoryLabel: "Logos",
    image: "assets/logo/potfolio version ful HD9.png"
  },
  {
    id: 6,
    title: "Design de Logo & Symbole - Étude 2",
    category: "logo",
    categoryLabel: "Logos",
    image: "assets/logo/potfolio version ful HD10.png"
  },
  {
    id: 7,
    title: "Logotype Moderne & Minimaliste - Étude 3",
    category: "logo",
    categoryLabel: "Logos",
    image: "assets/logo/potfolio version ful HD11.png"
  },

  // 3. BRANDING (6)
  {
    id: 8,
    title: "Branding UFR CRAC - Polo & Identité Institutionnelle",
    category: "branding",
    categoryLabel: "Branding",
    image: "assets/branding/potfolio version ful HD13.png"
  },
  {
    id: 9,
    title: "Déclinaisons & Supports de Marque - Série 1",
    category: "branding",
    categoryLabel: "Branding",
    image: "assets/branding/potfolio version ful HD14.png"
  },
  {
    id: 10,
    title: "Papeterie & Goodies Corporate - Série 2",
    category: "branding",
    categoryLabel: "Branding",
    image: "assets/branding/potfolio version ful HD15.png"
  },
  {
    id: 11,
    title: "Guide de Style & Charte Graphique - Série 3",
    category: "branding",
    categoryLabel: "Branding",
    image: "assets/branding/potfolio version ful HD16.png"
  },
  {
    id: 12,
    title: "Branding LUZ — Container & Tote Bag",
    category: "branding",
    categoryLabel: "Branding",
    image: "assets/branding/potfolio version ful HD17.png"
  },
  {
    id: 13,
    title: "Branding LUZ — Hoodie, Packaging & Mugs",
    category: "branding",
    categoryLabel: "Branding",
    image: "assets/branding/potfolio version ful HD18.png"
  },

  // 4. PRINT MEDIA (4) - Remplace "Autres"
  {
    id: 14,
    title: "Support Imprimé & Affiche Culturelle 1",
    category: "print media",
    categoryLabel: "Print media",
    image: "assets/print media/potfolio version ful HD18.png"
  },
  {
    id: 15,
    title: "Brochure & Édition Graphique 2",
    category: "print media",
    categoryLabel: "Print media",
    image: "assets/print media/potfolio version ful HD19.png"
  },
  {
    id: 16,
    title: "Composition Éditoriale & Mise en Page 3",
    category: "print media",
    categoryLabel: "Print media",
    image: "assets/print media/potfolio version ful HD20.png"
  },
  {
    id: 17,
    title: "Création Print & Signalétique 4",
    category: "print media",
    categoryLabel: "Print media",
    image: "assets/print media/potfolio version ful HD21.png"
  },

  // 5. PACKAGING (6)
  {
    id: 18,
    title: "Packaging SAF SAPARAL — Salade Fraîcheur & Étiquette Bol",
    category: "packaiging",
    categoryLabel: "Packaging",
    image: "assets/packaiging/potfolio version ful HD.png"
  },
  {
    id: 19,
    title: "Packaging Design & Mockup Produit 1",
    category: "packaiging",
    categoryLabel: "Packaging",
    image: "assets/packaiging/potfolio version ful HD23.png"
  },
  {
    id: 20,
    title: "Étiquette & Conditionnement 2",
    category: "packaiging",
    categoryLabel: "Packaging",
    image: "assets/packaiging/potfolio version ful HD24.png"
  },
  {
    id: 21,
    title: "Emballage Commercial & Habillage 3",
    category: "packaiging",
    categoryLabel: "Packaging",
    image: "assets/packaiging/potfolio version ful HD25.png"
  },
  {
    id: 22,
    title: "Gamme de Produits & Packaging 4",
    category: "packaiging",
    categoryLabel: "Packaging",
    image: "assets/packaiging/potfolio version ful HD26.png"
  },
  {
    id: 23,
    title: "Conception de Boîtage & Finition 5",
    category: "packaiging",
    categoryLabel: "Packaging",
    image: "assets/packaiging/potfolio version ful HD27.png"
  },

  // 6. CAMPAGNE (14)
  {
    id: 24,
    title: "Visuel de Campagne Promotionnelle 1",
    category: "capagne",
    categoryLabel: "Campagne",
    image: "assets/capagne/potfolio version ful HD29.png"
  },
  {
    id: 25,
    title: "Campagne Digitale & Réseaux Sociaux 2",
    category: "capagne",
    categoryLabel: "Campagne",
    image: "assets/capagne/potfolio version ful HD30.png"
  },
  {
    id: 26,
    title: "Campagne Événementielle & Bannière 5",
    category: "capagne",
    categoryLabel: "Campagne",
    image: "assets/capagne/potfolio version ful HD33.png"
  },
  {
    id: 27,
    title: "Bannières & Déclinaisons Multi-supports 6",
    category: "capagne",
    categoryLabel: "Campagne",
    image: "assets/capagne/potfolio version ful HD34.png"
  },
  {
    id: 28,
    title: "Direction Artistique Globale Campagne 7",
    category: "capagne",
    categoryLabel: "Campagne",
    image: "assets/capagne/potfolio version ful HD35.png"
  },
  {
    id: 29,
    title: "Campagne Soxna Jarra Résidence — Bâti avec exigence",
    category: "capagne",
    categoryLabel: "Campagne",
    image: "assets/capagne/bati avec exigece.png"
  },
  {
    id: 30,
    title: "Campagne Soxna Jarra Résidence — Imaginez vos soirées ici",
    category: "capagne",
    categoryLabel: "Campagne",
    image: "assets/capagne/imaginez.png"
  },
  {
    id: 31,
    title: "Campagne Soxna Jarra Résidence — Votre chez-vous vous attend",
    category: "capagne",
    categoryLabel: "Campagne",
    image: "assets/capagne/livrer.png"
  },
  {
    id: 32,
    title: "Campagne Soxna Jarra Résidence — Un nouveau chapitre s'écrit au Sénégal",
    category: "capagne",
    categoryLabel: "Campagne",
    image: "assets/capagne/new chapitre.png"
  },
  {
    id: 33,
    title: "Campagne Le Grenier du Walo — Elles cultivent bien plus que la terre",
    category: "capagne",
    categoryLabel: "Campagne",
    image: "assets/capagne/elle cultive.png"
  },
  {
    id: 34,
    title: "Campagne Le Grenier du Walo — Chaque récolte, une victoire",
    category: "capagne",
    categoryLabel: "Campagne",
    image: "assets/capagne/femme souriante.png"
  },
  {
    id: 35,
    title: "Campagne Le Grenier du Walo — Le fruit d'un travail acharné",
    category: "capagne",
    categoryLabel: "Campagne",
    image: "assets/capagne/recolte.png"
  },
  {
    id: 36,
    title: "Campagne Le Grenier du Walo — L'agriculture change de visage",
    category: "capagne",
    categoryLabel: "Campagne",
    image: "assets/capagne/uen fem au tracteur.png"
  },
  {
    id: 37,
    title: "Campagne Le Grenier du Walo — Ensemble, on fait pousser l'avenir",
    category: "capagne",
    categoryLabel: "Campagne",
    image: "assets/capagne/une fem qui recote.png"
  }
];

// État courant de la galerie et de la modale
let currentFilteredProjects = [];
let currentModalIndex = 0;

// Éléments du DOM
const galleryGrid = document.getElementById("gallery-grid");
const galleryCategoryName = document.getElementById("gallery-category-name");
const galleryItemsCount = document.getElementById("gallery-items-count");
const categoryButtons = document.querySelectorAll(".category-pill-btn");
const navLinks = document.querySelectorAll(".nav-link");
const sections = document.querySelectorAll(".page-section");

// Éléments de la Modale
const modal = document.getElementById("modal-lightbox");
const modalBackdrop = document.getElementById("modal-backdrop");
const modalClose = document.getElementById("modal-close");
const modalPrev = document.getElementById("modal-prev");
const modalNext = document.getElementById("modal-next");
const modalImage = document.getElementById("modal-image");
const modalCategoryBadge = document.getElementById("modal-category-badge");
const modalTitle = document.getElementById("modal-title");
const modalPagination = document.getElementById("modal-pagination");

/* ==========================================================================
   1. GESTION DU SCROLL SPY & NAVIGATION ACTIVE
   ========================================================================== */
function initNavigation() {
  window.addEventListener("scroll", () => {
    let currentSection = "";
    const scrollPosition = window.pageYOffset + 200;

    sections.forEach((section) => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        currentSection = section.getAttribute("id");
      }
    });

    navLinks.forEach((link) => {
      link.classList.remove("active");
      if (link.getAttribute("data-section") === currentSection) {
        link.classList.add("active");
      }
    });
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const targetId = link.getAttribute("href").substring(1);
      const targetSection = document.getElementById(targetId);
      if (targetSection) {
        window.scrollTo({
          top: targetSection.offsetTop,
          behavior: "smooth"
        });
      }
    });
  });
}

/* ==========================================================================
   2. AFFICHAGE & FILTRAGE DE LA GALERIE
   ========================================================================== */
function renderGallery(filterCategory = "packaiging") {
  if (filterCategory === "all") {
    currentFilteredProjects = [...portfolioProjects];
    galleryCategoryName.textContent = "Tous les projets";
  } else {
    currentFilteredProjects = portfolioProjects.filter(p => p.category === filterCategory);
    const button = Array.from(categoryButtons).find(btn => btn.dataset.filter === filterCategory);
    galleryCategoryName.textContent = button ? button.textContent : filterCategory;
  }

  galleryItemsCount.textContent = `${currentFilteredProjects.length} ${currentFilteredProjects.length > 1 ? 'créations' : 'création'}`;

  // Génération du HTML des cartes
  galleryGrid.innerHTML = "";
  currentFilteredProjects.forEach((project, index) => {
    const card = document.createElement("div");
    card.className = "gallery-item-card";
    card.setAttribute("data-index", index);

    card.innerHTML = `
      <div class="gallery-item-img-box">
        <img src="${project.image}" alt="${project.title}" class="gallery-item-img" loading="lazy">
      </div>
      <div class="gallery-item-overlay">
        <div class="gallery-overlay-text">
          <span class="gallery-overlay-category">${project.categoryLabel}</span>
          <h4 class="gallery-overlay-title">${project.title}</h4>
        </div>
        <svg class="gallery-overlay-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <polyline points="15 3 21 3 21 9"></polyline>
          <polyline points="9 21 3 21 3 15"></polyline>
          <line x1="21" y1="3" x2="14" y2="10"></line>
          <line x1="3" y1="21" x2="10" y2="14"></line>
        </svg>
      </div>
    `;

    card.addEventListener("click", () => {
      openModal(index, currentFilteredProjects);
    });

    galleryGrid.appendChild(card);
  });
}

function initCategoryFilters() {
  categoryButtons.forEach((button) => {
    button.addEventListener("click", () => {
      categoryButtons.forEach(btn => btn.classList.remove("active"));
      button.classList.add("active");
      const filter = button.getAttribute("data-filter");
      renderGallery(filter);

      // Scroll doux vers la grille si cliqué
      const wrapper = document.getElementById("dynamic-gallery-wrapper");
      if (wrapper) {
        const top = wrapper.getBoundingClientRect().top + window.pageYOffset - 120;
        window.scrollTo({ top, behavior: "smooth" });
      }
    });
  });
}

/* ==========================================================================
   3. CARTES EN VEDETTE (TOP 3 DU PDF)
   ========================================================================== */
function initFeaturedCards() {
  const featuredCards = document.querySelectorAll(".featured-card");
  const featuredButtons = document.querySelectorAll(".btn-voir-plus");

  const openFeaturedCategory = (categoryName) => {
    const categoryProjects = portfolioProjects.filter(p => p.category === categoryName);
    if (categoryProjects.length > 0) {
      openModal(0, categoryProjects);
    }
  };

  featuredCards.forEach((card) => {
    card.addEventListener("click", (e) => {
      // Évite double déclenchement si on clique sur le bouton à l'intérieur
      if (e.target.classList.contains("btn-voir-plus")) return;
      const cat = card.getAttribute("data-category");
      openFeaturedCategory(cat);
    });
  });

  featuredButtons.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const cat = btn.getAttribute("data-category");
      openFeaturedCategory(cat);
    });
  });
}

/* ==========================================================================
   4. VISIONNEUSE HD (MODALE / LIGHTBOX)
   ========================================================================== */
let activeModalList = [];

function openModal(index, list = currentFilteredProjects) {
  activeModalList = list;
  currentModalIndex = index;
  updateModalContent();
  modal.classList.add("active");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden"; // Empêche le défilement de fond
}

function closeModal() {
  modal.classList.remove("active");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

function updateModalContent() {
  if (!activeModalList || activeModalList.length === 0) return;
  
  const currentItem = activeModalList[currentModalIndex];
  
  modalImage.style.opacity = "0";
  setTimeout(() => {
    modalImage.src = currentItem.image;
    modalImage.alt = currentItem.title;
    modalCategoryBadge.textContent = currentItem.categoryLabel;
    modalTitle.textContent = currentItem.title;
    modalPagination.textContent = `${currentModalIndex + 1} / ${activeModalList.length}`;
    modalImage.style.opacity = "1";
  }, 120);
}

function showNextProject() {
  currentModalIndex = (currentModalIndex + 1) % activeModalList.length;
  updateModalContent();
}

function showPrevProject() {
  currentModalIndex = (currentModalIndex - 1 + activeModalList.length) % activeModalList.length;
  updateModalContent();
}

function initModalEvents() {
  modalClose.addEventListener("click", closeModal);
  modalBackdrop.addEventListener("click", closeModal);
  modalNext.addEventListener("click", showNextProject);
  modalPrev.addEventListener("click", showPrevProject);

  // Raccourcis clavier
  document.addEventListener("keydown", (e) => {
    if (!modal.classList.contains("active")) return;
    
    if (e.key === "Escape") closeModal();
    if (e.key === "ArrowRight") showNextProject();
    if (e.key === "ArrowLeft") showPrevProject();
  });
}

/* ==========================================================================
   5. INITIALISATION AU CHARGEMENT DU DOCUMENT
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  initNavigation();
  initCategoryFilters();
  initFeaturedCards();
  initModalEvents();
  
  // Rendu initial avec la catégorie Packaiging (première catégorie active comme sur le PDF)
  renderGallery("packaiging");
});
