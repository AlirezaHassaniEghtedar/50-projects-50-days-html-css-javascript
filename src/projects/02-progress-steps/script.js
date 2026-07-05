function main() {
  const dotSteps = document.querySelectorAll(".container .steps div");
  const lineSteps = document.querySelectorAll(".container .steps span");

  const prevButton = document.querySelector(".container .action-buttons .prev");
  const nextButton = document.querySelector(".container .action-buttons .next");

  let steps = 1;

  const handleDecreaseSteps = () => {
    if (steps > 1) {
      steps--;
      render();
    }
    console.log(steps);
  };

  const handleIncreaseSteps = () => {
    if (steps < dotSteps.length) {
      steps++;
      render();
    }
    console.log(steps);
  };

  prevButton.addEventListener("click", handleDecreaseSteps);
  nextButton.addEventListener("click", handleIncreaseSteps);

  const render = () => {
    dotSteps.forEach((x, index) => {
      if (index !== 0) {
        x.classList.remove("active");
      }
    });

    lineSteps.forEach((x) => {
      x.classList.remove("active");
    });

    for (let i = 0; i < steps - 1; i++) {
      lineSteps[i].classList.add("active");
    }
    for (let i = 0; i < steps; i++) {
      dotSteps[i].classList.add("active");
    }

    if (steps === 1) {
      prevButton.classList.add("de-active");
      prevButton.disabled = true;
    } else {
      prevButton.classList.remove("de-active");
      prevButton.disabled = false;
    }

    if (steps === dotSteps.length) {
      nextButton.classList.add("de-active");
      nextButton.disabled = true;
    } else {
      nextButton.classList.remove("de-active");
      nextButton.disabled = false;
    }
  };

  render();
}

main();
