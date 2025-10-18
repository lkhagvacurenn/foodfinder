const   BASE = "https://www.themealdb.com/api/json/v1/1";
export async function getData() {
  try {
    const response = await fetch(`${BASE}/random.php`);
    if (!response.ok) {
      throw new Error(`Response status: ${response.status}`);
    }
    const result = await response.json();
    const meal = result.meals[0];
    console.log(result);
    return meal;
  } catch (error) {
    console.error(error.message);
  }
};
export async function searchMealsByName(query) {
  const res = await fetch(`${BASE}/search.php?s=${encodeURIComponent(query)}`);
  if (!res.ok) throw new Error(`Status ${res.status}`);
  const data = await res.json();
  return data.meals || []; // return array of meals or empty array
}
export async function getMealById(id) {
  try {
    const res = await fetch(`${BASE}/lookup.php?i=${encodeURIComponent(id)}`);
    if (!res.ok) throw new Error(`Status ${res.status}`);
    const data = await res.json();
    return (data.meals && data.meals[0]) || null;
  } catch (err) {
    console.error('getMealById error', err);
    return null;
  }
}


