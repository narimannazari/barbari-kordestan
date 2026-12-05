
(function () {
  emailjs.init({
    publicKey: "WGPdxQs3bFKXLRWI9"
  });
})();

const orderForm = document.getElementById("orderForm");
const formMessage = document.getElementById("formMessage");
const submitButton = document.getElementById("submitButton");

orderForm.addEventListener("submit", function (event) {
  event.preventDefault();

  submitButton.disabled = true;
  submitButton.textContent = "در حال ارسال...";
  formMessage.textContent = "";

  const templateParams = {
    name: document.getElementById("name").value,
    phone: document.getElementById("phone").value,
    origin: document.getElementById("origin").value,
    destination: document.getElementById("destination").value,
    cargo: document.getElementById("cargo").value,
    date: document.getElementById("date").value
  };

  emailjs.send(
    "service_m3f2l9t",
    "template_zpb4tjd",
    templateParams
  )
  .then(function(response) {
    formMessage.textContent = "سفارش شما با موفقیت ارسال شد.";
    formMessage.style.color = "green";
    orderForm.reset();
  })
  .catch(function(error) {
    console.error("EmailJS error:", error);
    formMessage.textContent = "ارسال سفارش انجام نشد. لطفاً دوباره تلاش کنید.";
    formMessage.style.color = "red";
  })
  .finally(function() {
    submitButton.disabled = false;
    submitButton.textContent = "ارسال سفارش";
  });
});

// اتصال اپلیکیشن به Service Worker
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("/service-worker.js")
      .then(() => {
        console.log("اپلیکیشن باربری کردستان آماده است");
      })
      .catch((error) => {
        console.error("خطا در فعال‌سازی:", error);
      });
  });
}

