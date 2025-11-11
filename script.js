const images = document.querySelectorAll('.gallery img');
const popup = document.getElementById('art-popup');
const popupImg = document.getElementById('popup-img');
const popupTitle = document.getElementById('popup-title');
const closePopup = document.getElementById('close-popup');

images.forEach(img => {
  img.addEventListener('click', () => {
    popupImg.src = img.src;
    popupTitle.textContent = img.alt;
    popup.classList.remove('hidden');
  });
});
closePopup.onclick = () => {
  popup.classList.add('hidden');
}
