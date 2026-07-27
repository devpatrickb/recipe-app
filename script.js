const searchInput = document.querySelector("#searchInput");
const categoryButtons = document.querySelectorAll(".categories button");
const allCatecoriesBtn = document.querySelector("#allCatecoriesBtn");
const maincourseCategoryBtn = document.querySelector("#maincourseCategoryBtn");
const sweetCategoryBtn = document.querySelector("#sweetCategoryBtn");
const drinkCategoryBtn = document.querySelector("#drinkCategoryBtn");
const list = document.querySelector(".recipes");
const backBtn = document.querySelector("#backBtn");

const startpage = document.querySelector("#startpage");
const recipeScreen = document.querySelector("#recipescreen");

let recipes = [];
let currentCategory = "Alle";

fetch("recipes.json")
  .then((res) => res.json())
  .then((data) => {
    recipes = data;
    renderRecipes(recipes);
  });

function renderRecipes(recipes) {
  list.innerHTML = "";

  recipes.forEach((recipe) => {
    list.innerHTML += `
      <div class="card recipe-card" data-id="${recipe.id}">
        <div class="left">
          <img src="${recipe.image}">
        </div>

        <div class="right">
          <h3>${recipe.name}</h3>
          <div class="bottom">
            <span>${recipe.time} Minuten</span>
            <span>${recipe.persons} Personen</span>
          </div>
        </div>
      </div>
    `;
  });
}

function filterRecipes() {
  const search = searchInput.value.toLowerCase();

  const filtered = recipes.filter((recipe) => {
    const matchesSearch = recipe.name.toLowerCase().includes(search);

    const matchesCategory =
      currentCategory === "Alle" || recipe.category === currentCategory;

    return matchesSearch && matchesCategory;
  });

  renderRecipes(filtered);
}

function setActiveCategory(button) {
  categoryButtons.forEach((btn) => {
    btn.classList.remove("active");
  });

  button.classList.add("active");
}

function openRecipe(id) {
  const recipe = recipes.find((r) => r.id === id);

  document.querySelector("#recipeImage").src = recipe.image;
  document.querySelector("#recipeTitle").textContent = recipe.name;
  document.querySelector("#time").textContent = recipe.time;
  document.querySelector("#persons").textContent = recipe.persons;

  renderRecipeDetails(recipe);

  startpage.classList.remove("show");
  recipeScreen.style.display = "flex";

  setTimeout(() => {
    recipeScreen.classList.add("show");
    startpage.style.display = "none";
  }, 300);
}

function renderRecipeDetails(recipe) {
  const ingredients = document.querySelector(".ingredients");
  const preparation = document.querySelector(".preparation");

  ingredients.innerHTML = `
    <h3>Zutaten</h3>
    <ul>
      ${recipe.ingredients.map((item) => `<li>${item}</li>`).join("")}
    </ul>
  `;

  preparation.innerHTML = `
    <h3>Zubereitung</h3>
    <ol>
      ${recipe.preparation.map((step) => `<li>${step}</li>`).join("")}
    </ol>
  `;
}

allCatecoriesBtn.addEventListener("click", () => {
  currentCategory = "Alle";
  setActiveCategory(allCatecoriesBtn);
  filterRecipes();
});

maincourseCategoryBtn.addEventListener("click", () => {
  currentCategory = "Hauptgerichte";
  setActiveCategory(maincourseCategoryBtn);
  filterRecipes();
});

sweetCategoryBtn.addEventListener("click", () => {
  currentCategory = "Süßes";
  setActiveCategory(sweetCategoryBtn);
  filterRecipes();
});

drinkCategoryBtn.addEventListener("click", () => {
  currentCategory = "Getränke";
  setActiveCategory(drinkCategoryBtn);
  filterRecipes();
});

list.addEventListener("click", (e) => {
  const card = e.target.closest(".recipe-card");

  if (!card) return;

  openRecipe(Number(card.dataset.id));
});

backBtn.addEventListener("click", () => {
  recipeScreen.classList.remove("show");
  startpage.classList.add("show");

  setTimeout(() => {
    recipeScreen.style.display = "none";
    startpage.style.display = "flex";
  }, 300);
});

searchInput.addEventListener("input", filterRecipes);
