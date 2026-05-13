document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('address-form');
    const addressInput = document.getElementById('address');
    const mapContainer = document.getElementById('map-container');

    form.addEventListener('submit', (event) => {
        event.preventDefault();

        const streetAddress = addressInput.value.trim();

        if (streetAddress) {
            const fullAddress = `${streetAddress}, Welland, ON, Canada`;

            // Log to console for debugging
            console.log(`Address submitted: ${fullAddress}`);

            // Alert user that address was submitted (placeholder behavior)
            alert(`Address submitted:\n${fullAddress}\n\nMap will be centered here in future updates.`);

            // Optional: Update map placeholder text to show the entered address
            mapContainer.innerHTML = `<p>Map will display: <strong>${fullAddress}</strong></p>`;
        }
    });
});
