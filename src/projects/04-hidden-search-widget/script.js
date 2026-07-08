function main() {
  const searchButton = document.querySelector(".container .searchbar svg");
  const input = document.querySelector(".container .searchbar input");

  searchButton.addEventListener("click", () => {
    input.classList.toggle("active");
    input.focus();
  });
}

main();
