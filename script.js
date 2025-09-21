const f1Film = document.getElementById("f1-film");
const piratesFilm = document.querySelector(".pirates-film");
const toggleColors = {};

function changeColors(element, seed) {
  if (!toggleColors[element.id]) {
    element.style.backgroundColor = `#${seed}0080`;
    element.style.color = `#${seed}D700`;
    toggleColors[element.id] = true;
  } else {
    element.style.backgroundColor = "";
    element.style.color = "";
    toggleColors[element.id] = false;
  }
}

f1Film.addEventListener("click", function () {
  changeColors(f1Film, "00");
});

piratesFilm.addEventListener("click", function () {
  changeColors(piratesFilm, "D7");
});

const imgContainer = document.querySelector("a");
const img = document.querySelector("img");
const addBtn = document.getElementById("add-btn");
const increaseBtn = document.getElementById("increase-btn");
const decreaseBtn = document.getElementById("decrease-btn");
const deleteBtn = document.getElementById("delete-btn");

addBtn.addEventListener("click", () => {
  const newImg = img.cloneNode(true);
  imgContainer.appendChild(newImg);
});

increaseBtn.addEventListener("click", () => {
  const images = imgContainer.querySelectorAll("img");
  images.forEach((image) => {
    image.width = image.width + 50;
  });
});

decreaseBtn.addEventListener("click", () => {
  const images = imgContainer.querySelectorAll("img");
  images.forEach((image) => {
    if (image.width > 50) {
      image.width = image.width - 50;
    }
  });
});

deleteBtn.addEventListener("click", () => {
  const images = imgContainer.querySelectorAll("img");
  if (images.length > 0) {
    images[images.length - 1].remove();
  }
});
