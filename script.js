/* ============================================================
   SCROLL ANIMATIONS & INTERACTIONS
   ============================================================ */

document.documentElement.classList.add('js-reveal');

// Intersection Observer for polished section and content reveals
const revealSelectors = [
    '.section',
    '.section-header',
    '.overview-card',
    '.problem-text',
    '.problem-visual',
    '.research-card',
    '.research-findings',
    '.process-step',
    '.game-case-study',
    '.game-intro',
    '.flow-step',
    '.ux-rationale',
    '.rationale-card',
    '.feature-card',
    '.logo-exploration-header',
    '.logo-exploration-copy',
    '.logo-option',
    '.solution-showcase',
    '.impact-card',
    '.metric-card',
    '.impact-visual',
].join(', ');

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.14,
    rootMargin: '0px 0px -70px 0px',
});

document.addEventListener('DOMContentLoaded', () => {
    const revealElements = document.querySelectorAll(revealSelectors);

    revealElements.forEach((element) => {
        const section = element.closest('.section, .cta-section');
        const siblings = section
            ? Array.from(section.querySelectorAll(revealSelectors)).filter((item) => item !== section)
            : [];
        const index = siblings.indexOf(element);
        const delay = index >= 0 ? Math.min(index * 90, 450) : 0;

        element.classList.add('reveal');
        element.style.setProperty('--reveal-delay', `${delay}ms`);
        revealObserver.observe(element);
    });

    setTimeout(() => {
        document.querySelectorAll('.reveal:not(.is-visible)').forEach((element) => {
            if (isElementInViewport(element)) {
                element.classList.add('is-visible');
            }
        });
    }, 600);

    initPrototypeSequences();

    alignStepRationales();
    window.addEventListener('resize', alignStepRationales);
});

/* ============================================================
   NAVBAR SCROLL EFFECT
   ============================================================ */

const navbar = document.querySelector('[data-navbar]');
let lastScrollY = 0;

const handleNavbarScroll = () => {
    const currentScrollY = window.scrollY;

    // Add shadow on scroll
    if (currentScrollY > 10) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    lastScrollY = currentScrollY;
};

window.addEventListener('scroll', handleNavbarScroll, { passive: true });

/* ============================================================
   SMOOTH SCROLL FOR NAV LINKS
   ============================================================ */

document.querySelectorAll('.nav-links a').forEach((link) => {
    link.addEventListener('click', (e) => {
        const href = link.getAttribute('href');

        // Only intercept internal links
        if (href.startsWith('#')) {
            e.preventDefault();

            const target = document.querySelector(href);
            if (target) {
                const offsetTop = target.offsetTop - 80; // Account for navbar height
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth',
                });
            }
        }
    });
});

/* ============================================================
   CARD INTERACTION ENHANCEMENTS
   ============================================================ */

// Add subtle interaction states to cards
document.querySelectorAll('.overview-card, .research-card, .feature-card').forEach((card) => {
    card.addEventListener('mouseenter', function () {
        this.style.transition = 'all 250ms ease-out';
    });

    card.addEventListener('mouseleave', function () {
        this.style.transition = 'all 250ms ease-out';
    });
});

/* ============================================================
   PERFORMANCE OPTIMIZATION
   ============================================================ */

// Debounce scroll events for better performance
function debounce(func, wait) {
    let timeout;
    return function (...args) {
        clearTimeout(timeout);
        timeout = setTimeout(() => func.apply(this, args), wait);
    };
}

// Lazy load placeholders (optional enhancement for future image assets)
if ('IntersectionObserver' in window) {
    const lazyElements = document.querySelectorAll('[data-placeholder]');

    const lazyObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                // Add any lazy-load behavior here in the future
                lazyObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    lazyElements.forEach((element) => {
        lazyObserver.observe(element);
    });
}

/* ============================================================
   ACCESSIBILITY ENHANCEMENTS
   ============================================================ */

// Add keyboard navigation support
document.addEventListener('keydown', (e) => {
    // Escape key to focus navbar (accessibility)
    if (e.key === 'Escape') {
        document.querySelector('.nav-logo').focus();
    }
});

// Ensure skip-to-content link works (add if needed in HTML)
const skipLink = document.querySelector('a.skip-to-main');
if (skipLink) {
    skipLink.addEventListener('click', (e) => {
        e.preventDefault();
        const mainContent = document.querySelector('main') || document.querySelector('.section');
        mainContent?.focus();
    });
}

/* ============================================================
   ANIMATION TIMING ADJUSTMENT
   ============================================================ */

// Reveal anything already near the top once assets are ready.
window.addEventListener('load', () => {
    document.querySelectorAll('.reveal').forEach((element) => {
        if (isElementInViewport(element)) {
            element.classList.add('is-visible');
        }
    });
    alignStepRationales();
});

/* ============================================================
   RESPONSIVE INTERACTIONS
   ============================================================ */

// Handle mobile-specific interactions
const isMobile = window.matchMedia('(max-width: 768px)').matches;

if (isMobile) {
    // Disable hover animations on mobile, use active states instead
    document.querySelectorAll('.nav-links a').forEach((link) => {
        link.addEventListener('click', () => {
            link.style.color = 'var(--pastel-blue)';
            setTimeout(() => {
                link.style.color = '';
            }, 300);
        });
    });
}

/* ============================================================
   PREFERRED MOTION DETECTION
   ============================================================ */

// Detect if user prefers reduced motion
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (prefersReducedMotion) {
    document.documentElement.style.scrollBehavior = 'auto';
    // All animations are disabled via CSS @media query
}

/* ============================================================
   UTILITY FUNCTIONS
   ============================================================ */

// Helper to check if element is in viewport
function isElementInViewport(el) {
    const rect = el.getBoundingClientRect();
    return (
        rect.top <= (window.innerHeight || document.documentElement.clientHeight) &&
        rect.bottom >= 0
    );
}

function isStepInFocus(el) {
    const rect = el.getBoundingClientRect();
    const viewportHeight = window.innerHeight || document.documentElement.clientHeight;

    return rect.top < viewportHeight * 0.78 && rect.bottom > viewportHeight * 0.22;
}

// Helper to add animation class with delay
function animateElement(element, delay = 0) {
    setTimeout(() => {
        element.classList.add('is-visible');
    }, delay);
}

let activePrototypeSequence = null;

function initPrototypeSequences() {
    const flows = Array.from(document.querySelectorAll('.game-flow'))
        .filter((flow) => flow.querySelector('.flow-step video, .flow-step img'));

    const controllers = flows.map(createPrototypeSequence);

    if (!controllers.length) {
        return;
    }

    if (!('IntersectionObserver' in window)) {
        controllers.forEach((controller) => controller.start());
        return;
    }

    const stableStartObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            const controller = entry.target.__prototypeController;

            if (!controller) {
                return;
            }

            if (entry.isIntersecting && entry.intersectionRatio >= 0.45) {
                controller.scheduleStart();
                return;
            }

            controller.cancelScheduledStart();
        });
    }, {
        threshold: [0, 0.45, 0.65],
        rootMargin: '-8% 0px -18% 0px',
    });

    const gameObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            const controller = entry.target.__prototypeController;

            if (!controller || entry.isIntersecting) {
                return;
            }

            controller.cancelScheduledStart();

            if (controller === activePrototypeSequence) {
                controller.stop();
                activePrototypeSequence = null;
            }
        });
    }, {
        threshold: 0,
        rootMargin: '0px 0px 0px 0px',
    });

    controllers.forEach((controller) => {
        controller.flow.__prototypeController = controller;
        controller.firstStep.__prototypeController = controller;
        controller.caseStudy.__prototypeController = controller;
        stableStartObserver.observe(controller.firstStep);
        gameObserver.observe(controller.caseStudy);
    });
}

function createPrototypeSequence(flow) {
    const steps = Array.from(flow.querySelectorAll('.flow-step'))
        .filter((step) => step.querySelector('video, img'))
        .sort((a, b) => {
            const aOrder = Number(a.dataset.sequence);
            const bOrder = Number(b.dataset.sequence);

            if (Number.isFinite(aOrder) && Number.isFinite(bOrder)) {
                return aOrder - bOrder;
            }

            return 0;
        });
    const mediaItems = steps.map((step) => step.querySelector('video, img'));
    const firstStep = steps[0];
    const caseStudy = flow.closest('.game-case-study') || flow;
    let activeIndex = 0;
    let imageTimer = null;
    let transitionTimer = null;
    let startDelayTimer = null;
    let pendingStepObserver = null;
    let isRunning = false;
    let hasCompleted = false;

    flow.classList.add('prototype-sequence');

    const resetVideoTime = (video) => {
        const reset = () => {
            try {
                video.currentTime = 0;
            } catch (error) {
                // Some browsers reject seeking before media metadata is ready.
            }
        };

        if (video.readyState > 0) {
            reset();
            return;
        }

        video.addEventListener('loadedmetadata', reset, { once: true });
    };

    const createReplayButton = (video) => {
        const screen = video.closest('.prototype-screen');

        if (!screen || screen.querySelector('.media-play-button')) {
            return;
        }

        const button = document.createElement('button');
        button.className = 'media-play-button';
        button.type = 'button';
        button.setAttribute('aria-label', 'Play prototype video');
        button.innerHTML = '<span aria-hidden="true"></span>';

        button.addEventListener('click', (event) => {
            event.preventDefault();
            event.stopPropagation();
            video.pause();
            resetVideoTime(video);
            video.play().catch(() => {
                // Leave the control visible if playback is blocked.
            });
        });

        screen.appendChild(button);
    };

    mediaItems.forEach((media) => {
        if (media.tagName === 'VIDEO') {
            media.loop = false;
            media.preload = 'auto';
            media.load();
            media.pause();
            resetVideoTime(media);
            createReplayButton(media);
        }
    });

    const clearTimers = () => {
        window.clearTimeout(imageTimer);
        window.clearTimeout(transitionTimer);
        window.clearTimeout(startDelayTimer);
        imageTimer = null;
        transitionTimer = null;
        startDelayTimer = null;

        if (pendingStepObserver) {
            pendingStepObserver.disconnect();
            pendingStepObserver = null;
        }
    };

    const clearStepState = () => {
        steps.forEach((step) => {
            step.classList.remove('is-active', 'is-connecting-next');
        });
    };

    const showReplayControls = () => {
        flow.classList.add('has-manual-playback');
    };

    const hideReplayControls = () => {
        flow.classList.remove('has-manual-playback');
    };

    const pauseAllVideos = () => {
        mediaItems.forEach((media) => {
            if (media.tagName === 'VIDEO') {
                media.pause();
                media.onended = null;
                media.ontimeupdate = null;
                media.onloadedmetadata = null;
            }
        });
    };

    const activate = (index) => {
        clearTimers();
        pauseAllVideos();
        clearStepState();

        activeIndex = index;
        const step = steps[activeIndex];
        const media = mediaItems[activeIndex];

        step.classList.add('is-active');

        if (media.tagName === 'VIDEO') {
            let hasAdvanced = false;
            const finishVideo = () => {
                if (hasAdvanced) {
                    return;
                }

                hasAdvanced = true;
                advance();
            };
            const scheduleFallback = () => {
                window.clearTimeout(imageTimer);

                if (Number.isFinite(media.duration) && media.duration > 0) {
                    imageTimer = window.setTimeout(finishVideo, (media.duration * 1000) + 250);
                    return;
                }

                imageTimer = window.setTimeout(finishVideo, 3200);
            };
            resetVideoTime(media);
            media.onended = finishVideo;
            media.ontimeupdate = () => {
                if (
                    Number.isFinite(media.duration) &&
                    media.duration > 0 &&
                    media.currentTime >= media.duration - 0.12
                ) {
                    finishVideo();
                }
            };
            media.onloadedmetadata = scheduleFallback;
            scheduleFallback();
            media.play().catch(() => {
                // Muted inline playback is allowed in most browsers; leave the active state if blocked.
                imageTimer = window.setTimeout(finishVideo, 2400);
            });
            return;
        }

        imageTimer = window.setTimeout(() => advance(), 2400);
    };

    const shouldWaitForStepView = (step) => {
        const sequence = Number(step.dataset.sequence);

        return Number.isFinite(sequence) && sequence >= 3 && !isStepInFocus(step);
    };

    const shouldAutoScrollToNextStep = (currentStep, nextStep) => {
        const currentSequence = Number(currentStep.dataset.sequence);
        const nextSequence = Number(nextStep.dataset.sequence);

        return (
            flow.classList.contains('game-02-flow') &&
            currentSequence === 2 &&
            nextSequence === 3 &&
            !isStepInFocus(nextStep)
        );
    };

    const scrollStepIntoView = (step) => {
        step.scrollIntoView({
            behavior: prefersReducedMotion ? 'auto' : 'smooth',
            block: 'center',
            inline: 'nearest',
        });
    };

    const waitForStepView = (step, callback) => {
        if (!('IntersectionObserver' in window)) {
            callback();
            return;
        }

        let hasActivated = false;
        const activateOnce = () => {
            if (hasActivated) {
                return;
            }

            hasActivated = true;
            pendingStepObserver?.disconnect();
            pendingStepObserver = null;
            window.clearTimeout(transitionTimer);
            transitionTimer = null;
            callback();
        };

        pendingStepObserver = new IntersectionObserver((entries) => {
            if (entries.some((entry) => entry.isIntersecting && entry.intersectionRatio >= 0.45)) {
                activateOnce();
            }
        }, {
            threshold: [0.45, 0.6],
            rootMargin: '-8% 0px -12% 0px',
        });

        pendingStepObserver.observe(step);

        transitionTimer = window.setTimeout(() => {
            if (isStepInFocus(step)) {
                activateOnce();
            }
        }, 1400);
    };

    const advance = () => {
        const currentStep = steps[activeIndex];
        const currentMedia = mediaItems[activeIndex];
        const nextIndex = activeIndex + 1;

        if (currentMedia.tagName === 'VIDEO') {
            currentMedia.pause();
            currentMedia.onended = null;
            currentMedia.ontimeupdate = null;
            currentMedia.onloadedmetadata = null;
        }

        if (pendingStepObserver) {
            pendingStepObserver.disconnect();
            pendingStepObserver = null;
        }

        if (nextIndex >= steps.length) {
            isRunning = false;
            hasCompleted = true;
            clearStepState();
            showReplayControls();
            return;
        }

        currentStep.classList.add('is-connecting-next');
        transitionTimer = window.setTimeout(() => {
            const nextStep = steps[nextIndex];
            const activateNext = () => {
                currentStep.classList.remove('is-active', 'is-connecting-next');
                activate(nextIndex);
            };

            if (shouldWaitForStepView(nextStep)) {
                currentStep.classList.remove('is-connecting-next');
                if (shouldAutoScrollToNextStep(currentStep, nextStep)) {
                    scrollStepIntoView(nextStep);
                }
                waitForStepView(nextStep, activateNext);
                return;
            }

            activateNext();
        }, 360);
    };

    const start = () => {
        if (activePrototypeSequence && activePrototypeSequence !== controller) {
            activePrototypeSequence.stop();
        }

        activePrototypeSequence = controller;

        if (isRunning || hasCompleted) {
            return;
        }

        isRunning = true;
        hideReplayControls();
        activate(0);
    };

    const scheduleStart = () => {
        if (isRunning || hasCompleted || startDelayTimer) {
            return;
        }

        startDelayTimer = window.setTimeout(() => {
            startDelayTimer = null;

            if (isStepInFocus(firstStep)) {
                start();
            }
        }, 1000);
    };

    const cancelScheduledStart = () => {
        window.clearTimeout(startDelayTimer);
        startDelayTimer = null;
    };

    const stop = () => {
        isRunning = false;
        clearTimers();
        pauseAllVideos();
        clearStepState();
        activeIndex = 0;

        mediaItems.forEach((media) => {
            if (media.tagName === 'VIDEO') {
                resetVideoTime(media);
            }
        });
    };

    const controller = {
        flow,
        firstStep,
        caseStudy,
        start,
        scheduleStart,
        cancelScheduledStart,
        stop,
    };

    return controller;
}

function alignStepRationales() {
    document.querySelectorAll('#features .game-case-study').forEach((caseStudy) => {
        const rationaleGrid = caseStudy.querySelector('.rationale-grid');

        if (!rationaleGrid) {
            return;
        }

        const cards = rationaleGrid.querySelectorAll('.rationale-card');

        rationaleGrid.classList.remove('is-step-aligned');
        cards.forEach((card) => {
            card.style.top = '';
        });
    });
}

console.log('Portfolio script loaded successfully');
