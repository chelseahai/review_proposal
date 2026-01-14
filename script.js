const sections = document.querySelectorAll('.section');
const progressOutputs = document.querySelectorAll('[data-progress-output]');
const ellipseLabels = document.querySelectorAll('.ellipse-label');
const ellipseRing = document.querySelector('.ellipse-ring');

// Intersection Observer for smooth scroll transitions
const observerOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            
            // Staggered animation for main content containers
            const mainContent = entry.target.querySelectorAll('.section-content, .intro-content');
            mainContent.forEach((child, index) => {
                setTimeout(() => {
                    child.style.opacity = '1';
                    child.style.transform = 'translateY(0)';
                }, index * 100);
            });
            
            
            // Staggered animation for adaptability columns
            const columns = entry.target.querySelectorAll('.adaptability-column');
            columns.forEach((column, index) => {
                setTimeout(() => {
                    column.style.opacity = '1';
                    column.style.transform = 'translateY(0)';
                }, 200 + (index * 120));
            });
            
            // Staggered animation for material grid items
            const materialItems = entry.target.querySelectorAll('.material-item');
            materialItems.forEach((item, index) => {
                setTimeout(() => {
                    item.style.opacity = '1';
                    item.style.transform = 'translateY(0)';
                }, 200 + (index * 100));
            });
        }
    });
}, observerOptions);

// Prepare all elements for animation
sections.forEach(section => {
    // Main content
    const mainContent = section.querySelectorAll('.section-content, .intro-content');
    mainContent.forEach(child => {
        child.style.opacity = '0';
        child.style.transform = 'translateY(20px)';
        child.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    });
    
    
    // Adaptability columns
    const columns = section.querySelectorAll('.adaptability-column');
    columns.forEach(column => {
        column.style.opacity = '0';
        column.style.transform = 'translateY(30px)';
        column.style.transition = 'opacity 0.7s ease, transform 0.7s ease';
    });
    
    // Material items
    const materialItems = section.querySelectorAll('.material-item');
    materialItems.forEach(item => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(30px)';
        item.style.transition = 'opacity 0.7s ease, transform 0.7s ease';
    });
    
    observer.observe(section);
});

// Scroll-based timeline for guided modules
const guidedModules = document.querySelectorAll('.guided-module');

function handleModuleScroll() {
    guidedModules.forEach(module => {
        const rect = module.getBoundingClientRect();
        const viewportHeight = window.innerHeight;
        const moduleHeight = rect.height;
        
        // Check if module is in viewport
        if (rect.top < viewportHeight && rect.bottom > 0) {
            // Calculate scroll progress through module (0 to 1)
            const scrollProgress = Math.max(0, Math.min(1, (viewportHeight - rect.top) / viewportHeight));
            
            // Module A: Body Input
            if (module.classList.contains('module-a')) {
                const states = module.querySelectorAll('.visual-state');
                const textLines = module.querySelectorAll('.text-line');
                
                // Visual states progress
                if (scrollProgress > 0.1) {
                    states[0]?.classList.add('active');
                    textLines[0]?.classList.add('visible');
                }
                if (scrollProgress > 0.4) {
                    states[1]?.classList.add('active');
                    states[0]?.classList.remove('active');
                    textLines[1]?.classList.add('visible');
                }
                if (scrollProgress > 0.7) {
                    states[2]?.classList.add('active');
                    states[1]?.classList.remove('active');
                    textLines[2]?.classList.add('visible');
                }
            }
            
            // Module B: Context Input
            if (module.classList.contains('module-b')) {
                const states = module.querySelectorAll('.visual-state');
                const textLines = module.querySelectorAll('.text-line');
                const highlightWords = module.querySelectorAll('.highlight-word');
                
                if (scrollProgress > 0.15) {
                    states[0]?.classList.add('active');
                    textLines[0]?.classList.add('visible');
                    highlightWords[0]?.classList.add('active');
                    highlightWords[1]?.classList.add('active');
                    highlightWords[2]?.classList.add('active');
                }
                if (scrollProgress > 0.45) {
                    states[1]?.classList.add('active');
                    textLines[1]?.classList.add('visible');
                }
                if (scrollProgress > 0.75) {
                    states[2]?.classList.add('active');
                    textLines[2]?.classList.add('visible');
                }
            }
            
            // Module C: Garment Engine
            if (module.classList.contains('module-c')) {
                const states = module.querySelectorAll('.visual-state');
                const textLines = module.querySelectorAll('.text-line');
                
                if (scrollProgress > 0.1) {
                    states[0]?.classList.add('active');
                    textLines[0]?.classList.add('visible');
                }
                if (scrollProgress > 0.4) {
                    states[1]?.classList.add('active');
                    states[0]?.classList.remove('active');
                    textLines[1]?.classList.add('visible');
                }
                if (scrollProgress > 0.7) {
                    states[2]?.classList.add('active');
                    states[1]?.classList.remove('active');
                    textLines[2]?.classList.add('visible');
                }
            }
            
            // Module D: Fabrication
            if (module.classList.contains('module-d')) {
                const states = module.querySelectorAll('.visual-state');
                const codeOverlay = module.querySelector('.code-overlay');
                const textLines = module.querySelectorAll('.text-line');
                
                if (scrollProgress > 0.1) {
                    states[0]?.classList.add('active');
                    codeOverlay?.classList.add('active');
                    textLines[0]?.classList.add('visible');
                }
                if (scrollProgress > 0.4) {
                    states[1]?.classList.add('active');
                    states[0]?.classList.remove('active');
                    codeOverlay?.classList.remove('active');
                    textLines[1]?.classList.add('visible');
                }
                if (scrollProgress > 0.7) {
                    states[2]?.classList.add('active');
                    states[1]?.classList.remove('active');
                    textLines[2]?.classList.add('visible');
                }
            }
        }
    });
}

// Update active nav on scroll
window.addEventListener('scroll', () => {
    updateScrollProgress();
    handleModuleScroll();
    updateParallax();
});

// Scroll progress indicator / ellipse sync
function updateScrollProgress() {
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? Math.min(window.pageYOffset / docHeight, 1) : 0;
    
    if (progressOutputs.length) {
        progressOutputs.forEach(label => {
            label.textContent = `${Math.round(progress * 100)}%`;
        });
    }
    
    updateEllipse(progress);
}

function updateEllipse(progress = 0) {
    if (!ellipseLabels.length || !ellipseRing) return;
    const labelCount = ellipseLabels.length;
    const ringWidth = ellipseRing.offsetWidth || 520;
    const ringHeight = ellipseRing.offsetHeight || 260;
    const radiusX = ringWidth / 2.2;
    const radiusY = ringHeight / 4;
    const centerX = ringWidth / 2;
    const centerY = ringHeight / 2;
    const rotation = progress * Math.PI * 2;
    // Offset so Intro (index 0) starts at the center/bottom when progress = 0
    const startOffset = Math.PI / 2;

    ellipseLabels.forEach((label, index) => {
        const baseAngle = -(index / labelCount) * Math.PI * 2;
        const angle = rotation + baseAngle + startOffset;
        const x = centerX + radiusX * Math.cos(angle);
        const y = centerY + radiusY * Math.sin(angle);
        const depthFactor = (Math.sin(angle) + 1) / 2;
        const scale = 0.85 + 0.25 * depthFactor;
        const opacity = 0.35 + 0.65 * depthFactor;

        label.style.left = `${x}px`;
        label.style.top = `${y}px`;
        label.style.transform = `translate(-50%, -50%) scale(${scale})`;
        label.style.opacity = opacity;
        label.style.zIndex = Math.round(depthFactor * 200);
    });

    const activeIndex = Math.min(labelCount - 1, Math.round(progress * (labelCount - 1)));
    ellipseLabels.forEach((label, index) => {
        label.classList.toggle('active', index === activeIndex);
    });
}

// Animate process diagram nodes
function animateProcessDiagram() {
    const nodes = document.querySelectorAll('.diagram-node');
    let currentIndex = 0;
    
    function activateNextNode() {
        nodes.forEach(node => node.classList.remove('active'));
        if (nodes[currentIndex]) {
            nodes[currentIndex].classList.add('active');
        }
        currentIndex = (currentIndex + 1) % nodes.length;
    }
    
    // Start animation
    activateNextNode();
    setInterval(activateNextNode, 800);
}

// Animate measurement numbers
function animateMeasurements() {
    const measurementNumbers = document.querySelectorAll('.measurements-text strong[data-original]');
    
    measurementNumbers.forEach(strong => {
        const original = parseInt(strong.getAttribute('data-original'));
        const min = Math.max(0, original - 10); // Ensure minimum is not negative
        const max = original + 10;
        
        // Generate 3 random numbers within ±10 of the original
        const numbers = [original];
        let attempts = 0;
        const maxAttempts = 100;
        
        while (numbers.length < 4 && attempts < maxAttempts) {
            const randomNum = Math.floor(Math.random() * (max - min + 1)) + min;
            if (!numbers.includes(randomNum)) {
                numbers.push(randomNum);
            }
            attempts++;
        }
        
        // If we couldn't generate 4 unique numbers, just use what we have
        // Shuffle the array to randomize order
        for (let i = numbers.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [numbers[i], numbers[j]] = [numbers[j], numbers[i]];
        }
        
        // Cycle through the numbers with random intervals
        let currentIndex = 0;
        
        function updateNumber() {
            strong.textContent = numbers[currentIndex];
            currentIndex = (currentIndex + 1) % numbers.length;
            
            // Random interval between 0.5s and 2s (500ms to 2000ms)
            const randomInterval = Math.random() * 1500 + 500;
            setTimeout(updateNumber, randomInterval);
        }
        
        // Start the animation with initial random delay
        const initialDelay = Math.random() * 1500 + 500;
        setTimeout(updateNumber, initialDelay);
    });
}

// Fullscreen toggle functionality
const fullscreenToggle = document.getElementById('fullscreen-toggle');
if (fullscreenToggle) {
    fullscreenToggle.addEventListener('click', () => {
        if (!document.fullscreenElement) {
            document.documentElement.requestFullscreen().catch(err => {
                console.log('Error attempting to enable fullscreen:', err);
            });
        } else {
            document.exitFullscreen();
        }
    });

    // Update button state when fullscreen changes
    document.addEventListener('fullscreenchange', () => {
        if (document.fullscreenElement) {
            fullscreenToggle.classList.add('fullscreen-active');
        } else {
            fullscreenToggle.classList.remove('fullscreen-active');
        }
    });
}

// Initial state
window.addEventListener('load', () => {
    // Set first section visible
    if (sections[0]) {
        sections[0].classList.add('visible');
        const mainContent = sections[0].querySelectorAll('.section-content, .intro-content');
        mainContent.forEach((child, index) => {
            setTimeout(() => {
                child.style.opacity = '1';
                child.style.transform = 'translateY(0)';
            }, index * 100);
        });
    }
    
    updateScrollProgress();
    handleModuleScroll();
    animateProcessDiagram();
    animateMeasurements();
    updateParallax();
    initializeSliders();
});

function updateParallax() {
    if (!sections.length) return;
    const viewportHeight = window.innerHeight || 1;
    const viewportCenter = viewportHeight / 2;
    
    sections.forEach(section => {
        const rect = section.getBoundingClientRect();
        const sectionCenter = rect.top + rect.height / 2;
        const relative = (sectionCenter - viewportCenter) / viewportHeight; // -1 to 1 near viewport
        const shiftX = relative * -30; // px
        const shiftY = relative * 25;
        
        section.style.setProperty('--parallax-shift-x', `${shiftX.toFixed(2)}px`);
        section.style.setProperty('--parallax-shift-y', `${shiftY.toFixed(2)}px`);
    });
}

// Update slider fill based on value
function updateSliderFill(slider) {
    const value = slider.value;
    const min = slider.min || 0;
    const max = slider.max || 100;
    const percentage = ((value - min) / (max - min)) * 100;
    
    // Create a gradient that fills from bottom to top for vertical sliders
    // Filled portion is black, unfilled portion is light grey for contrast
    const gradient = `linear-gradient(to top, #000 ${percentage}%, #f5f5f5 ${percentage}%)`;
    
    // Apply gradient to the slider element
    slider.style.setProperty('background', gradient, 'important');
    slider.style.setProperty('border', '2px solid #000', 'important');
    slider.style.setProperty('border-radius', '0', 'important');
    
    // For WebKit browsers, also apply to the track
    const style = document.createElement('style');
    style.textContent = `
        #${slider.id}::-webkit-slider-runnable-track {
            background: ${gradient} !important;
            border: 2px solid #000 !important;
            border-radius: 0 !important;
        }
    `;
    if (!document.getElementById('slider-styles-' + slider.id)) {
        style.id = 'slider-styles-' + slider.id;
        document.head.appendChild(style);
    } else {
        document.getElementById('slider-styles-' + slider.id).textContent = style.textContent;
    }
}

// Initialize all sliders
function initializeSliders() {
    const sliders = document.querySelectorAll('.context-data-sliders input[type="range"]');
    
    sliders.forEach(slider => {
        // Set initial fill
        updateSliderFill(slider);
        
        // Update on input/change
        slider.addEventListener('input', () => updateSliderFill(slider));
        slider.addEventListener('change', () => updateSliderFill(slider));
    });
}

// Initialize sliders when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeSliders);
} else {
    initializeSliders();
}

// Easing functions for different animation curves
function easeInQuad(t) {
    return t * t;
}

function easeOutQuad(t) {
    return t * (2 - t);
}

function easeInOutQuad(t) {
    return t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
}

function easeInCubic(t) {
    return t * t * t;
}

function easeOutCubic(t) {
    return (--t) * t * t + 1;
}

// Animate sliders based on scroll (independent of video)
function animateSlidersWithVideo() {
    const sliders = document.querySelectorAll('.context-data-sliders input[type="range"]');
    const videoSection = document.querySelector('.module-b');
    
    // Target values for each slider (in order: Fit, Mesh, Thickness, Airflow, Support)
    const targetValues = [30, 70, 80, 80, 40];
    
    // Different easing functions for each slider to create varied animation speeds
    const easingFunctions = [
        easeOutCubic,    // Fit: starts fast, slows down
        easeInQuad,      // Mesh: starts slow, speeds up
        easeInOutQuad,   // Thickness: slow start and end, fast middle
        easeInCubic,     // Airflow: very slow start, speeds up
        easeOutQuad      // Support: starts fast, slows down gradually
    ];
    
    if (sliders.length === 0 || !videoSection) return;
    
    let hasAnimated = false;
    let hasSeenSection = false;
    
    // Initialize all sliders to 0
    sliders.forEach(slider => {
        slider.value = 0;
        updateSliderFill(slider);
    });
    
    // Function to animate sliders to target values
    function animateSlidersToTarget() {
        if (hasAnimated) return;
        hasAnimated = true;
        
        const animationDuration = 2000; // 2 seconds
        const startTime = performance.now();
        
        function animate(timestamp) {
            const elapsed = timestamp - startTime;
            const progress = Math.min(elapsed / animationDuration, 1);
            
            sliders.forEach((slider, index) => {
                const easingFunc = easingFunctions[index] || easeInOutQuad;
                const easedProgress = easingFunc(progress);
                const targetValue = targetValues[index] || 0;
                const value = Math.round(easedProgress * targetValue);
                
                slider.value = value;
                updateSliderFill(slider);
            });
            
            if (progress < 1) {
                requestAnimationFrame(animate);
            }
        }
        
        requestAnimationFrame(animate);
    }
    
    // Intersection Observer to detect when section first enters viewport
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !hasSeenSection) {
                hasSeenSection = true;
                // Trigger animation immediately when section is first visible
                animateSlidersToTarget();
            }
        });
    }, {
        threshold: 0.3 // Trigger when 30% of section is visible
    });
    
    observer.observe(videoSection);
}

// Initialize video slider animation
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', animateSlidersWithVideo);
} else {
    animateSlidersWithVideo();
}

// Assign random values to all context sliders
function assignRandomSliderValues() {
    const contextSliders = document.querySelectorAll('.context-data-sliders input[type="range"]');
    contextSliders.forEach(slider => {
        const randomValue = Math.floor(Math.random() * 101); // Random value between 0 and 100
        slider.value = randomValue;
    });
}

// Initialize random slider values
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', assignRandomSliderValues);
} else {
    assignRandomSliderValues();
}

