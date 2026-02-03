const openFormBtn = document.getElementById("open-form-btn");
const formSection = document.getElementById("contact-form-section");
const contactForm = document.getElementById("contact-form");
const cancelBtn = document.getElementById("cancel-btn");
const submitBtn = document.getElementById("submit-btn");
const formMessage = document.getElementById("form-message");

function showForm() {
  formSection.classList.remove("hidden");
  openFormBtn.classList.add("hidden");
}

function hideForm() {
  formSection.classList.add("hidden");
  openFormBtn.classList.remove("hidden");
  formMessage.classList.add("hidden");
  contactForm.reset();
}

function showMessage(text, type) {
  formMessage.textContent = text;
  formMessage.className = "form-message " + type;
  formMessage.classList.remove("hidden");
}

openFormBtn.addEventListener("click", showForm);
cancelBtn.addEventListener("click", hideForm);

contactForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const fd = new FormData(contactForm);
  const data = {
    name: fd.get("name").trim(),
    phone: fd.get("phone").trim(),
    email: fd.get("email").trim(),
  };

  submitBtn.disabled = true;
  formMessage.classList.add("hidden");

  try {
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    const result = await res.json();

    if (!res.ok) {
      showMessage(result.error || "제출에 실패했습니다.", "error");
      submitBtn.disabled = false;
      return;
    }

    showMessage("제출되었습니다. 감사합니다.", "success");
    contactForm.reset();
    submitBtn.disabled = false;
  } catch (err) {
    showMessage("네트워크 오류가 발생했습니다. 서버가 실행 중인지 확인해 주세요.", "error");
    submitBtn.disabled = false;
  }
});
