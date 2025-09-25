const baseURL = "http://localhost:3000/characters";
const animalList = document.getElementById("animal-list");
const animalName = document.getElementById("animal-name");
const animalImage = document.getElementById("animal-image");
const animalVotes = document.getElementById("animal-votes");
const voteBtn = document.getElementById("vote-btn");
const resetBtn = document.getElementById("reset-btn");

let currentAnimal = null;

// Fetch and display all animal names
fetch(baseURL)
  .then(res => res.json())
  .then(data => {
    data.forEach(animal => {
      const li = document.createElement("li");
      li.textContent = animal.name;
      li.addEventListener("click", () => showAnimalDetails(animal));
      animalList.appendChild(li);
    });
  });

// Show selected animal details
function showAnimalDetails(animal) {
  currentAnimal = { ...animal }; // clone to avoid mutating original
  animalName.textContent = animal.name;
  animalImage.src = animal.image;
  animalVotes.textContent = animal.votes;
}

// Vote button
voteBtn.addEventListener("click", () => {
  if (currentAnimal) {
    currentAnimal.votes += 1;
    animalVotes.textContent = currentAnimal.votes;
  }
});

// Reset button
resetBtn.addEventListener("click", () => {
  if (currentAnimal) {
    currentAnimal.votes = 0;
    animalVotes.textContent = 0;
  }
});
