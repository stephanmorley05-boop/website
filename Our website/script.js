// ============================================
// CINEMATIC SCENE MANAGER
// ============================================

// Completely disable all scrolling
function disableAllScrolling() {
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';
    document.documentElement.style.height = '100%';
    document.body.style.height = '100%';
}

// Prevent all scroll events
window.addEventListener('wheel', (e) => e.preventDefault(), { passive: false });
window.addEventListener('touchmove', (e) => e.preventDefault(), { passive: false });
window.addEventListener('scroll', () => window.scrollTo(0, 0), { passive: false });

// Initialize
disableAllScrolling();

// Scene Manager Class
class SceneManager {
    constructor() {
        this.scenes = Array.from(document.querySelectorAll('.scene'));
        this.currentSceneIndex = 0;
        this.sceneStates = {}; // Store state for each scene
        this.transitionDuration = 1000;
        this.isTransitioning = false;
        
        this.init();
    }
    
    init() {
        // Initialize all scenes as hidden
        this.scenes.forEach((scene, index) => {
            const sceneName = scene.dataset.scene;
            this.sceneStates[sceneName] = {
                galleryIndex: 0,
                visited: false
            };
            
            if (index === 0) {
                this.showScene(scene, true);
            } else {
                this.hideScene(scene);
            }
        });
        
        // Setup navigation
        this.setupNavigation();
        this.setupGalleryControls();
    }
    
    showScene(scene, isInitial = false) {
        scene.classList.add('scene-active');
        scene.classList.remove('scene-exit');
        
        // Restore scene state
        const sceneName = scene.dataset.scene;
        const state = this.sceneStates[sceneName];
        
        // Restore gallery position
        const gallery = scene.querySelector(`.photo-gallery[data-gallery]`);
        if (gallery) {
            const slides = gallery.querySelectorAll('.gallery-slide');
            slides.forEach((slide, index) => {
                slide.classList.toggle('active', index === state.galleryIndex);
            });
        }
        
        // Trigger enter animation
        if (!isInitial) {
            scene.classList.add('scene-enter');
            setTimeout(() => {
                scene.classList.remove('scene-enter');
            }, this.transitionDuration);
        }
        
        state.visited = true;
    }
    
    hideScene(scene) {
        scene.classList.remove('scene-active', 'scene-enter');
        scene.classList.add('scene-exit');
    }
    
    goToScene(index) {
        if (this.isTransitioning || index < 0 || index >= this.scenes.length) return;
        
        this.isTransitioning = true;
        const currentScene = this.scenes[this.currentSceneIndex];
        const nextScene = this.scenes[index];
        
        // Exit current scene
        this.hideScene(currentScene);
        
        // Enter next scene
        setTimeout(() => {
            this.showScene(nextScene);
            this.currentSceneIndex = index;
            this.updateNavigation();
            this.isTransitioning = false;
        }, this.transitionDuration);
    }
    
    nextScene() {
        const nextIndex = (this.currentSceneIndex + 1) % this.scenes.length;
        this.goToScene(nextIndex);
    }
    
    prevScene() {
        const prevIndex = (this.currentSceneIndex - 1 + this.scenes.length) % this.scenes.length;
        this.goToScene(prevIndex);
    }
    
    goToSceneByName(sceneName) {
        const scene = this.scenes.find(s => s.dataset.scene === sceneName);
        if (scene) {
            const index = parseInt(scene.dataset.sceneIndex);
            this.goToScene(index);
        }
    }
    
    setupNavigation() {
        // Scene nav buttons
        document.querySelectorAll('.nav-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const sceneName = btn.dataset.scene;
                this.goToSceneByName(sceneName);
            });
        });
        
        // Next/Prev buttons
        const nextBtn = document.getElementById('nextScene');
        const prevBtn = document.getElementById('prevScene');
        
        if (nextBtn) {
            nextBtn.addEventListener('click', () => this.nextScene());
        }
        
        if (prevBtn) {
            prevBtn.addEventListener('click', () => this.prevScene());
        }
        
        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (this.isTransitioning) return;
            
            if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
                this.nextScene();
            } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
                this.prevScene();
            }
        });
        
        this.updateNavigation();
    }
    
    updateNavigation() {
        // Update nav button states
        document.querySelectorAll('.nav-btn').forEach(btn => {
            const sceneName = btn.dataset.scene;
            const scene = this.scenes.find(s => s.dataset.scene === sceneName);
            if (scene && scene.classList.contains('scene-active')) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });
    }
    
    setupGalleryControls() {
        // Gallery navigation
        document.querySelectorAll('.gallery-nav-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const galleryName = btn.dataset.gallery;
                const isNext = btn.classList.contains('next-gallery');
                this.navigateGallery(galleryName, isNext);
            });
        });
    }
    
    navigateGallery(galleryName, isNext) {
        const currentScene = this.scenes[this.currentSceneIndex];
        const gallery = currentScene.querySelector(`.photo-gallery[data-gallery="${galleryName}"]`);
        
        if (!gallery) return;
        
        const slides = gallery.querySelectorAll('.gallery-slide');
        const currentIndex = Array.from(slides).findIndex(slide => slide.classList.contains('active'));
        
        let nextIndex;
        if (isNext) {
            nextIndex = (currentIndex + 1) % slides.length;
        } else {
            nextIndex = (currentIndex - 1 + slides.length) % slides.length;
        }
        
        // Update active slide
        slides[currentIndex].classList.remove('active');
        slides[nextIndex].classList.add('active');
        
        // Save state
        const sceneName = currentScene.dataset.scene;
        this.sceneStates[sceneName].galleryIndex = nextIndex;
    }
}

// Initialize Scene Manager
const sceneManager = new SceneManager();

// ============================================
// HOME SCENE - CINEMATIC OPENING
// ============================================

const homeScene = document.getElementById('home');
const davamBtn = document.getElementById('davamBtn');
const flowerTransition = document.getElementById('flowerTransition');
const flowerStem = document.getElementById('flowerStem');
const eyesImage = document.getElementById('eyesImage');
const imageShadow = document.getElementById('imageShadow');

// Mouse movement parallax for shadow
if (homeScene && imageShadow) {
    homeScene.addEventListener('mousemove', (e) => {
        const rect = homeScene.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width - 0.5) * 20;
        const y = ((e.clientY - rect.top) / rect.height - 0.5) * 20;
        
        imageShadow.style.transform = `translate(${x}px, ${y}px)`;
    });
}
/* ============================================
   HOME BUTTON - LOVE NOTE REVEAL
============================================ */

(function () {
    const davamBtn = document.getElementById("davamBtn");
    const homeScene = document.getElementById("home");

    const loveLines = [
        "Sssaa qurvan olum",
        "Ballldıı ballll",
        "Ağıllı balam",
        "Affirisss kopakqızı"
    ];

    // Create the container and place it inside the home scene, absolutely positioned below the button
    const loveContainer = document.createElement("div");
    loveContainer.id = "loveContainer";
    loveContainer.style.position = "absolute";
    loveContainer.style.bottom = "130px";
    loveContainer.style.left = "50%";
    loveContainer.style.transform = "translateX(-50%)";
    loveContainer.style.textAlign = "center";
    loveContainer.style.zIndex = "20";
    loveContainer.style.pointerEvents = "none";
    homeScene.appendChild(loveContainer);

    if (davamBtn) {
        davamBtn.addEventListener("click", function () {
            const randomIndex = Math.floor(Math.random() * loveLines.length);
            const randomNote = loveLines[randomIndex];

            loveContainer.innerHTML = "";
            const newLine = document.createElement("p");
            newLine.textContent = randomNote;
            newLine.classList.add("love-line");
            loveContainer.appendChild(newLine);
        });
    }
})();


                        
                        
               
// ============================================
// VIDEO FUNCTIONALITY
// ============================================

const videoLinks = document.querySelectorAll('.video-link');
videoLinks.forEach(link => {
    const videoPreview = link.querySelector('.video-preview');
    
    // Load video preview when it comes into view
    if (videoPreview) {
        const videoObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const video = entry.target;
                    video.load();
                    videoObserver.unobserve(video);
                }
            });
        }, { threshold: 0.1 });
        
        videoObserver.observe(videoPreview);
        
        // Play preview on hover
        link.addEventListener('mouseenter', () => {
            videoPreview.currentTime = 0;
            videoPreview.play().catch(() => {});
        });
        
        link.addEventListener('mouseleave', () => {
            videoPreview.pause();
        });
    }
    
    link.addEventListener('click', (e) => {
    const parentScene = link.closest('.scene');
    if (parentScene && parentScene.dataset.scene === 'final') return;
    e.preventDefault();
    const videoSrc = link.getAttribute('data-video');;
        
        // Create video modal
        const modal = document.createElement('div');
        modal.className = 'video-modal';
        modal.innerHTML = `
            <div class="video-modal-content">
                <span class="video-modal-close">&times;</span>
                <video controls autoplay class="video-modal-player">
                    <source src="${videoSrc}" type="video/mp4">
                    Your browser does not support the video tag.
                </video>
            </div>
        `;
        
        document.body.appendChild(modal);
        
        // Close modal functionality
        const closeBtn = modal.querySelector('.video-modal-close');
        const closeModal = () => {
            const video = modal.querySelector('video');
            if (video) {
                video.pause();
                video.src = '';
            }
            modal.remove();
        };
        
        closeBtn.addEventListener('click', closeModal);
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                closeModal();
            }
        });
        
        // Close on Escape key
        const escapeHandler = (e) => {
            if (e.key === 'Escape') {
                closeModal();
                document.removeEventListener('keydown', escapeHandler);
            }
        };
        document.addEventListener('keydown', escapeHandler);
    });
});
