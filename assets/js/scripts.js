// JavaScript to handle popup behavior

// Get the modal
const modal = document.getElementById("offer-modal");

// Get the close button
const closeBtn = document.querySelector(".close-btn");

// Open the modal automatically after 2 seconds when the page loads
window.onload = function() {
    setTimeout(() => {
        // Only display the popup if it hasn't been shown before
        if (!sessionStorage.getItem('popupShown')) {
            modal.style.display = "block";
            sessionStorage.setItem('popupShown', 'true'); // Mark popup as shown
        }
    }, 2000);
};

// Close the modal when the user clicks on the close button
closeBtn.onclick = function() {
    modal.style.display = "none";
};

// Close the modal when the user clicks outside of the modal
window.onclick = function(event) {
    if (event.target === modal) {
        modal.style.display = "none";
    }
};
