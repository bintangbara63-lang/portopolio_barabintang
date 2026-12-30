// ================================
// JAVASCRIPT PORTFOLIO ADITYABARA
// ================================


// 1. SIMPAN DAN TERAPKAN TEMA TERANG/GELAP

const themeButtons = document.querySelectorAll('[data-theme-toggle]');

const savedTheme = localStorage.getItem('portfolio-theme');

if (savedTheme === 'dark' || savedTheme === 'light') {
    document.documentElement.setAttribute('data-bs-theme', savedTheme);
}

function updateThemeButton(theme) {

    const isDark = theme === 'dark';

    themeButtons.forEach((button) => {

        button.setAttribute(
            'aria-label',
            isDark ? 'Beralih ke mode terang' : 'Beralih ke mode gelap'
        );

        button.setAttribute(
            'title',
            isDark ? 'Beralih ke mode terang' : 'Beralih ke mode gelap'
        );

        button.querySelector('.icon-moon')
            ?.classList.toggle('d-none', isDark);

        button.querySelector('.icon-sun')
            ?.classList.toggle('d-none', !isDark);

    });
}

updateThemeButton(
    document.documentElement.getAttribute('data-bs-theme') || 'light'
);

themeButtons.forEach((button) => {

    button.addEventListener('click', () => {

        const currentTheme =
            document.documentElement.getAttribute('data-bs-theme') || 'light';

        const newTheme =
            currentTheme === 'dark' ? 'light' : 'dark';

        document.documentElement.setAttribute(
            'data-bs-theme',
            newTheme
        );

        localStorage.setItem('portfolio-theme', newTheme);

        updateThemeButton(newTheme);

    });

});


// 2. TUTUP MENU NAVIGASI DI HP SETELAH DIKLIK

const navDrawer = document.getElementById('navbarNav');

const navToggler = document.querySelector('.navbar-toggler');

document.querySelectorAll('#navbarNav .nav-link').forEach((link) => {

    link.addEventListener('click', () => {

        if (
            navDrawer?.classList.contains('show') &&
            navToggler
        ) {
            navToggler.click();
        }

    });

});


// 3. MENU AKTIF SESUAI BAGIAN HALAMAN

const sections = document.querySelectorAll('main section[id]');

const navLinks = document.querySelectorAll('.navbar .nav-link');

function setActiveNav(activeId) {

    navLinks.forEach((link) => {

        const isActive =
            link.getAttribute('href') === `#${activeId}`;

        link.classList.toggle('active', isActive);

        link.classList.toggle(
            'fg-primary',
            isActive
        );

        link.classList.toggle(
            'bg-subtle-primary',
            isActive
        );

        link.classList.toggle(
            'fw-semibold',
            isActive
        );

        link.classList.toggle(
            'fw-medium',
            !isActive
        );

        if (isActive) {

            link.setAttribute('aria-current', 'page');

        } else {

            link.removeAttribute('aria-current');

        }

    });

}

if (sections.length > 0 && navLinks.length > 0) {

    navLinks.forEach((link) => {

        link.addEventListener('click', () => {

            const targetId =
                link.getAttribute('href')?.slice(1);

            if (targetId) {
                setActiveNav(targetId);
            }

        });

    });

    if ('IntersectionObserver' in window) {

        const navObserver = new IntersectionObserver(

            (entries) => {

                entries.forEach((entry) => {

                    if (entry.isIntersecting) {

                        setActiveNav(entry.target.id);

                    }

                });

            },

            {
                rootMargin: '-25% 0px -55% 0px'
            }

        );

        sections.forEach((section) => {
            navObserver.observe(section);
        });

    }

}


// 4. FORM KONTAK

const contactForm = document.getElementById('contactForm');

const formFeedback = document.getElementById('formFeedback');

if (contactForm && formFeedback) {

    contactForm.addEventListener('submit', (event) => {

        event.preventDefault();

        if (!contactForm.checkValidity()) {

            contactForm.reportValidity();

            return;

        }

        const nama =
            document.getElementById('name').value.trim();

        formFeedback.textContent =
            `Terima kasih, ${nama}! Formulir berhasil diisi. Fitur ini masih berupa demo dan belum mengirim pesan ke email.`;

        formFeedback.classList.remove('d-none');

        contactForm.reset();

    });

}