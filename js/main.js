class ArtistPortfolio {
    constructor() {
        this.currentSection = 'works';
        this.currentView = 'main'; // 'main', 'artwork-detail', 'collection-detail'
        this.previousView = null; // Track previous view for back navigation
        this.currentCollectionId = null; // Track current collection when viewing details
        this.init();
    }

    init() {
        this.initGallery();
        this.initCollections();
        this.initRouting();
        this.handleInitialRoute();
    }

    initGallery() {
        const galleryGrid = document.getElementById('galleryGrid');
        
        artworks.forEach(artwork => {
            const card = document.createElement('div');
            card.className = 'artwork-card';
            card.onclick = () => this.showArtworkDetail(artwork.id);
            
            card.innerHTML = `
                <div class="artwork-image-container">
                    <img class="artwork-image" src="${artwork.image}" alt="${artwork.title}">
                </div>
                <div class="artwork-info">
                    <h3 class="artwork-title">${artwork.title}</h3>
                    <p class="artwork-year">${artwork.year}</p>
                </div>
            `;
            
            galleryGrid.appendChild(card);
        });
    }

    initCollections() {
        const collectionsGrid = document.querySelector('.collections-grid');
        
        // Clear existing static content
        collectionsGrid.innerHTML = '';
        
        collections.forEach(collection => {
            const item = document.createElement('div');
            item.className = 'collection-item';
            item.onclick = () => this.showCollectionDetail(collection.id);
            
            item.innerHTML = `
                <img src="${collection.image}" alt="${collection.title}" class="collection-image">
                <h3 class="collection-title">${collection.title}</h3>
                <p class="collection-year">${collection.year}</p>
                <p class="collection-description">${collection.description}</p>
            `;
            
            collectionsGrid.appendChild(item);
        });
    }

    initRouting() {
        // Listen for hash changes
        window.addEventListener('hashchange', () => this.handleRoute());
        window.addEventListener('popstate', () => this.handleRoute());
    }

    handleInitialRoute() {
        // Handle initial page load
        this.handleRoute();
    }

    handleRoute() {
        const hash = window.location.hash.slice(1); // Remove #
        const [section, view, id] = hash.split('/');

        if (!section) {
            this.showSection('works');
            return;
        }

        // Redirect old contact URLs to about page
        if (section === 'contact') {
            this.showSection('about');
            this.updateURL('about');
            return;
        }

        if (view === 'artwork' && id) {
            this.showSection(section);
            this.showArtworkDetail(parseInt(id));
            return;
        }

        if (view === 'collection' && id) {
            this.showSection(section);
            this.showCollectionDetail(id);
            return;
        }

        this.showSection(section);
    }

    updateURL(section, view = null, id = null) {
        let hash = section;
        if (view && id) {
            hash += `/${view}/${id}`;
        }
        
        // Update URL without triggering navigation
        history.pushState(null, null, `#${hash}`);
    }

    showArtworkDetail(id) {
        const artwork = artworks.find(a => a.id === id);
        if (!artwork) return;

        // Store previous view for back navigation
        this.previousView = this.currentView;

        // Ensure works section is active (artwork detail is part of works section)
        this.hideAllSections();
        document.getElementById('works').classList.add('active');
        this.currentSection = 'works';
        this.updateNavigation('works');

        this.updateDetailView(artwork);
        
        // Hide all current views within works section
        document.getElementById('gallery').style.display = 'none';
        document.querySelector('.collections-container').style.display = 'none';
        document.getElementById('collectionDetail').classList.remove('active');
        
        // Show artwork detail
        document.getElementById('artworkDetail').classList.add('active');
        
        this.currentView = 'artwork-detail';
        this.updateURL('works', 'artwork', id);
        this.scrollToTop();
    }

    showCollectionDetail(collectionId) {
        const collection = collections.find(c => c.id === collectionId);
        if (!collection) return;

        // Store current collection for back navigation
        this.currentCollectionId = collectionId;

        // Ensure collections section is active
        this.hideAllSections();
        document.getElementById('collections').classList.add('active');
        this.currentSection = 'collections';
        this.updateNavigation('collections');

        this.updateCollectionDetailView(collection);
        
        // Hide collections grid, show detail
        document.querySelector('.collections-container').style.display = 'none';
        document.getElementById('collectionDetail').classList.add('active');
        
        this.currentView = 'collection-detail';
        this.updateURL('collections', 'collection', collectionId);
        this.scrollToTop();
    }

    updateCollectionDetailView(collection) {
        document.getElementById('collectionDetailImage').src = collection.image;
        document.getElementById('collectionDetailImage').alt = collection.title;
        document.getElementById('collectionDetailTitle').textContent = collection.title;
        document.getElementById('collectionDetailYear').textContent = collection.year;
        document.getElementById('collectionDetailLongDescription').textContent = collection.longDescription;

        // Populate artworks in collection
        const artworksGrid = document.getElementById('collectionArtworksGrid');
        artworksGrid.innerHTML = '';

        collection.artworkIds.forEach(artworkId => {
            const artwork = artworks.find(a => a.id === artworkId);
            if (artwork) {
                const card = document.createElement('div');
                card.className = 'artwork-card';
                card.onclick = () => this.showArtworkDetail(artwork.id);
                
                card.innerHTML = `
                    <div class="artwork-image-container">
                        <img class="artwork-image" src="${artwork.image}" alt="${artwork.title}">
                    </div>
                    <div class="artwork-info">
                        <h3 class="artwork-title">${artwork.title}</h3>
                        <p class="artwork-year">${artwork.year}</p>
                    </div>
                `;
                
                artworksGrid.appendChild(card);
            }
        });
    }

    updateDetailView(artwork) {
        document.getElementById('detailImage').src = artwork.image;
        document.getElementById('detailImage').alt = artwork.title;
        document.getElementById('detailTitle').textContent = artwork.title;
        document.getElementById('detailYear').textContent = artwork.year;
        document.getElementById('detailMedium').textContent = artwork.medium;
        document.getElementById('detailDimensions').textContent = artwork.dimensions;
        document.getElementById('detailPrice').textContent = artwork.price;
        document.getElementById('detailDescription').textContent = artwork.description;
    }

    showGallery() {
        // If we came from a collection detail, go back to that collection
        if (this.previousView === 'collection-detail' && this.currentCollectionId) {
            // Switch back to collections section and show the collection detail
            this.hideAllSections();
            document.getElementById('collections').classList.add('active');
            this.currentSection = 'collections';
            this.updateNavigation('collections');
            
            this.showCollectionDetail(this.currentCollectionId);
            return;
        }
        
        // Otherwise, show the regular gallery in works section
        this.hideAllSections();
        document.getElementById('works').classList.add('active');
        this.currentSection = 'works';
        this.updateNavigation('works');
        
        document.getElementById('gallery').style.display = 'block';
        document.getElementById('artworkDetail').classList.remove('active');
        document.querySelector('.collections-container').style.display = 'none';
        document.getElementById('collectionDetail').classList.remove('active');
        
        this.currentView = 'main';
        this.previousView = null;
        this.updateURL('works');
        this.scrollToTop();
    }

    showCollections() {
        // Ensure collections section is active
        this.hideAllSections();
        document.getElementById('collections').classList.add('active');
        this.currentSection = 'collections';
        this.updateNavigation('collections');
        
        document.querySelector('.collections-container').style.display = 'block';
        document.getElementById('collectionDetail').classList.remove('active');
        document.getElementById('artworkDetail').classList.remove('active');
        
        this.currentView = 'main';
        this.previousView = null;
        this.currentCollectionId = null;
        this.updateURL('collections');
        this.scrollToTop();
    }

    showSection(sectionName) {
        this.hideAllSections();
        this.showTargetSection(sectionName);
        this.updateNavigation(sectionName);
        
        if (sectionName === 'works') {
            this.showGallery();
        } else if (sectionName === 'collections') {
            this.showCollections();
        } else {
            this.currentView = 'main';
            this.updateURL(sectionName);
        }
        
        this.scrollToTop();
    }

    hideAllSections() {
        const sections = document.querySelectorAll('.section');
        sections.forEach(section => {
            section.classList.remove('active');
        });
        
        // Also hide detail views
        document.getElementById('artworkDetail').classList.remove('active');
        document.getElementById('collectionDetail').classList.remove('active');
        document.getElementById('gallery').style.display = 'block';
        document.querySelector('.collections-container').style.display = 'block';
    }

    showTargetSection(sectionName) {
        const targetSection = document.getElementById(sectionName);
        if (targetSection) {
            targetSection.classList.add('active');
            this.currentSection = sectionName;
        }
    }

    updateNavigation(sectionName) {
        const navLinks = document.querySelectorAll('.nav-links a');
        navLinks.forEach(link => {
            link.classList.remove('active');
        });
        
        const activeNavLink = document.getElementById(`nav-${sectionName}`);
        if (activeNavLink) {
            activeNavLink.classList.add('active');
        }
    }

    scrollToTop() {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

const portfolio = new ArtistPortfolio();

// Mobile menu functionality
function toggleMobileMenu() {
    const overlay = document.getElementById('mobileNavOverlay');
    const toggle = document.querySelector('.mobile-menu-toggle');
    
    overlay.classList.toggle('active');
    toggle.classList.toggle('active');
    
    // Prevent body scroll when menu is open
    if (overlay.classList.contains('active')) {
        document.body.style.overflow = 'hidden';
    } else {
        document.body.style.overflow = 'auto';
    }
}

function closeMobileMenu() {
    const overlay = document.getElementById('mobileNavOverlay');
    const toggle = document.querySelector('.mobile-menu-toggle');
    
    overlay.classList.remove('active');
    toggle.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Close mobile menu when clicking outside
document.addEventListener('click', function(e) {
    const overlay = document.getElementById('mobileNavOverlay');
    const toggle = document.querySelector('.mobile-menu-toggle');
    
    if (overlay.classList.contains('active') && 
        !overlay.contains(e.target) && 
        !toggle.contains(e.target)) {
        closeMobileMenu();
    }
});

// Close mobile menu on window resize (when switching to desktop)
window.addEventListener('resize', function() {
    if (window.innerWidth > 768) {
        closeMobileMenu();
    }
});

// Global functions for HTML onclick handlers
window.showSection = (section) => portfolio.showSection(section);
window.showGallery = () => portfolio.showGallery();
window.showCollections = () => portfolio.showCollections();
window.toggleMobileMenu = toggleMobileMenu;
window.closeMobileMenu = closeMobileMenu;