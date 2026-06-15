/* =========================================================
   HOME PAGE SCRIPT
   Replicates the spinWheel() function from src/pages/Home.jsx
   ========================================================= */

document.addEventListener("DOMContentLoaded", function () {

  var spinBtn = document.getElementById("spinBtn");

  function spinWheel() {
    var wheel = document.querySelector(".wheel");

    var randomDegree = Math.floor(3000 + Math.random() * 2000);

    wheel.style.transform = "rotate(" + randomDegree + "deg)";
  }

  if (spinBtn) {
    spinBtn.addEventListener("click", spinWheel);
  }

});
