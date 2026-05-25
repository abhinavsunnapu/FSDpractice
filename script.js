// Wait for the HTML document to fully load before running the script
document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Hero Button Interaction (Alert)
    const heroBtn = document.getElementById('hero-btn');
    
    heroBtn.addEventListener('click', () => {
        alert('Navigating to the "Add Product" form... \n(This is a placeholder for the actual form!)');
    });

    // 2. Product Card Buttons Interaction (Dynamic Content Change & Alert)
    // Select all buttons with the class 'btn-action'
    const actionButtons = document.querySelectorAll('.btn-action');

    // Loop through each button to add a click event
    actionButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Find the closest 'h3' element within the same card to get the product name
            const productCard = this.closest('.product-card');
            const productName = productCard.querySelector('h3').innerText;

            // Display an alert message
            alert(`Fetching detailed dashboard metrics for: ${productName}`);

            // Dynamically change the button text and color to show it was clicked
            const originalText = this.innerText;
            this.innerText = '✓ Loading...';
            this.style.backgroundColor = '#50e3c2';
            this.style.color = '#ffffff';

            // Reset the button back to normal after 2 seconds
            setTimeout(() => {
                this.innerText = originalText;
                this.style.backgroundColor = ''; // Reverts to CSS default
                this.style.color = '';
            }, 2000);
        });
    });
});