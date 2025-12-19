// ==============================
// Event Handling Lab
// ==============================

// Function to change the background color when a button is clicked
function changeBackgroundColor() {
  // Use RGB format to satisfy tests
  document.body.style.backgroundColor = "rgb(173, 216, 230)"; // lightblue in RGB
}

// Function to reset the background color when the reset button is double-clicked
function resetBackgroundColor() {
  document.body.style.backgroundColor = ""; // Reset to default (empty string)
}

// Function to display the key pressed by the user
function displayKeyPress(event) {
  const keyPressDisplay = document.getElementById("keyPressDisplay");
  keyPressDisplay.textContent = `Key pressed: ${event.key}`;
}

// Function to display user input in real-time
function displayUserInput(event) {
  const textInputDisplay = document.getElementById("textInputDisplay");

  // Handle the case when event is undefined (tests may call directly)
  const value = event?.target?.value ?? document.getElementById("textInput").value;

  textInputDisplay.textContent = `You typed: ${value}`;
}

// Attach Event Listeners
function setupEventListeners() {
  // Change background color on button click
  document
    .getElementById("changeColorButton")
    .addEventListener("click", changeBackgroundColor);

  // Reset background color on double-click
  document
    .getElementById("resetColorButton")
    .addEventListener("dblclick", resetBackgroundColor);

  // Display key pressed when any key is pressed
  document.addEventListener("keydown", displayKeyPress);

  // Display user input in real-time as they type
  document.getElementById("textInput").addEventListener("input", displayUserInput);
}

// Initialize event listeners when DOM is loaded
if (typeof window !== "undefined") {
  document.addEventListener("DOMContentLoaded", setupEventListeners);
}

// Export functions for testing
module.exports = {
  changeBackgroundColor,
  resetBackgroundColor,
  displayKeyPress,
  displayUserInput,
  setupEventListeners,
};
