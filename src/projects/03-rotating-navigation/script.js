function main() {
  const navbarToggleButton = document.querySelector(
    "header .nav-toggle button",
  );
  const navbar = document.querySelector("header nav");
  const content = document.querySelector(".container .content");

  const handleToggleNavbar = () => {
    navbar.classList.toggle("active");
    navbarToggleButton.classList.toggle("active");
    content.classList.toggle("active");
  };

  navbarToggleButton.addEventListener("click", handleToggleNavbar);
}

main();
