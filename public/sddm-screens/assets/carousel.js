const carousel = document.querySelector(".carousel");
const viewport = carousel.querySelector(".viewport");
const slides = Array.from(viewport.querySelectorAll(".slide"));
const controls = carousel.querySelector(".controls");
const dots = carousel.querySelector(".dots");
const autoplay = carousel.querySelector(".autoplay");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const interval = 10_000;

let current = 0;
let paused = reducedMotion.matches;
let timer;
let animations = [];
let pointer;
let suppressClick = false;

const buttons = slides.map((slide, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.setAttribute("aria-label", slide.querySelector("h2").textContent);
    button.setAttribute("aria-controls", slide.id);
    button.addEventListener("click", () => select(index));
    return dots.appendChild(button);
});

function schedule() {
    clearTimeout(timer);
    const focusWithinSlide = document.activeElement?.closest(".slide");
    if (!paused && !document.hidden && !focusWithinSlide) {
        timer = setTimeout(() => select(current + 1, 1), interval);
    }
}

function updateControls() {
    buttons.forEach((button, index) => {
        button.setAttribute("aria-current", index === current ? "true" : "false");
    });
    autoplay.textContent = paused ? autoplay.dataset.resume : autoplay.dataset.pause;
}

function select(index, direction = Math.sign(index - current)) {
    const next = (index + slides.length) % slides.length;
    if (next === current) {
        schedule();
        return;
    }

    animations.forEach(animation => animation.cancel());
    animations = [];
    const outgoing = slides[current];
    if (outgoing.contains(document.activeElement)) {
        viewport.focus({ preventScroll: true });
    }

    current = next;
    const incoming = slides[current];
    slides.forEach(slide => {
        slide.hidden = slide !== incoming && slide !== outgoing;
        slide.inert = slide !== incoming;
    });

    if (reducedMotion.matches || !incoming.animate) {
        outgoing.hidden = true;
    } else {
        const options = { duration: 560, easing: "cubic-bezier(.22, .61, .36, 1)", fill: "both" };
        const travel = 24 * direction;
        const exit = outgoing.animate([
            { transform: "translateX(0)", opacity: 1 },
            { transform: `translateX(${-travel}%)`, opacity: 0 },
        ], options);
        exit.onfinish = () => {
            if (outgoing !== slides[current]) {
                outgoing.hidden = true;
            }
        };
        animations = [
            exit,
            incoming.animate([
                { transform: `translateX(${travel}%)`, opacity: 0 },
                { transform: "translateX(0)", opacity: 1 },
            ], options),
        ];
    }

    updateControls();
    schedule();
}

carousel.addEventListener("keydown", event => {
    const direction = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
    if (direction === undefined || event.altKey || event.ctrlKey || event.metaKey) {
        return;
    }
    event.preventDefault();
    select(current + direction, direction);
});

viewport.addEventListener("pointerdown", event => {
    if (!event.isPrimary || event.button !== 0) {
        return;
    }
    suppressClick = false;
    pointer = { id: event.pointerId, x: event.clientX, y: event.clientY };
});
window.addEventListener("pointerup", event => {
    if (event.pointerId !== pointer?.id) {
        return;
    }
    const dx = event.clientX - pointer.x;
    const dy = event.clientY - pointer.y;
    pointer = undefined;
    if (Math.abs(dx) >= 40 && Math.abs(dx) > Math.abs(dy)) {
        suppressClick = true;
        const direction = -Math.sign(dx);
        select(current + direction, direction);
    }
});
window.addEventListener("pointercancel", event => {
    if (event.pointerId === pointer?.id) {
        pointer = undefined;
    }
});
viewport.addEventListener("click", event => {
    if (suppressClick && event.detail > 0) {
        event.preventDefault();
        suppressClick = false;
    }
}, true);

autoplay.addEventListener("click", () => {
    paused = !paused;
    updateControls();
    schedule();
});
viewport.addEventListener("focusin", schedule);
viewport.addEventListener("focusout", () => queueMicrotask(schedule));
document.addEventListener("visibilitychange", schedule);

controls.hidden = false;
updateControls();
schedule();
