function main() {
  const sections = document.querySelectorAll(".container > div");

  sections.forEach((section) => {
    section.addEventListener("mouseenter", () => {
      section.classList.add("active");
    });
    section.addEventListener("mouseleave", () => {
      section.classList.remove("active");
    });
  });
}

main();
