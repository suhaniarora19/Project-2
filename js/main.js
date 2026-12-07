
const recipeList = document.querySelector("#recipeList");
const count = document.querySelector("#count");
const savedCount = document.querySelector("#savedCount");

const savedIds = [];


// Dark & Light Mode
const themeBtn = document.querySelector("#themeBtn");

if (themeBtn) {
    themeBtn.addEventListener("click", () => {
        const root = document.documentElement;
        const goDark = root.getAttribute("data-bs-theme") !== "dark";

        root.setAttribute("data-bs-theme", goDark ? "dark" : "light");
        themeBtn.textContent = goDark ? "Light mode" : "Dark mode";
        themeBtn.setAttribute("aria-pressed", goDark);
    });
}

if (recipeList) {

// Add recipe cards
function cardHTML(recipe) {
    const isSaved = savedIds.includes(recipe.id);

    return `
        <div class="col-12 md:col-6 lg:col-4">
            <div class="card h-100">

                <img src="${recipe.image}"
                     alt="${recipe.title}"
                     class="card-img-top recipe-image">

                <div class="card-body d-flex flex-column">

                    <p>${recipe.category}</p>

                    <h3 class="card-title">${recipe.title}</h3>

                    <p class="card-text">${recipe.description}</p>

                    <p>Prep time: ${recipe.prepTime}</p>
                    <p>Difficulty: ${recipe.difficulty}</p>

                    <div class="d-flex gap-2 mt-auto">
                        <a href="detail.html?id=${recipe.id}"
                           class="btn-subtle theme-secondary">
                            Details
                        </a>

                        <button type="button"
                                class="btn-solid theme-primary save-btn ${isSaved ? "is-saved" : ""}"
                                data-id="${recipe.id}"
                                aria-pressed="${isSaved}">
                            ${isSaved ? "Saved" : "Save"}
                        </button>
                    </div>

                </div>
            </div>
        </div>
    `;
}


// Add save button and keep track of saved recipes

recipeList.addEventListener("click", event => {
    const btn = event.target.closest(".save-btn");

    if (!btn) return;

    const id = Number(btn.dataset.id);
    const isSaved = btn.classList.toggle("is-saved");

    btn.textContent = isSaved ? "Saved" : "Save";
    btn.setAttribute("aria-pressed", isSaved);

    if (isSaved) {
        savedIds.push(id);
    } else {
        savedIds.splice(savedIds.indexOf(id), 1);
    }

    savedCount.textContent = savedIds.length;
});


// Add search and recipe category filters

let activeCategory = "All";
let query = "";

const searchBox = document.querySelector("#searchBox");


// Display the filtered recipes
function renderRecipes(list) {
    if (list.length === 0) {
        recipeList.innerHTML = "<p>No recipes match your search.</p>";
    } else {
        recipeList.innerHTML = list.map(cardHTML).join("");
    }

    count.textContent = `${list.length} recipes found`;
}


// Filter recipes based on category and search
function update() {
    const filteredRecipes = recipes.filter(recipe =>
        (activeCategory === "All" || recipe.category === activeCategory) &&
        recipe.title.toLowerCase().includes(query)
    );

    renderRecipes(filteredRecipes);
}


// Search as the user types
searchBox.addEventListener("input", event => {
    query = event.target.value.toLowerCase();
    update();
});


// Change category when a filter button is clicked
document.querySelectorAll(".filter-btn").forEach(btn => {
    btn.addEventListener("click", () => {
        activeCategory = btn.dataset.category;

        document.querySelectorAll(".filter-btn").forEach(b => {
            const isActive = b === btn;
            b.classList.toggle("is-active", isActive);
            b.setAttribute("aria-pressed", isActive);
        });

        update();
    });
});


// Display all recipes when the page loads
update();
}