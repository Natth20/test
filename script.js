document.addEventListener("DOMContentLoaded", function () {
  const faqItems = document.querySelectorAll(".faq-item");

  faqItems.forEach((item) => {
    const question = item.querySelector(".faq-question");

    question.addEventListener("click", () => {
      // Close all other items
      faqItems.forEach((otherItem) => {
        if (otherItem !== item && otherItem.classList.contains("active")) {
          otherItem.classList.remove("active");
        }
      });

      // Toggle current item
      item.classList.toggle("active");
    });
  });
});

document.addEventListener("DOMContentLoaded", function () {
  // Initialize animations
  AOS.init({
    duration: 800,
    easing: "ease-in-out",
    once: true,
  });

  // Form submission
  const contactForm = document.getElementById("contactForm");

  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const submitBtn = this.querySelector(".submit-btn");
    submitBtn.innerHTML = "<span>جاري الإرسال...</span>";
    submitBtn.disabled = true;

    // Simulate form submission
    setTimeout(() => {
      submitBtn.innerHTML =
        '<span>تم الإرسال بنجاح!</span> <i class="fas fa-check"></i>';

      // Reset form after 3 seconds
      setTimeout(() => {
        contactForm.reset();
        submitBtn.innerHTML =
          '<span>إرسال الرسالة</span> <i class="fas fa-paper-plane"></i>';
        submitBtn.disabled = false;

        // Reset labels
        document
          .querySelectorAll(".form-group input, .form-group textarea")
          .forEach((input) => {
            if (input.value === "") {
              input.nextElementSibling.style.top = "10px";
              input.nextElementSibling.style.fontSize = "1rem";
              input.nextElementSibling.style.color = "#a0aec0";
            }
          });
      }, 3000);
    }, 1500);
  });

  // Auto adjust textarea height
  const textarea = document.getElementById("message");
  textarea.addEventListener("input", function () {
    this.style.height = "auto";
    this.style.height = this.scrollHeight + "px";
  });
});
