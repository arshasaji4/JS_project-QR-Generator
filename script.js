const input = document.getElementById("qr-input");
const button = document.getElementById("generate-btn");
const qrBox = document.getElementById("qr-box");

button.addEventListener("click", () => {

    // Clear old QR code
    qrBox.innerHTML = "";

    // Input value
    const inputValue = input.value.trim();

    // Check empty input
    if (inputValue === "") {
        alert("Please enter text or URL");
        return;
    }

    // Generate QR Code
    new QRCode(qrBox, {
        text: inputValue,
    });

});