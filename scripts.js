document.addEventListener("DOMContentLoaded", function () {

    const dropdown = document.getElementById("weekFilter");
    const rows = document.querySelectorAll("#tableBody tr");

    function filterRows() {
        const selected = dropdown.value;

        rows.forEach(row => {
            const rowWeek = row.getAttribute("data-week");

            // DEBUG (you can remove later)
            console.log("Selected:", selected, "Row:", rowWeek);

            if (selected === rowWeek) {
                row.style.display = "";
            } else {
                row.style.display = "none";
            }
        });
    }

    // run when dropdown changes
    dropdown.addEventListener("change", filterRows);

    // default = Week 1
    dropdown.value = "week1";
    filterRows();
});

let images = [];
let currentIndex = 0;

function openModal(imageArray) {
    images = imageArray;
    currentIndex = 0;

    document.getElementById("docModal").style.display = "block";
    showImage();
}

function showImage() {
    const img = document.getElementById("modalImage");
    const indicator = document.getElementById("pageIndicator");

    img.src = images[currentIndex];
    indicator.textContent = (currentIndex + 1) + " / " + images.length;
}

function nextImage() {
    if (currentIndex < images.length - 1) {
        currentIndex++;
        showImage();
    }
}

function prevImage() {
    if (currentIndex > 0) {
        currentIndex--;
        showImage();
    }
}

function closeModal() {
    document.getElementById("docModal").style.display = "none";
}