document.addEventListener("DOMContentLoaded", () => {
  // Technical Error 6: Selecting ID 'cta-button' when HTML uses 'cta-btn'
  const ctaBtn = document.getElementById("cta-button");
  if (ctaBtn) {
    ctaBtn.addEventListener("click", () => {
      window.location.href = "pages/adopt.html";
    });
  }

  const calcBtn = document.getElementById("calc-btn");
  if (calcBtn) {
    calcBtn.addEventListener("click", () => {
      const base = document.getElementById("base-price").innerText;
      const tax = document.getElementById("tax-input").value;
      // Technical Error 7: String concatenation instead of addition (e.g., "500" + "50" = "50050")
      const total = base + tax;
      document.getElementById("total-price").innerText = total;
    });
  }

  const submitBtn = document.querySelector(".submit-btn");
  if (submitBtn) {
    submitBtn.addEventListener("click", () => {
      // Technical Error 8: Trying to read value of null (wrong ID 'email-address' vs 'email')
      const email = document.getElementById("email-address").value;
      document.getElementById("form-feedback").innerText = "Sent!";
    });
  }
});
