function updateTime() {
    const now = new Date();
    const options = { weekday: 'long', month: 'short', day: 'numeric' };
    const dateStr = now.toLocaleDateString('en-US', options);
    const timeStr = now.toLocaleTimeString('en-US', { hour12: true });

    const timeElement = document.getElementById('current-time');
    const dateElement = document.getElementById('current-date');

    if (timeElement) timeElement.textContent = timeStr;
    if (dateElement) dateElement.textContent = dateStr;
}

function highlightActiveNav() {
    const page = document.body.dataset.page || '';

    document.querySelectorAll('.nav-link').forEach(link => {
        const linkPage = link.dataset.section || '';
        const isActive = linkPage === page || link.href === window.location.href;
        link.classList.toggle('active', isActive);
    });
}

function filterSchedule() {
    const routeFilter = document.getElementById('routeFilter')?.value.toLowerCase() || '';
    const destinationFilter = document.getElementById('destinationFilter')?.value || '';
    const timeFilter = document.getElementById('timeFilter')?.value || '';

    const tableBody = document.getElementById('scheduleTableBody');
    if (!tableBody) return;

    const rows = tableBody.querySelectorAll('tr');

    rows.forEach(row => {
        const route = row.cells[0]?.textContent.toLowerCase() || '';
        const destination = row.cells[1]?.textContent || '';
        const time = row.cells[2]?.textContent || '';

        let show = true;
        if (routeFilter && !route.includes(routeFilter)) show = false;
        if (destinationFilter && !destination.includes(destinationFilter)) show = false;
        if (timeFilter && !time.includes(timeFilter)) show = false;

        row.style.display = show ? '' : 'none';
    });
}

function animateCards() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'fadeInUp 0.6s ease forwards';
            }
        });
    }, observerOptions);

    document.querySelectorAll('.stat-card, .service-card, .fare-card, .route-card').forEach(card => {
        observer.observe(card);
    });
}

function setupBusTypeFiltering() {
    const busTypeTabs = document.querySelectorAll('.bus-type-tab');
    const page = document.body.dataset.page;

    busTypeTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            const busType = this.dataset.busType;

            // Update active tab
            busTypeTabs.forEach(t => t.classList.remove('active'));
            this.classList.add('active');

            // Filter content based on page
            if (page === 'schedules') {
                filterScheduleRows(busType);
            } else if (page === 'fares') {
                filterFareCards(busType);
            } else if (page === 'routes') {
                filterRouteCards(busType);
            }
        });
    });

    // Filter content for the initially active tab on page load
    const activeTab = document.querySelector('.bus-type-tab.active');
    if (activeTab) {
        const busType = activeTab.dataset.busType;
        if (page === 'schedules') {
            filterScheduleRows(busType);
        } else if (page === 'fares') {
            filterFareCards(busType);
        } else if (page === 'routes') {
            filterRouteCards(busType);
        }
    }
}

function filterScheduleRows(busType) {
    const rows = document.querySelectorAll('#scheduleTableBody tr');
    rows.forEach(row => {
        const rowBusType = row.dataset.busType;
        if (busType === 'all' || rowBusType === busType) {
            row.style.display = '';
        } else {
            row.style.display = 'none';
        }
    });
}

function filterFareCards(busType) {
    const cards = document.querySelectorAll('.fare-card');
    cards.forEach(card => {
        const cardBusType = card.dataset.busType;
        if (busType === 'all' || cardBusType === busType) {
            card.style.display = '';
        } else {
            card.style.display = 'none';
        }
    });
}

function filterRouteCards(busType) {
    const cards = document.querySelectorAll('.route-card');
    cards.forEach(card => {
        const cardBusType = card.dataset.busType;
        if (busType === 'all' || cardBusType === busType) {
            card.style.display = '';
        } else {
            card.style.display = 'none';
        }
    });
}

document.addEventListener('DOMContentLoaded', function() {
    updateTime();
    setInterval(updateTime, 1000);
    highlightActiveNav();
    animateCards();
    setupBusTypeFiltering();

    const routeFilter = document.getElementById('routeFilter');
    if (routeFilter) {
        document.getElementById('routeFilter')?.addEventListener('input', filterSchedule);
        document.getElementById('destinationFilter')?.addEventListener('change', filterSchedule);
        document.getElementById('timeFilter')?.addEventListener('change', filterSchedule);
    }
});

function navigateToSection(sectionId, event) {
    if (event) event.preventDefault();
    const sectionMap = {
        home: 'home.html',
        schedules: 'schedules.html',
        fares: 'fares.html',
        terminal: 'terminal.html',
        routes: 'routes.html'
    };

    const url = sectionMap[sectionId];
    if (url) {
        window.location.href = url;
    }
}
