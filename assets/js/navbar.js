/* =========================================================
   NAVBAR SCRIPT
   Replicates the behaviour of src/components/Navbar.jsx

   - useState(menuOpen) + setMenuOpen(!menuOpen)  -> classList.toggle("active")
   - useNavigate("/account") on the user icon click -> redirect to account.html
   ========================================================= */

document.addEventListener("DOMContentLoaded", function () {

  var menuIcon = document.getElementById("menuIcon");
  var navLinks = document.getElementById("navLinks");

  if (menuIcon && navLinks) {
    menuIcon.addEventListener("click", function () {
      navLinks.classList.toggle("active");
    });
  }

  var userIcon = document.getElementById("userIcon");

  if (userIcon) {
    userIcon.addEventListener("click", function () {
      window.location.href = "account.html";
    });
  }

});
