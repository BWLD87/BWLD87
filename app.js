let map;

// Global initMap function called by the Google Maps API script
window.initMap = function() {
    const wellandCoords = { lat: 42.9922, lng: -79.2483 };

    map = new google.maps.Map(document.getElementById("map-container"), {
        zoom: 13,
        center: wellandCoords,
        zoomControl: true,
    });
};

document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('address-form');
    const addressInput = document.getElementById('address');

    form.addEventListener('submit', (event) => {
        event.preventDefault();

        const streetAddress = addressInput.value.trim();

        if (streetAddress) {
            const fullAddress = `${streetAddress}, Welland, ON, Canada`;

            // Log to console for debugging
            console.log(`Address submitted: ${fullAddress}`);

            // Alert user that address was submitted (placeholder behavior)
            alert(`Address submitted:\n${fullAddress}\n\nMap will be centered here in future updates.`);
        }
    });
});
