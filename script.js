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

  // Focus first input of active section
  const firstInput =
    inputContainers[currentStep].querySelector("input, select");
  if (firstInput) firstInput.focus();

  // Update step indicators
  steps.forEach((step, index) => {
    const span = step.querySelector("span");
    const icon = step.querySelector("i");

    if (index < currentStep) {
      step.classList.add("active");
      if (span) span.classList.remove("active");
      if (icon) icon.classList.add("active");
    } else {
      step.classList.remove("active");
      if (span) span.classList.add("active");
      if (icon) icon.classList.remove("active");
    }
  });

  // Update label states
  labels.forEach((label, index) => {
    label.classList.toggle("active", index < currentStep);
  });

  // Update progress bar
  const progress = (currentStep / (steps.length - 1)) * 100;
  indicator.style.width = `${progress}%`;
}
