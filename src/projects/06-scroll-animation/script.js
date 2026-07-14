function main() {
  const boxes = document.querySelectorAll(".container .boxes .box");

  const handleScrollAnimation = () => {
    const triggerLine = (window.innerHeight / 5) * 4;

    boxes.forEach((box) => {
      const boxTop = box.getBoundingClientRect().top;

      if (boxTop < triggerLine) {
        box.classList.add("show");
      } else {
        box.classList.remove("show");
      }
    });
  };

  document.addEventListener("scroll", handleScrollAnimation);
  handleScrollAnimation();
}

main();
