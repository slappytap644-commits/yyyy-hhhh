const filters = document.querySelectorAll(".filters button");
const projects = document.querySelectorAll(".project");

filters.forEach(button => {
    button.addEventListener("click", () => {

        filters.forEach(item => {
            item.classList.remove("active");
        });

        button.classList.add("active");

        const category = button.dataset.filter;

        projects.forEach(project => {
            const show =
                category === "all" ||
                project.dataset.category === category;

            project.classList.toggle("hidden", !show);
        });
    });
});

const up = document.getElementById("up");

if (up) {
    window.addEventListener("scroll", () => {
        up.classList.toggle(
            "visible",
            window.scrollY > 300
        );
    });

    up.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}

const animatedElements = document.querySelectorAll(
    ".card, .stats div, .project"
);

if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
        entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("show");
                    observer.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.1
        }
    );

    animatedElements.forEach(element => {
        element.classList.add("reveal");
        observer.observe(element);
    });
}
const counters = document.querySelectorAll(".counter");

const counterObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (!entry.isIntersecting) return;

        const counter = entry.target;
        const target = Number(counter.dataset.target);
        const suffix = counter.dataset.suffix || "";
        const duration = 1800;
        const start = performance.now();

        function update(now) {
            const progress = Math.min(
                (now - start) / duration, 1
            );

            counter.textContent =
                Math.floor(target * progress) + suffix;

            if (progress < 1) {
                requestAnimationFrame(update);
            }
        }

        requestAnimationFrame(update);
        counterObserver.unobserve(counter);
    });
}, { threshold: 0.3 });

counters.forEach(counter => {
    counterObserver.observe(counter);
});
const calculator = document.getElementById("calculator");

if (calculator) {

    const calcService = document.getElementById("calcService");
    const calcComplex = document.getElementById("calcComplex");
    const calcUrgent = document.getElementById("calcUrgent");
    const calcExtras = document.querySelectorAll(".calc-extra");
    const calcTotal = document.getElementById("calcTotal");
    const calcOrder = document.getElementById("calcOrder");

    function calculateProject() {

        const base = Number(calcService.value);
        const complexity = Number(calcComplex.value);
        const urgency = Number(calcUrgent.value);

        let extras = 0;
        let extraNames = [];

        calcExtras.forEach(extra => {
            if (extra.checked) {
                extras += Number(extra.value);
                extraNames.push(
                    extra.parentElement.textContent.trim()
                );
            }
        });

        const total = Math.round(
            (base * complexity + extras) * urgency
        );

        calcTotal.textContent =
            total.toLocaleString("ru-RU") + " ₸";

        const serviceName =
            calcService.options[calcService.selectedIndex].text;

        const complexityName =
            calcComplex.options[calcComplex.selectedIndex].text;

        const urgencyName =
            calcUrgent.options[calcUrgent.selectedIndex].text;

        const message =
            "Здравствуйте! Хочу заказать проект CreativeStudio." +
            "\n\nУслуга: " + serviceName +
            "\nСложность: " + complexityName +
            "\nСрок: " + urgencyName +
            "\nДополнительно: " + (extraNames.join(", ") || "Нет") +
            "\nСтоимость: " + total.toLocaleString("ru-RU") + " ₸";

        calcOrder.href =
            "https://wa.me/77711438809?text=" +
            encodeURIComponent(message);
    }

    calculator.addEventListener("change", calculateProject);

    calculateProject();
}