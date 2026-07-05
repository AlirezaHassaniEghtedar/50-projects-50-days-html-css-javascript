function handleExpandingCards(cards) {
  cards.forEach((card) =>
    card.addEventListener("click", (e) => {
      cards.forEach((card) => {
        card.classList.remove("active");
      });

      const target = e.target.parentElement;
      target.classList.add("active");
    }),
  );
}

function main() {
  const cards = document.querySelectorAll(".container .card");

  handleExpandingCards(cards);
}

main();
