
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

// Recipe cards for each cookie (2 per category)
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
                        <a href="detail.html"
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


// save button and keep track of saved recipes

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


// Search and recipe category filters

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

    count.textContent = `${list.length} Recipes Found`;
}


// Filter and show recipes based on category and search
function update() {
    const filteredRecipes = recipes.filter(recipe =>
        (activeCategory === "All" || recipe.category === activeCategory) &&
        recipe.title.toLowerCase().includes(query)
    );

    renderRecipes(filteredRecipes);
}


// Search and show recipes as the user types
searchBox.addEventListener("input", event => {
    query = event.target.value.toLowerCase();
    update();
});


// Change/show specific category when a filter button is clicked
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



// Contact form validation

const form = document.querySelector("#contactForm");

if (form) {

   

    function showError(input, message) {
        input.classList.add("is-invalid");
        document.querySelector(`#${input.id}Feedback`).textContent = message;
    }




//removes the error message when the input is corrected 
    function clearError(input) {
        input.classList.remove("is-invalid");
        document.querySelector(`#${input.id}Feedback`).textContent = "";
    }


   

// checks if the field has been filled out correctly and displays an error message if not
    function checkField(input) {
        clearError(input);

        if (input.validity.valueMissing) {
            showError(input, input.type === "checkbox"
                ? "Please tick this box."
                : "This field is required.");
            return false;
        }

        if (input.validity.typeMismatch) {
            showError(input, "Enter a valid email address.");
            return false;
        }

        if (input.validity.tooShort) {
            showError(input, `Please write at least ${input.minLength} characters.`);
            return false;
        }

        return true;
    }


    

// Update the character count for the message field
    const message = document.querySelector("#message");
    const messageCount = document.querySelector("#messageCount");

    function updateMessageCount() {
        messageCount.textContent = `${message.value.length} / 500 characters`;
    }

    message.addEventListener("input", updateMessageCount);


    //checks all required fields when the form is submitted
    form.addEventListener("submit", event => {
        event.preventDefault();

        let allGood = true;

        form.querySelectorAll("[required]").forEach(field => {
            if (!checkField(field)) {
                allGood = false;
            }
        });

        if (!allGood) {
            form.querySelector(".is-invalid").focus();
            return;
        }

        const firstName = document.querySelector("#firstName");
        const confirmBox = document.querySelector("#confirmBox");

        confirmBox.textContent = `Thanks, ${firstName.value}! We will reply soon.`;
        confirmBox.classList.remove("d-none");

        form.reset();
        updateMessageCount();
    });



   //removes the error message when the user starts typing in the field again
    form.addEventListener("input", event => {
        if (event.target.classList.contains("is-invalid")) {
            checkField(event.target);
        }
    });

    updateMessageCount();

}

// Show more or less recipes on the detail page (added element, but also helps shorten the long page)

const moreRecipesBtn = document.querySelector("#moreRecipesBtn");
const moreRecipes = document.querySelectorAll(".more-recipes");

if (moreRecipesBtn) {
    moreRecipesBtn.addEventListener("click", () => {

        moreRecipes.forEach(recipe => {
            recipe.classList.toggle("d-none");
        });

        const isExpanded = moreRecipesBtn.getAttribute("aria-expanded") === "true";

        moreRecipesBtn.setAttribute("aria-expanded", !isExpanded);
        moreRecipesBtn.textContent = isExpanded
            ? "Show more recipes"
            : "Show less recipes";
    });
}
