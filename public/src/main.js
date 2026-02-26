const state = {
    currentSlide: 0,
    totalSlides: 14, // 0 to 13 (Updated for Eleve Start)
    isAnimating: false,
    stackBaseIndex: 10 // Slide 10 is where stacking begins
};

const mainContainer = document.getElementById('main-container');
const leaderImg = document.querySelector('.leader-img');
const slides = document.querySelectorAll('.slide');

function goToSlide(index) {
    if (index < 0 || index >= state.totalSlides || state.isAnimating) return;

    state.isAnimating = true;
    state.currentSlide = index;

    // Trigger Slide 2 Animation when entering
    if (index === 1) {
        setTimeout(() => animateAuthorityEntry(), 500);
    }

    // Slide transition logic
    if (index >= state.stackBaseIndex) {
        // Stack Mode: Pin container at base index, animate individual slides up
        mainContainer.style.transform = `translateY(-${state.stackBaseIndex * 100}vh)`;

        // Handle slides in the stack
        for (let i = state.stackBaseIndex + 1; i < state.totalSlides; i++) {
            const slide = slides[i];
            if (!slide) continue;

            if (i <= index) {
                // Slide IN (Up)
                gsap.to(slide, {
                    y: `-${(i - state.stackBaseIndex) * 100}vh`,
                    duration: 0.8,
                    ease: 'power3.out',
                    zIndex: 100 + i
                });
            } else {
                // Slide OUT (Down)
                gsap.to(slide, {
                    y: '0vh',
                    duration: 0.8,
                    ease: 'power3.out',
                    zIndex: 100 + i
                });
            }
        }
    } else {
        // Normal Mode
        mainContainer.style.transform = `translateY(-${index * 100}vh)`;

        // Reset stack slides if we go back up
        for (let i = state.stackBaseIndex + 1; i < state.totalSlides; i++) {
            if (slides[i]) gsap.set(slides[i], { y: '0vh' });
        }
    }

    // Handle Parallax Manually for Slide 02
    if (index === 1 && leaderImg) {
        setTimeout(() => {
            leaderImg.style.transform = `translateY(0px)`;
        }, 500);
    } else if (leaderImg) {
        leaderImg.style.transform = `translateY(0px)`;
    }

    setTimeout(() => {
        state.isAnimating = false;
    }, 1000); // Match CSS transition duration
}

function nextSlide() {
    goToSlide(state.currentSlide + 1);
}

function prevSlide() {
    goToSlide(state.currentSlide - 1);
}

document.addEventListener('keydown', (e) => {
    // Slide 2 Specific Navigation (REMOVED - Spatial UI is static)
    // if (state.currentSlide === 1) { ... }

    if (e.key === 'ArrowDown') {
        window.nextSlide(); // Use window version to catch overrides
    } else if (e.key === 'ArrowUp') {
        window.prevSlide();
    }
});

// Wheel Event is handled at the bottom of the file (multiplexed with GSAP)

// Mobile touch support
let touchStartY = 0;
document.addEventListener('touchstart', (e) => {
    touchStartY = e.touches[0].clientY;
});

document.addEventListener('touchend', (e) => {
    const touchEndY = e.changedTouches[0].clientY;
    if (touchStartY - touchEndY > 50) {
        window.nextSlide();
    } else if (touchEndY - touchStartY > 50) {
        window.prevSlide();
    }
});

// Video Hover Logic
function handleVideoHover(container, videoSelector) {
    const video = container.querySelector(videoSelector);
    if (video) {
        container.addEventListener('mouseenter', () => {
            video.currentTime = 0;
            video.play().catch(e => console.log("Video play failed:", e));
        });
        container.addEventListener('mouseleave', () => {
            video.pause();
            video.currentTime = 0;
        });
    }
}

// Leader Video
const leaderContainer = document.querySelector('.leader-col');
if (leaderContainer) {
    handleVideoHover(leaderContainer, '.leader-video');
}

// Team Videos
const teamCards = document.querySelectorAll('.team-member-card');
teamCards.forEach(card => {
    handleVideoHover(card, 'video');
});


// Slide 03: Transformation Slider Logic (Horizontal)
const caseSlider = document.getElementById('caseSlider');
const afterImageContainer = document.getElementById('afterImageContainer');
const sliderHandle = document.getElementById('sliderHandle');
const beforeText = document.querySelector('.before-text');
const afterText = document.querySelector('.after-text');

let isDraggingSlider = false;

function updateSlider(clientX) {
    if (!caseSlider || !afterImageContainer || !sliderHandle) return;

    const rect = caseSlider.getBoundingClientRect();
    let x = clientX - rect.left;
    const width = rect.width;

    // Limits
    x = Math.max(0, Math.min(x, width));

    let progress = x / width;
    let percentage = progress * 100;

    afterImageContainer.style.width = `${percentage}%`;
    sliderHandle.style.left = `${percentage}%`;

    // Toggle Text based on threshold
    if (progress > 0.5) {
        if (beforeText) beforeText.classList.remove('active');
        if (afterText) afterText.classList.add('active');
    } else {
        if (beforeText) beforeText.classList.add('active');
        if (afterText) afterText.classList.remove('active');
    }
}

if (caseSlider) {
    // Mouse Events
    caseSlider.addEventListener('mousedown', (e) => {
        isDraggingSlider = true;
        updateSlider(e.clientX);
    });

    window.addEventListener('mousemove', (e) => {
        if (isDraggingSlider) {
            updateSlider(e.clientX);
        }
    });

    window.addEventListener('mouseup', () => {
        isDraggingSlider = false;
    });

    // Touch Events
    caseSlider.addEventListener('touchstart', (e) => {
        isDraggingSlider = true;
        updateSlider(e.touches[0].clientX);
    }, { passive: true });

    window.addEventListener('touchmove', (e) => {
        if (isDraggingSlider) {
            // Prevent default scroll if wiping horizontally strongly, but mostly passive let CSS handle touch-action
            updateSlider(e.touches[0].clientX);
        }
    }, { passive: true });

    window.addEventListener('touchend', () => {
        isDraggingSlider = false;
    });
}


// Slide 04: Manifesto Logic (Z-Axis Redesign)
const manifestoSection = document.getElementById('manifesto');
const zPhrases = document.querySelectorAll('.z-phrase');
const climaxLayer = document.querySelector('.climax-layer');

let manifestoStep = 0;
const totalManifestoSteps = 5;

// Override/Extend goToSlide to handle Slide 04 entry
const originalGoToSlide = goToSlide;
const originalNextSlide = nextSlide;
const originalPrevSlide = prevSlide;

function advanceManifestoStep() {
    manifestoStep++;
    updateManifestoVisuals();
}

function regressManifestoStep() {
    manifestoStep--;
    updateManifestoVisuals();
}

function updateManifestoVisuals() {
    zPhrases.forEach(p => {
        p.className = 'z-phrase';
    });
    climaxLayer.classList.remove('revealed');

    // Background Parallax/Zoom Logic
    const bgImage = document.getElementById('manifestoBgImage');
    if (bgImage) {
        let zPos = -500 + (manifestoStep * 100);
        let brightness = 0.6 + (manifestoStep * 0.05);
        bgImage.style.transform = `translateZ(${zPos}px) scale(1.1)`;
        bgImage.style.filter = `brightness(${brightness}) contrast(1.1)`;
    }

    if (manifestoStep === 0) {
    } else if (manifestoStep === 1) {
        zPhrases[0].classList.add('active');
    } else if (manifestoStep === 2) {
        zPhrases[0].classList.add('outgoing');
        zPhrases[1].classList.add('active');
    } else if (manifestoStep === 3) {
        zPhrases[0].classList.add('outgoing');
        zPhrases[1].classList.add('outgoing');
        zPhrases[2].classList.add('active');
    } else if (manifestoStep === 4) {
        zPhrases.forEach(p => p.classList.add('outgoing'));
        climaxLayer.classList.add('revealed');
    } else if (manifestoStep === 5) {
        zPhrases.forEach(p => p.classList.add('outgoing'));
        climaxLayer.classList.add('revealed');
    }
}

function resetManifesto() {
    manifestoStep = 0;
    zPhrases.forEach(p => p.className = 'z-phrase');
    climaxLayer.classList.remove('revealed');

    // Reset Background Parallax
    const bgImage = document.getElementById('manifestoBgImage');
    if (bgImage) {
        bgImage.style.transform = `translateZ(-500px) scale(1.1)`;
        bgImage.style.filter = `brightness(0.6) contrast(1.1)`;
    }
}


// Slide 05: The Weight of Chaos Logic (Discrete Steps)
let chaosStep = 0; // 0 to 7 (Title -> 1 -> 2 -> 3 -> 4 -> 5 -> Question -> Exit)
const totalChaosSteps = 7;

function initChaosVisuals() {
    // Initial State: Title Centered Big, Grid Hidden, Question Hidden
    gsap.set('.chaos-headline', { scale: 1.5, y: 0, opacity: 1 });
    gsap.set('.chaos-panel', { y: 50, opacity: 0 });
    // Question Init
    gsap.set('.chaos-climax', { autoAlpha: 0 }); // Use autoAlpha for visibility+opacity
    gsap.set('.q-line', { y: 30, opacity: 0, filter: 'blur(10px)' });
}

function updateChaosStep() {
    // Phase 1: Title to Top & Card 1
    if (chaosStep === 1) {
        gsap.to('.chaos-headline', { scale: 1, y: -20, duration: 0.8, ease: 'power2.inOut' });
        gsap.to('.chaos-panel:nth-child(1)', { y: 0, opacity: 1, duration: 0.6, ease: 'back.out(1.2)' });
    }
    // Phase 2: Card 2
    else if (chaosStep === 2) {
        gsap.to('.chaos-panel:nth-child(2)', { y: 0, opacity: 1, duration: 0.6, ease: 'back.out(1.2)' });
    }
    // Phase 3: Card 3
    else if (chaosStep === 3) {
        gsap.to('.chaos-panel:nth-child(3)', { y: 0, opacity: 1, duration: 0.6, ease: 'back.out(1.2)' });
    }
    // Phase 4: Card 4
    else if (chaosStep === 4) {
        gsap.to('.chaos-panel:nth-child(4)', { y: 0, opacity: 1, duration: 0.6, ease: 'back.out(1.2)' });
    }
    // Phase 5: Card 5 (Grid Complete)
    else if (chaosStep === 5) {
        gsap.to('.chaos-panel:nth-child(5)', { y: 0, opacity: 1, duration: 0.6, ease: 'back.out(1.2)' });
    }
    // Phase 6: Exit Grid/Title -> Reveal Question (Enhanced)
    else if (chaosStep === 6) {
        // 1. Clear Stage
        gsap.to(['.chaos-headline', '.chaos-panel'], {
            y: '100vh',
            opacity: 0,
            duration: 0.8,
            ease: 'power2.in',
            stagger: 0.05
        });

        // 2. Reveal Question Container
        gsap.to('.chaos-climax', { autoAlpha: 1, duration: 0.5, delay: 0.5 });

        // 3. Stagger Lines for "Thoughtful" Effect
        gsap.to('.q-line', {
            y: 0,
            opacity: 1,
            filter: 'blur(0px)',
            duration: 1.5,
            stagger: 0.8, // Slow reveal
            ease: 'power3.out',
            delay: 0.6
        });
    }
}

function regressChaosStep() {
    if (chaosStep === 6) {
        // Hide Question, Restore Grid/Title
        gsap.to('.chaos-climax', { autoAlpha: 0, duration: 0.5 });
        gsap.set('.q-line', { y: 30, opacity: 0, filter: 'blur(10px)' }); // Reset lines

        gsap.to(['.chaos-headline', '.chaos-panel'], { y: 0, opacity: 1, duration: 0.8, ease: 'power2.out', stagger: 0.05 });
    } else if (chaosStep > 0 && chaosStep <= 5) {
        // Hide specific card
        gsap.to(`.chaos-panel:nth-child(${chaosStep})`, { y: 50, opacity: 0, duration: 0.5 });

        // If going back to 0, restore title size
        if (chaosStep === 1) {
            gsap.to('.chaos-headline', { scale: 1.5, y: 0, duration: 0.8, ease: 'power2.inOut' });
        }
    }
}

// ===== CORE LOGIC END =====

// Bento Box Interactive Glow & Parallax Logic (Slide 6)
// Provides a premium Apple-like spotlight tracking effect on cards
const bentoCards = document.querySelectorAll('.bento-card');
bentoCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.setProperty('--mouse-x', `${x}px`);
        card.style.setProperty('--mouse-y', `${y}px`);
    });
});


// Global Navigation Overrides
window.nextSlide = function () {
    if (state.currentSlide === 3) { // Slide 04
        if (manifestoStep < totalManifestoSteps) {
            advanceManifestoStep();
        } else {
            // CINEMATIC EXIT: Slide 04 Climax -> Slide 05
            if (state.isAnimating) return; // Prevent double trigger
            state.isAnimating = true;

            const climaxLayer = document.querySelector('.climax-layer');
            if (climaxLayer) {
                climaxLayer.classList.add('exiting');

                // Wait for the exit animation to peak before changing the slide
                setTimeout(() => {
                    state.isAnimating = false; // RELEASE LOCK BEFORE CALLING NEXT
                    originalNextSlide();
                    initChaosVisuals();
                    chaosStep = 0;

                    // Cleanup classes after transition is done so it's fresh if user goes back
                    setTimeout(() => {
                        resetManifesto();
                        climaxLayer.classList.remove('exiting');
                    }, 1000);
                }, 600); // 600ms delay matches the dramatic part of the CSS exit
            } else {
                originalNextSlide();
                initChaosVisuals();
                chaosStep = 0;
            }
        }
    } else if (state.currentSlide === 4) { // Slide 05 (Chaos)
        if (chaosStep < totalChaosSteps - 1) {
            chaosStep++;
            updateChaosStep();
        } else {
            originalNextSlide(); // Go to Slide 06
        }
    } else if (state.currentSlide === 5) { // Slide 06 (Solution) - Now a static slide, just advance
        originalNextSlide();
    } else if (state.currentSlide === 6) { // Slide 07 (Anchor) - Batch Mode
        nextAnchorBatch();
    } else if (state.currentSlide === 7) { // Slide 08 (Timeline)
        nextTimelineNode();
    } else {
        if (state.currentSlide + 1 === 3) resetManifesto();
        if (state.currentSlide + 1 === 4) {
            chaosStep = 0;
            initChaosVisuals();
        }
        if (state.currentSlide + 1 === 6) {
            initAnchorVisuals();
        }
        if (state.currentSlide + 1 === 7) {
            initTimelineVisuals();
        }
        if (state.currentSlide + 1 === 8) {
            setTimeout(initCasesAnimations, 300);
        }
        if (state.currentSlide + 1 === 9) { // Slide 10 Investment
            initInvestmentVisuals();
            setTimeout(animateInvestmentEntry, 100);
        }
        if (state.currentSlide + 1 === 10) { // Slide 11 Bonus
            initBonusVisuals();
            setTimeout(animateBonusEntry, 100);
        }
        if (state.currentSlide + 1 === 11) { // Slide 12 Protagonist
            initProtagonistVisuals();
            setTimeout(animateProtagonistEntry, 100);
        }
        if (state.currentSlide + 1 === 12) { // Slide 13 Eleve Start
            initStartVisuals();
            setTimeout(animateStartEntry, 100);
        }
        originalNextSlide();
    }
};

window.prevSlide = function () {
    if (state.currentSlide === 5) { // Slide 06
        prevSolutionItem();
    } else if (state.currentSlide === 6) { // Slide 07
        prevAnchorBatch();
    } else if (state.currentSlide === 7) { // Slide 08 (Timeline)
        prevTimelineNode();
    } else if (state.currentSlide === 4) { // Slide 05
        if (chaosStep > 0) {
            regressChaosStep();
            chaosStep--;
        } else {
            originalPrevSlide();
        }
    } else if (state.currentSlide === 3) { // Slide 04
        if (manifestoStep > 0) {
            regressManifestoStep();
        } else {
            originalPrevSlide();
        }
    } else {
        originalPrevSlide();
    }
};

// Slide 07: Value Anchor Logic (Batch Mode)
const anchorItems = [
    { name: "AUDITORIA DE MÍDIA PAGA", price: 5000 },
    { name: "BENCHMARK", price: 5000 },
    { name: "PÁGINA DE VENDAS", price: 10000 },
    { name: "MAPA ESTRATÉGICO (12 MESES)", price: 20000 },
    { name: "ESTRUTURAÇÃO DE COMUNIDADE", price: 10000 },
    { name: "MARKETING DE INFLUENCER", price: 10000 },
    { name: "BRANDBOOK", price: 10000 },
    { name: "GUIA DE POSICIONAMENTO", price: 10000 },
    { name: "ARQUÉTIPO DE PERSONA", price: 5000 },
    { name: "AUDIOVISUAL (CINEMA PRESENCIAL)", price: 30000 },
    { name: "SOCIAL MEDIA EDITORIAL", price: 15000 },
    { name: "INFRAESTRUTURA WEB", price: 10000 },
    { name: "MANUAL DE COMUNICAÇÃO", price: 5000 },
    { name: "SUPORTE EXCLUSIVO WHATSAPP", price: 5000 }
];

let anchorBatch = 0; // 0 to 5
const batchSizes = [2, 3, 3, 3, 3]; // Items per batch
let currentAnchorTotal = 0;
let isAnchorLocked = true;

function initAnchorVisuals() {
    // Reset State
    anchorBatch = 0;
    currentAnchorTotal = 0;
    isAnchorLocked = true;

    const list = document.getElementById('statement-list');
    const totalEl = document.getElementById('statement-total');
    const strikeLine = document.querySelector('.red-strike');
    const finalMsg = document.getElementById('final-anchor-msg');

    if (list) list.innerHTML = '';
    if (totalEl) totalEl.innerText = 'R$ 0,00';
    if (strikeLine) gsap.set(strikeLine, { width: '0%' });
    if (finalMsg) gsap.set(finalMsg, { opacity: 0, y: 20 });

    // Show Prompt
    gsap.to('.anchor-prompt', { opacity: 1, duration: 0.5 });
}

function nextAnchorBatch() {
    if (anchorBatch >= batchSizes.length) {
        if (!isAnchorLocked) {
            originalNextSlide();
        }
        return;
    }

    // Get current batch items
    let startIndex = 0;
    for (let i = 0; i < anchorBatch; i++) startIndex += batchSizes[i];

    const count = batchSizes[anchorBatch];
    const batchItems = anchorItems.slice(startIndex, startIndex + count);

    const list = document.getElementById('statement-list');

    // Append Items
    batchItems.forEach((item, i) => {
        const row = document.createElement('div');
        row.className = 'statement-item';
        row.innerHTML = `
            <span class="name">${item.name}</span>
            <span class="price">${item.price.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</span>
        `;
        list.appendChild(row);

        // Animate Row
        gsap.to(row, {
            opacity: 1,
            y: 0,
            duration: 0.5,
            delay: i * 0.1,
            ease: 'power2.out'
        });

        // Update Total Math
        currentAnchorTotal += item.price;
    });

    // Animate Total Counter
    const batchSum = batchItems.reduce((a, b) => a + b.price, 0);
    const startVal = currentAnchorTotal - batchSum;

    const counterProxy = { val: startVal };
    gsap.to(counterProxy, {
        val: currentAnchorTotal,
        duration: 0.8,
        ease: 'power2.out',
        onUpdate: () => {
            document.getElementById('statement-total').innerText =
                counterProxy.val.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
        }
    });

    // Auto Scroll to bottom
    setTimeout(() => {
        list.scrollTo({ top: list.scrollHeight, behavior: 'smooth' });
    }, 100);

    anchorBatch++;

    // Check if Climax
    if (anchorBatch === batchSizes.length) {
        setTimeout(playAnchorClimax, 1000);
    }
}

function playAnchorClimax() {
    // Hide prompt
    gsap.to('.anchor-prompt', { opacity: 0, duration: 0.3 });

    // Strike Line
    gsap.to('.red-strike', { width: '120%', duration: 0.6, ease: 'power2.inOut' });

    // Reveal Message
    gsap.to('#final-anchor-msg', { opacity: 1, y: 0, duration: 0.8, delay: 0.3, ease: 'back.out(1.2)' });

    // Unlock Navigation
    isAnchorLocked = false;

    console.log("Slide 07 Unlocked. Press Down to continue.");
}

function prevAnchorBatch() {
    if (anchorBatch === 0) {
        originalPrevSlide();
    } else {
        originalPrevSlide();
    }
}

// Slide 08: Timeline Logic
let timelineStep = -1; // -1 = no nodes revealed yet, 0-5 = node indices
const totalTimelineNodes = 6;
const timelineNodes = document.querySelectorAll('.timeline-node');
const timelineLineProgress = document.querySelector('.timeline-line-progress');

function initTimelineVisuals() {
    timelineStep = -1;
    timelineNodes.forEach(node => {
        node.classList.remove('revealed', 'pulse', 'fading');
    });
    if (timelineLineProgress) {
        timelineLineProgress.style.width = '0%';
    }
}

function nextTimelineNode() {
    if (timelineStep < totalTimelineNodes - 1) {
        timelineStep++;
        updateTimelineVisuals();
    } else {
        // All nodes revealed, exit to next slide (Slide 09: Cases)
        timelineNodes.forEach(n => n.classList.add('fading'));
        setTimeout(() => {
            originalNextSlide();
            setTimeout(initCasesAnimations, 300);
        }, 300);
    }
}

function prevTimelineNode() {
    if (timelineStep >= 0) {
        // Hide current node
        timelineNodes[timelineStep].classList.remove('revealed', 'pulse');
        timelineStep--;
        updateTimelineProgress();
        // Update pulse on new last node
        if (timelineStep >= 0) {
            timelineNodes.forEach(n => n.classList.remove('pulse'));
            timelineNodes[timelineStep].classList.add('pulse');
        }
    } else {
        originalPrevSlide();
    }
}

function updateTimelineVisuals() {
    // Reveal current node
    const node = timelineNodes[timelineStep];
    if (node) {
        node.classList.add('revealed');
    }

    // Pulse only on latest node
    timelineNodes.forEach(n => n.classList.remove('pulse'));
    if (node) node.classList.add('pulse');

    // Update progress line
    updateTimelineProgress();
}

function updateTimelineProgress() {
    if (!timelineLineProgress) return;
    const progress = timelineStep < 0 ? 0 : ((timelineStep + 1) / totalTimelineNodes) * 100;
    timelineLineProgress.style.width = progress + '%';
}

// =========================================================
// Slide 09: Cases de Sucesso (Dossiê de Resultados) Logic
// =========================================================

function initCasesAnimations() {
    const header = document.querySelector('.cases-header');
    const cards = document.querySelectorAll('.dossier-card');
    const verdictBtn = document.getElementById('verdictBtn');

    if (!header || cards.length === 0) return;

    // Reset state
    const casesSlide = document.getElementById('casesSlide');
    if (casesSlide) casesSlide.classList.remove('active-verdict');

    // Headline entry
    gsap.fromTo('.cases-headline',
        { y: 60, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' }
    );

    // Sub entry
    gsap.fromTo('.cases-sub',
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, delay: 0.2, ease: 'power3.out' }
    );

    // Cards stagger entry
    cards.forEach((card, i) => {
        gsap.fromTo(card,
            { y: 80, opacity: 0, scale: 0.9 },
            {
                y: 0, opacity: 1, scale: 1,
                duration: 0.7,
                delay: 0.3 + (i * 0.1),
                ease: 'back.out(1.2)'
            }
        );
    });

    // Verdict button entry
    if (verdictBtn) {
        gsap.fromTo(verdictBtn,
            { y: 30, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.5, delay: 1.0, ease: 'power2.out' }
        );
    }
}

// Cases Slide: Event Delegation
(function initCasesInteraction() {
    const casesSlide = document.getElementById('casesSlide');
    if (!casesSlide) return;

    const modal = document.getElementById('proofModal');
    const modalContent = document.getElementById('proofModalContent');
    const modalTitle = document.getElementById('proofModalTitle');

    function openModal(src, title, type) {
        if (!modal || !modalContent) return;
        modalTitle.textContent = title || 'Evidência Confidencial';
        modalContent.innerHTML = '';

        if (type === 'video') {
            modalContent.innerHTML = `<video src="${src}" controls autoplay style="width:100%; height:100%; object-fit:contain;"></video>`;
        } else {
            modalContent.innerHTML = `<img src="${src}" style="width:100%; height:100%; object-fit:contain;">`;
        }

        modal.classList.add('active');
        modal.style.pointerEvents = 'all';
    }

    function closeModal() {
        if (!modal) return;
        modal.classList.remove('active');
        modal.style.pointerEvents = 'none';
        setTimeout(() => { if (modalContent) modalContent.innerHTML = ''; }, 300);
    }

    casesSlide.addEventListener('click', (e) => {
        // Verdict Button
        if (e.target.closest('#verdictBtn')) {
            const btnSpan = e.target.closest('#verdictBtn').querySelector('span');
            if (casesSlide.classList.contains('active-verdict')) {
                casesSlide.classList.remove('active-verdict');
                if (btnSpan) btnSpan.textContent = 'MOSTRAR VEREDITO';
            } else {
                casesSlide.classList.add('active-verdict');
                closeModal();
                if (btnSpan) btnSpan.textContent = 'VOLTAR ÀS PROVAS';
            }
            return;
        }

        // Close Modal Button
        if (e.target.closest('#proofCloseBtn')) {
            closeModal();
            return;
        }

        // Zoom Button
        if (e.target.closest('#proofZoomBtn')) {
            const img = modalContent.querySelector('img');
            if (img) window.open(img.src, '_blank');
            return;
        }

        // Card Click (Open Proof)
        const card = e.target.closest('.dossier-card');
        if (card) {
            const src = card.getAttribute('data-src');
            const title = card.getAttribute('data-title');
            const type = card.getAttribute('data-type');
            if (src) openModal(src, title, type);
        }
    });

    // ESC to close modal
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeModal();
    });
})();


// Call init on load
document.addEventListener('DOMContentLoaded', () => {
    initHeroVisuals();
    initAuthorityVisuals();
    initChaosVisuals();
    initSolutionScroll();
    initAnchorVisuals();
    initTimelineVisuals();
});




// Wheel Event
document.addEventListener('wheel', (e) => {
    if (state.currentSlide === 5) { // Slide 06
        e.preventDefault();
        if (checkDebounce()) {
            if (e.deltaY > 0) nextSolutionItem();
            else prevSolutionItem();
        }
    } else if (state.currentSlide === 4) { // Slide 05
        e.preventDefault();
        if (checkDebounce()) {
            if (e.deltaY > 0) window.nextSlide();
            else window.prevSlide();
        }
    } else if (state.currentSlide === 6) { // Slide 07
        e.preventDefault();
        if (checkDebounce()) {
            if (e.deltaY > 0) nextAnchorBatch();
            else prevAnchorBatch();
        }
    } else if (state.currentSlide === 7) { // Slide 08 (Timeline)
        e.preventDefault();
        if (checkDebounce()) {
            if (e.deltaY > 0) nextTimelineNode();
            else prevTimelineNode();
        }
    } else {
        // Standard Slide Navigation
        if (checkDebounce()) {
            if (e.deltaY > 0) window.nextSlide();
            else window.prevSlide();
        }
    }
}, { passive: false });

// Debounce Helper
let lastWheelTime = 0;
function checkDebounce() {
    const now = Date.now();
    if (now - lastWheelTime > 100) { // 100ms wait
        lastWheelTime = now;
        return true;
    }
    return false;
}

function resetChaos() {
    chaosStep = 0;
    initChaosVisuals();
}

// =========================================================
// Slide 13: Eleve Start (Industrial) Logic
// =========================================================

function initStartVisuals() {
    gsap.set('.start-headline', { y: -50, opacity: 0 });
    gsap.set('.start-sub', { opacity: 0, letterSpacing: '10px' });
    gsap.set('.start-card', { y: 100, opacity: 0, scale: 0.95 });
    gsap.set('.start-footer', { opacity: 0 });
}

function animateStartEntry() {
    // Industrial "Thud" Entry
    const tl = gsap.timeline();

    tl.to('.start-headline', { y: 0, opacity: 1, duration: 0.8, ease: 'power4.out' })
        .to('.start-sub', { opacity: 1, letterSpacing: '4px', duration: 1, ease: 'power2.out' }, '-=0.4')
        .to('.start-card', {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.6,
            ease: 'back.out(0.8)' // Heavy landing
        }, '-=0.6')
        .to('.start-footer', { opacity: 1, duration: 1, delay: 0.2 });
}


// =========================================================
// Slide 10: Investment Reveal Logic
// =========================================================

function initInvestmentVisuals() {
    gsap.set('.inv-headline', { opacity: 0, y: 30 });
    gsap.set('.inv-tag', { opacity: 0, y: 20 });
    gsap.set('.investment-card', { opacity: 0, y: 50, scale: 0.95 });
    gsap.set('.investment-cta', { opacity: 0 });

    // Reset Price
    const priceEl = document.getElementById('priceValue');
    if (priceEl) priceEl.textContent = '0,00';

    // Reset Button
    const btn = document.getElementById('dealBtn');
    const msg = document.getElementById('dealMsg');
    if (btn) {
        btn.style.pointerEvents = 'auto';
        gsap.set(btn, { opacity: 1, y: 0 });
        const btnText = btn.querySelector('.btn-text');
        const btnFill = btn.querySelector('.btn-fill');
        if (btnText) {
            btnText.textContent = 'VALIDAR OPORTUNIDADE';
            btnText.style.color = '#fff';
            gsap.set(btnText, { opacity: 1 });
        }
        if (btnFill) btnFill.style.transform = 'scaleX(0)';
    }
    if (msg) msg.classList.remove('visible');
}

function animateInvestmentEntry() {
    const tl = gsap.timeline();

    // 1. Headline
    tl.to('.inv-headline', { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' });

    // 2. Tags
    tl.to('.inv-tag', { opacity: 1, y: 0, duration: 0.5, stagger: 0.05, ease: 'back.out(1.2)' }, '-=0.4');

    // 3. Card Reveal
    tl.to('.investment-card', { opacity: 1, y: 0, scale: 1, duration: 1, ease: 'power2.out' }, '-=0.2');

    // 4. Price CountUp
    tl.add(() => {
        const priceEl = document.getElementById('priceValue');
        if (priceEl) {
            const start = { val: 0 };
            gsap.to(start, {
                val: 62500,
                duration: 2.5,
                ease: 'power2.out',
                onUpdate: () => {
                    priceEl.textContent = start.val.toLocaleString('pt-BR', { minimumFractionDigits: 2 });
                }
            });
        }
    }, '-=0.5');

    // 5. CTA
    tl.to('.investment-cta', { opacity: 1, duration: 0.8, delay: 0.5 });
}

function handleDealInteraction() {
    const btn = document.getElementById('dealBtn');
    const msg = document.getElementById('dealMsg');

    if (!btn) return;

    // Animate Button interaction
    const fill = btn.querySelector('.btn-fill');
    const text = btn.querySelector('.btn-text');

    // 1. Fill Button
    gsap.to(fill, { transform: 'scaleX(1)', duration: 0.6, ease: 'power2.inOut' });

    // 2. Change Text
    gsap.to(text, {
        opacity: 0, duration: 0.2, onComplete: () => {
            text.textContent = 'AGUARDANDO APROVAÇÃO...';
            text.style.color = '#000';
            gsap.to(text, { opacity: 1, duration: 0.2 });
        }
    });

    // 3. Simulate Loading/Processing
    setTimeout(() => {
        // 4. Final State
        gsap.to(btn, { opacity: 0, y: -20, duration: 0.5, pointerEvents: 'none' });

        if (msg) {
            msg.classList.add('visible');
            // GSAP Pulse on Message
            gsap.fromTo(msg, { scale: 0.8 }, { scale: 1.1, duration: 0.4, yoyo: true, repeat: 3 });
        }
    }, 2000);
}

// Add Event Listener for Button
document.addEventListener('click', (e) => {
    if (e.target.closest('#dealBtn')) {
        handleDealInteraction();
    }

    // Slide 11: Bonus Selection
    const bonusCard = e.target.closest('.bonus-card');
    if (bonusCard) {
        selectBonus(bonusCard);
    }

    // Slide 11: Bonus CTA
    if (e.target.closest('#bonusCta')) {
        handleBonusCta();
    }
});


// =========================================================
// Slide 11: Bonus Anchor Logic (Plan B)
// =========================================================

function initBonusVisuals() {
    gsap.set('.bonus-headline', { opacity: 0, scale: 0.8 });
    gsap.set('.bonus-sub', { opacity: 0, y: 20 });
    gsap.set('.bonus-card', { opacity: 0, y: 50, scale: 0.9 });
    gsap.set('.bonus-footer', { opacity: 0, y: 30 });

    // Reset selection
    document.querySelectorAll('.bonus-card').forEach(c => c.classList.remove('selected'));
    const cta = document.getElementById('bonusCta');
    if (cta) {
        cta.innerText = 'GARANTIR ESCOLHA';
        cta.style.background = '#ffd700';
        cta.style.color = '#000';
        cta.disabled = false;
    }
}

function animateBonusEntry() {
    const tl = gsap.timeline();

    // 1. Header
    tl.to('.bonus-headline', { opacity: 1, scale: 1, duration: 0.8, ease: 'back.out(1.2)' });
    tl.to('.bonus-sub', { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' }, '-=0.4');

    // 2. Cards
    tl.to('.bonus-card', {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power2.out'
    }, '-=0.2');

    // 3. Footer
    tl.to('.bonus-footer', { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' }, '-=0.2');
}

function selectBonus(card) {
    // Deselect others
    document.querySelectorAll('.bonus-card').forEach(c => c.classList.remove('selected'));

    // Select clicked
    card.classList.add('selected');

    // Slight pulse animation on selection
    gsap.fromTo(card, { scale: 0.95 }, { scale: 1.05, duration: 0.3, yoyo: true, repeat: 1 });
}

function handleBonusCta() {
    const selected = document.querySelector('.bonus-card.selected');
    const cta = document.getElementById('bonusCta');

    if (!selected) {
        // Warning shake if nothing selected
        gsap.to(cta, { x: 10, duration: 0.1, yoyo: true, repeat: 5 });
        return;
    }

    // Success animation
    cta.innerText = 'BÔNUS CONFIRMADO!';
    cta.style.background = '#4CAF50'; // Green
    cta.style.color = '#fff';
    cta.disabled = true;

    gsap.to(cta, { scale: 1.1, duration: 0.2, yoyo: true, repeat: 1 });

    // Confetti or visual cue could go here
    const bonusName = selected.getAttribute('data-bonus');
    console.log(`Bonus selected: ${bonusName}`);
}
// Slide 11 Logic (Bonus)
function initBonusVisuals() {
    gsap.set('.bonus-headline', { opacity: 0, scale: 0.9 });
    gsap.set('.bonus-sub', { opacity: 0, y: 20 });
    gsap.set('.bonus-card', { opacity: 0, y: 50, scale: 0.9 });
    gsap.set('.bonus-footer', { opacity: 0, y: 30 });
}

function animateBonusEntry() {
    const tl = gsap.timeline();

    tl.to('.bonus-headline', { opacity: 1, scale: 1, duration: 0.8, ease: 'back.out(1.7)' })
        .to('.bonus-sub', { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' }, '-=0.4')
        .to('.bonus-card', {
            opacity: 1, y: 0, scale: 1,
            duration: 0.6,
            stagger: 0.15,
            ease: 'back.out(1.2)'
        }, '-=0.2')
        .to('.bonus-footer', { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' }, '-=0.2');

    // Card Selection Logic
    const cards = document.querySelectorAll('.bonus-card');
    cards.forEach(card => {
        card.addEventListener('click', () => {
            // Deselect all
            cards.forEach(c => c.classList.remove('selected'));
            // Select clicked
            card.classList.add('selected');

            // Update Button Text Logic could go here (optional)
        });
    });
}


// =========================================================
// Slide 12: Valor Protagonista Logic
// =========================================================

function initProtagonistVisuals() {
    gsap.set('.protagonist-headline', { opacity: 0, y: 40, scale: 0.9 });
    gsap.set('.protagonist-narrative', { opacity: 0, y: 20 });
    gsap.set('.protagonist-card', { opacity: 0, y: 60, rotationX: 10 });
    gsap.set('.protagonist-footer', { opacity: 0 });
}

function animateProtagonistEntry() {
    const tl = gsap.timeline();

    tl.to('.protagonist-narrative', { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' })
        .to('.protagonist-headline', { opacity: 1, y: 0, scale: 1, duration: 0.8, ease: 'back.out(1.7)' }, '-=0.4')
        .to('.protagonist-card', {
            opacity: 1, y: 0, rotationX: 0,
            duration: 0.8,
            stagger: 0.2,
            ease: 'power3.out'
        }, '-=0.2')
        .to('.protagonist-footer', { opacity: 1, duration: 1 }, '-=0.2');
}

/* Ensure smooth scroll blocking/allowing if needed, mostly standard slide behavior */

// =========================================================
// Slide 01: Cinematic Hero Logic
// =========================================================

function initHeroVisuals() {
    // 1. Initial State (Set via CSS mostly, but ensure clean start)
    const hero = document.getElementById('hero');
    if (!hero) return;

    // 2. Mousemove Spotlight Effect
    hero.addEventListener('mousemove', (e) => {
        const rect = hero.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        // Update CSS Variables for Spotlight
        hero.style.setProperty('--spotlight-x', `${x}px`);
        hero.style.setProperty('--spotlight-y', `${y}px`);

        // Magnetic Pill Logic
        updateMagneticPill(e.clientX, e.clientY);
    });

    // 3. Magnetic Pill Reset on Leave
    hero.addEventListener('mouseleave', () => {
        const pill = document.querySelector('.scroll-indicator-pill');
        if (pill) {
            gsap.to(pill, { x: 0, y: 0, duration: 0.5, ease: 'elastic.out(1, 0.3)' });
        }
    });

    // 4. Entry Animation (Call immediately or on load)
    animateHeroEntry();
}

function animateHeroEntry() {
    // Ensure GSAP is loaded
    if (typeof gsap === 'undefined') return;

    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

    // Staggered Text Reveal (Masked)
    tl.to('.reveal-text', {
        y: '0%',
        opacity: 1,
        duration: 1.5,
        stagger: 0.2,
        delay: 0.5
    })
        // Subtitle Focus Fade
        .to('.hero-subtitle', {
            filter: 'blur(0px)',
            opacity: 1,
            y: 0,
            letterSpacing: '2px', // Restore to normal or slightly wide
            duration: 1.5
        }, '-=1.0')
        // Glass Accent Growth
        .to('.glass-accent', {
            height: '70%',
            duration: 2,
            ease: 'power2.inOut'
        }, '-=1.5')
        // Pill Floating Up
        .from('.scroll-indicator-pill', {
            y: 20,
            opacity: 0,
            duration: 1
        }, '-=1.0');
}

function updateMagneticPill(mouseX, mouseY) {
    const pill = document.querySelector('.scroll-indicator-pill');
    if (!pill) return;

    const rect = pill.getBoundingClientRect();
    const pillCenterX = rect.left + rect.width / 2;
    const pillCenterY = rect.top + rect.height / 2;

    const distanceX = mouseX - pillCenterX;
    const distanceY = mouseY - pillCenterY;
    const distance = Math.sqrt(distanceX * distanceX + distanceY * distanceY);

    // Magnetic Range (e.g., 150px)
    if (distance < 150) {
        const power = 0.3; // Strength of attraction
        gsap.to(pill, {
            x: distanceX * power,
            y: distanceY * power,
            duration: 0.5,
            ease: 'power2.out'
        });
    } else {
        gsap.to(pill, {
            x: 0,
            y: 0,
            duration: 0.5,
            ease: 'elastic.out(1, 0.3)' // Boing back
        });
    }
}

// =========================================================
// Slide 02: Theatrical Stage Logic (Vinicius & Team)
// =========================================================

let viniciusStageActive = true;

// --- Slide 2: Spatial Dashboard Logic ---

function initAuthorityVisuals() {
    // Static dashboard - no init needed
}

function animateAuthorityEntry() {
    // GSAP Entry Animation for Spatial 3.0 (Triad)
    const tl = gsap.timeline();

    // 1. Side Menu (Left)
    tl.fromTo('.spatial-side-menu',
        { opacity: 0, x: -50 },
        { opacity: 1, x: 0, duration: 1, ease: 'power3.out' }
    );

    // 2. Main Dashboard (Center)
    tl.fromTo('.spatial-dashboard',
        { scale: 0.95, opacity: 0, y: 30 },
        { scale: 1, opacity: 1, y: 0, duration: 1.2, ease: 'power4.out' },
        '-=0.8'
    );

    // 3. Side Card (Right)
    tl.fromTo('.spatial-side-card',
        { opacity: 0, x: 50 },
        { opacity: 1, x: 0, duration: 1, ease: 'power3.out' },
        '-=0.8'
    );

    // 4. Internal Dashboard Content
    tl.fromTo('.spatial-hero-card',
        { opacity: 0 }, { opacity: 1, duration: 0.8 }, '-=0.5'
    );
    tl.fromTo('.spatial-card',
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.6, stagger: 0.05, ease: 'back.out(1.2)' },
        '-=0.6'
    );
}

// Legacy functions removed (revealTeam, hideTeam, handleAuthorityKey - no longer needed)

// Team Videos (Spatial UI)
const spatialCards = document.querySelectorAll('.spatial-card');
spatialCards.forEach(card => {
    handleVideoHover(card, 'video'); // Reuse existing helper
});
