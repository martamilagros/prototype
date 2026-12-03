//const filmButton = document.querySelector(
//  ".film-card button"
//);
//filmButton.addEventListener("click", function () {
//  filmButton.textContent = "Added";
//});
const filmButtons = document.querySelectorAll(
  ".film-card button"
);

filmButtons.forEach(function (filmButton) {
  filmButton.addEventListener("click", function () {
   filmButton.textContent = "Added";

   const filmCard = filmButton.closest(".film-card");
   filmCard.classList.toggle("film-card--selected");

   
  });
});



