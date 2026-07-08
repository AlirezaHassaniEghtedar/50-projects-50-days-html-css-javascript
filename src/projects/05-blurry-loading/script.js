window.onload = function () {
  const image = document.querySelector(".container img");
  const counterElement = document.querySelector(".container .counter");

  const initialBlur = window
    .getComputedStyle(image)
    .getPropertyValue("filter")
    .match(/\d+/g)[0];

  const steps = Number(initialBlur) / 100;

  let counter = 0;
  let currentBlurValue = Number(initialBlur);

  console.log(steps);

  setInterval(() => {
    if (counter < 100) {
      counterElement.innerText = `${++counter}%`;
      counterElement.style.opacity = `${100 - counter}%`;

      currentBlurValue -= steps;
      image.style.filter = `blur(${currentBlurValue}px)`;
    }
  }, 25);
};
