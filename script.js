// AOS - Animate On Scroll
AOS.init({
    duration: 900,
    once: true,
    offset: 120
});

// Lightbox2 Settings
lightbox.option({
    resizeDuration: 300,
    wrapAround: true,
    fadeDuration: 300
});

// Chart.js - Travel Budget Chart
const budgetChart = document.getElementById('budgetChart');

new Chart(budgetChart, {
    type: 'doughnut',
    data: {
        labels: ['Flights', 'Hotel', 'Food', 'Transport', 'Activities'],
        datasets: [{
            label: 'Estimated Budget',
            data: [900, 1200, 500, 250, 450],
            borderWidth: 2
        }]
    },
    options: {
        responsive: true,
        plugins: {
            legend: {
                position: 'bottom'
            },
            title: {
                display: true,
                text: 'Estimated Japan Trip Budget in CAD'
            }
        }
    }
});

// Leaflet.js - Interactive Map
const map = L.map('travelMap').setView([36.2048, 138.2529], 5);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap contributors'
}).addTo(map);

const destinations = [
    {
        name: 'Tokyo',
        coords: [35.6762, 139.6503],
        description: 'Modern city, shopping, food, fashion, and nightlife.'
    },
    {
        name: 'Kyoto',
        coords: [35.0116, 135.7681],
        description: 'Temples, shrines, bamboo forests, and traditional streets.'
    },
    {
        name: 'Osaka',
        coords: [34.6937, 135.5023],
        description: 'Street food, entertainment, shopping, and city life.'
    },
    {
        name: 'Mount Fuji',
        coords: [35.3606, 138.7274],
        description: 'Iconic mountain, nature views, and peaceful scenery.'
    }
];

destinations.forEach(destination => {
    L.marker(destination.coords)
        .addTo(map)
        .bindPopup(`<strong>${destination.name}</strong><br>${destination.description}`);
});