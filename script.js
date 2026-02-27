// --- Dragging Logic ---
const rdpWindow = document.getElementById('rdpWindow');
const dragHandle = document.getElementById('dragHandle');

let isDragging = false;
let currentX;
let currentY;
let initialX;
let initialY;
let xOffset = 0;
let yOffset = 0;

// Listen for mouse down on the header
dragHandle.addEventListener('mousedown', dragStart);
// Listen for mouse movement and release on the whole document
document.addEventListener('mousemove', drag);
document.addEventListener('mouseup', dragEnd);

function dragStart(e) {
    initialX = e.clientX - xOffset;
    initialY = e.clientY - yOffset;

    if (e.target === dragHandle || dragHandle.contains(e.target)) {
        isDragging = true;
    }
}

function drag(e) {
    if (isDragging) {
        e.preventDefault(); // Prevents text selection while dragging
        currentX = e.clientX - initialX;
        currentY = e.clientY - initialY;

        xOffset = currentX;
        yOffset = currentY;

        setTranslate(currentX, currentY, rdpWindow);
    }
}

function setTranslate(xPos, yPos, el) {
    // Uses CSS transform for super smooth movement
    el.style.transform = `translate3d(${xPos}px, ${yPos}px, 0)`;
}

function dragEnd(e) {
    initialX = currentX;
    initialY = currentY;
    isDragging = false;
}

// --- Connection Simulation ---
const connectBtn = document.getElementById('connectBtn');

connectBtn.addEventListener('click', () => {
    const ip = document.getElementById('ip').value;
    
    if(!ip) {
        // Shake animation could go here if empty
        alert("Please enter an IP address to connect.");
        return;
    }

    // Button animation
    const originalText = connectBtn.innerText;
    connectBtn.innerText = "Initializing connection...";
    connectBtn.style.opacity = "0.8";
    
    setTimeout(() => {
        alert(`Reality Check: The UI is ready! Now you need a backend Gateway to pass the data for ${ip} to your Windows machine.`);
        connectBtn.innerText = originalText;
        connectBtn.style.opacity = "1";
    }, 1500);
});