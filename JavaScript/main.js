var sliderImages = Array.from(
  document.querySelectorAll(".slider-container img")
);

// Get Length Of Slides
var slidesCount = sliderImages.length;

// Choose a random image
let currentSlide = Math.ceil(Math.random() * slidesCount);

// Set Current Slide

// Slide Num
var sliderNumber = document.getElementById("slider-number");

// Prev And next
const prev = document.getElementById("prev");
const next = document.getElementById("next");

next.addEventListener("click", function () {
  nextSlide();
});
prev.addEventListener("click", function () {
  prevSlide();
});

// Create The Main ul Element
var ulElement = document.createElement("ul");
ulElement.setAttribute("id", "pagination-ul");

for (let i = 1; i <= slidesCount; i++) {
  var liElement = document.createElement("li");
  liElement.setAttribute("data-index", i);
  liElement.appendChild(document.createTextNode(i));
  ulElement.appendChild(liElement);
}

const indicators = document.getElementById("indicators");
indicators.appendChild(ulElement);

let ul = document.getElementById("pagination-ul");
let everyLi = Array.from(document.querySelectorAll("#pagination-ul li"));
// Make function click on num

for (let i = 0; i < everyLi.length; i++) {
  everyLi[i].onclick = function () {
    currentSlide = parseInt(this.getAttribute("data-index"));
    checker();
  };
}

function nextSlide() {
  currentSlide++;
  checker();
}

function prevSlide() {
  currentSlide--;
  checker();
}

// Checker Function

checker();
function checker() {
  normalizeSlide();

  sliderNumber.textContent = `slide #` + currentSlide;

  removeAllActive();

  let randomImg = sliderImages[currentSlide - 1];
  randomImg.classList.add("active");
  ulElement.children[currentSlide - 1].classList.add("active");
}

function removeAllActive() {
  sliderImages.forEach(function (img) {
    img.classList.remove("active");
  });

  everyLi.forEach(function (li) {
    li.classList.remove("active");
  });
}

function normalizeSlide() {
  // Two ways to fix a random number arriving at 0 and 6
  // First way
  if (currentSlide === 0) {
    currentSlide = slidesCount;
  } else if (currentSlide > slidesCount) {
    currentSlide = 1;
  }

  // second way
  // Add And Remove disabled from prev
  //   if (currentSlide === 1) {
  //     prev.classList.add("disabled");
  //   } else {
  //     prev.classList.remove("disabled");
  //   }

  // Add And Remove disabled from next

  //   if (currentSlide === slidesCount) {
  //     next.classList.add("disabled");
  //   } else {
  //     next.classList.remove("disabled");
  //   }
}
