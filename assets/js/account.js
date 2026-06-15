/* =========================================================
   ACCOUNT PAGE SCRIPT
   Replicates src/pages/Account.jsx

   - useNavigate("/otp") on CONTINUE button click -> redirect to otp.html
   ========================================================= */

document.addEventListener("DOMContentLoaded", function () {

  var continueBtn = document.getElementById("continueBtn");

  if (continueBtn) {
    continueBtn.addEventListener("click", function () {
      window.location.href = "otp.html";
    });
  }

});
