/* =========================================================
   OTP PAGE SCRIPT
   Replicates src/pages/Otp.jsx

   - useRef inputs            -> document.getElementById
   - moveNext(e, next)         -> auto-focus the next input
   - verifyOtp()                -> validate + alert + navigate("/")
   ========================================================= */

document.addEventListener("DOMContentLoaded", function () {

  var input1 = document.getElementById("otp1");
  var input2 = document.getElementById("otp2");
  var input3 = document.getElementById("otp3");
  var input4 = document.getElementById("otp4");
  var verifyBtn = document.getElementById("verifyBtn");

  function moveNext(e, next) {
    if (e.target.value.length === 1 && next) {
      next.focus();
    }
  }

  if (input1) {
    input1.addEventListener("input", function (e) {
      moveNext(e, input2);
    });
  }

  if (input2) {
    input2.addEventListener("input", function (e) {
      moveNext(e, input3);
    });
  }

  if (input3) {
    input3.addEventListener("input", function (e) {
      moveNext(e, input4);
    });
  }

  function verifyOtp() {
    var otp =
      input1.value +
      input2.value +
      input3.value +
      input4.value;

    if (otp.length === 4) {

      alert("OTP Verified Successfully");

      window.location.href = "index.html";

    } else {

      alert("Enter Complete OTP");

    }
  }

  if (verifyBtn) {
    verifyBtn.addEventListener("click", verifyOtp);
  }

});
