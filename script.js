const inputContainers = document.querySelectorAll(".input-container");
const nextBtns = document.querySelectorAll(".next");
const prevBtns = document.querySelectorAll(".prev");
const labels = document.querySelectorAll(".label");
const steps = document.querySelectorAll(".step");
const indicator = document.querySelector(".indicator");

let currentStep = 0;

nextBtns.forEach((btn) => {
  btn.addEventListener("click", handleNextStep);
});

function handleNextStep() {
  const currentInputs =
    inputContainers[currentStep].querySelectorAll("input, select");
  let allFilled = true;

  currentInputs.forEach((input) => {
    if (!input.value.trim()) {
      input.style.border = "1px solid red";
      allFilled = false;
    } else {
      input.style.border = "1px solid #ccc";
    }
  });

  if (allFilled) {
    if (currentStep < inputContainers.length - 1) {
      currentStep++;
      updateForm();
    } else {
      alert("Form Submitted Successfully!");
    }
  }
}

function updateForm() {
  // Show the correct form section
  inputContainers.forEach((container, index) => {
    container.classList.toggle("active", index === currentStep);
  });

}
