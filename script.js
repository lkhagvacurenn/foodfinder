import {getData, searchMealsByName,getMealById} from './api.js';

const shuttleBtn = document.getElementById("shuffle-btn");
const foodContainer = document.getElementById("food-container");
const searchBox = document.getElementById("search-box");
const searchInput = document.getElementById("search-input");
const searchBtn = document.getElementById("search-btn");

//ingredients bolon measure niiluuleh function
function getIngredients(meal) {
  const items = [];
  for (let i = 1; i <= 20; i++) {
    const ingredient = meal[`strIngredient${i}`];
    const measure = meal[`strMeasure${i}`];
    if (ingredient) {
      items.push(`${ingredient} - ${(measure || '')}`);
    }
  }
  return items;
}

//rednder meal
function renderMeal(meal){
    const ingredients = getIngredients(meal).map(i => `<li class="ingredient">${i}</li>`).join('')

        foodContainer.innerHTML = `
        <h1>${meal.strMeal}</h1>
                <img src="${meal.strMealThumb}" alt="${meal.strMeal}" class="food-img">
                <h2>Ingredients</h2>
                <ul class="ingredients-container">
                        ${ingredients}  
                </ul>
                <p class="instructions">
                    ${meal.strInstructions}
                </p>
                <div class="single-meal-info">
                    <p>${meal.strCategory}</p>
                    <p>${meal.strArea}</p>
                </div>
        `
}

shuttleBtn.addEventListener("click", async function(){
    foodContainer.innerHTML = 'Loading...';
    try{
        const meal = await getData();
        if(!meal) {
            foodContainer.innerHTML = "No meal returned from API.";
            return;
        }
        renderMeal(meal);

    } catch (err){
        foodContainer.innerHTML = 'Error loading meal';
        console.error(err);
    }   
    
})


// search  result render
function renderMealImages(meals,query) {
  if (!meals || meals.length === 0) {
    foodContainer.innerHTML = `<p>No meals found.</p>`;
    return;
  }
  const mealCards = meals.map(meal => `
    <div class="meal-thumb" data-id="${meal.idMeal}">
      <img src="${meal.strMealThumb}" alt="${meal.strMeal}">
      <h3>${meal.strMeal}</h3>
    </div>
  `).join('');

  foodContainer.innerHTML = `
    <h2>Search results for ${query}</h2>
    <div id="meal-cards"> 
     ${mealCards}
    </div>

  `;
}
//list-ees delgerengui medeelel ruu navigate hiih
foodContainer.addEventListener('click', async (e) => {
  const thumb = e.target.closest('.meal-thumb');
  if (!thumb) return; // click was outside a thumbnail

  const id = thumb.dataset.id;
  console.log(id);
  if (!id) return;

  // optionally show loader while fetching full meal
  foodContainer.innerHTML = '<p>Loading full meal...</p>';

  const meal = await getMealById(id);
  if (!meal) {
    foodContainer.innerHTML = '<p>Failed to load meal details.</p>';
    return;
  }
  renderMeal(meal);
});

// helper: perform search
async function handleSearch() {
  const query = searchInput.value.trim();
  if (!query) {
    foodContainer.innerHTML = `<p>Please type something to search.</p>`;
    return;
  }

  foodContainer.innerHTML = `<p>Loading...</p>`;
  try {
    const meals = await searchMealsByName(query);
    renderMealImages(meals,query);
  } catch (err) {
    console.error(err);
    foodContainer.innerHTML = `<p>Error fetching meals.</p>`;
  }
}



//  When form submitted (Enter key)
searchBox.addEventListener('submit', (e) => {
  e.preventDefault();
  handleSearch();
});

//  When search button clicked
searchBtn.addEventListener('click', (e) => {
  e.preventDefault(); // prevent form submit reload
  handleSearch();
});




