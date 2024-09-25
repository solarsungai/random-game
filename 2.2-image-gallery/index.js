const imagesContainer = document.querySelector('.images-container');
const inputField = document.querySelector('input');
const clearButton = document.querySelector('.clear-button');
let currentQuery = '';

async function getData(url) {
    const res = await fetch(url);
    const data = await res.json();
    return data.results;
}

function showData(images, count) {
    imagesContainer.innerHTML = '';
    images.slice(0, count).forEach(image => {
        const img = document.createElement("div");
        img.classList.add("gallery-img");
        img.style.backgroundImage = `url('${image.urls.regular}')`;
        imagesContainer.append(img);
    });
}

async function updateImages() {
    const screenWidth = window.innerWidth;
    let imageCount = 40;
    const query = currentQuery || 'september';
    const url30 = `https://api.unsplash.com/search/photos?query=${query}&client_id=SouHY7Uul-OxoMl3LL3c0NkxUtjIrKwf3tsGk1JaiVo&per_page=30`;
    const url10 = `https://api.unsplash.com/search/photos?query=${query}&client_id=SouHY7Uul-OxoMl3LL3c0NkxUtjIrKwf3tsGk1JaiVo&per_page=10`;

    if (screenWidth < 1570) {
        imageCount = 30;
        const images = await getData(url30);
        showData(images, imageCount);
    } else if (screenWidth < 1180) {
        imageCount = 20;
        const images = await getData(url30);
        showData(images, imageCount);
    } else if (screenWidth < 790) {
        imageCount = 10;
        const images = await getData(url10);
        showData(images, imageCount);
    }
    const images30 = await getData(url30);
    const images10 = await getData(url10);
    const allImages = images30.concat(images10);
    showData(allImages, imageCount);
}

async function updateAfterSearch(query) {
    currentQuery = query;
    await updateImages();
}


window.onload = inputField.focus();
window.addEventListener('load', updateImages);
window.addEventListener('resize', updateImages);

inputField.addEventListener('keydown', function(event) {
    if (event.key === 'Enter') {
        const query = inputField.value;
        updateAfterSearch (query)
    }
});

inputField.addEventListener('input', () => {
    if (inputField.value !== '') {
        clearButton.style.display = 'block';
    } else {
        clearButton.style.display = 'none';
    }
});

clearButton.addEventListener('click', () => {
    inputField.value = '';
    inputField.focus();
    clearButton.style.display = 'none';
});
