## The Problem & Solution

**The Problem:** Many people have random ingredients in their fridge but don't know what to cook, leading to food waste and repetitive meal choices.

**The Solution:** **Mr. Cheffy** lets users enter the ingredients they currently have. Instead of a simple naive search, the backend calculates a **Weighted Match Score** and identifies **Missing Ingredients** to give practical, realistic cooking suggestions. When nothing in the database fits, **Create with AI** invents a new recipe from exactly what you have.

---

## Key Features

- **Create Recipes with AI:** Generates a brand-new recipe from your ingredients via [Groq](https://groq.com/), complete with a matching food photo from [Unsplash](https://unsplash.com/), cooking time, match score, and the extra ingredients you'll need.
- **Weighted Recipe Matching Algorithm:** Prioritizes recipes where key ingredients (e.g., proteins, carbs) carry higher significance than common seasonings.
- **Missing Ingredient Detection:** Clearly highlights which ingredients you still need to buy — for database recipes and AI recipes alike.
- **Full Recipe Catalog & Instant Search:** Browse all recipes by default or match your pantry with a single click. Your ingredient list is remembered between visits.
- **Admin Dashboard:** Session-based admin login with full recipe CRUD. Admins can also **save an AI-generated recipe** to the database after reviewing and editing it.

---

## Preview

<p align="center">
  <img src="./images/mr-cheffy/demo.gif" alt="Mr. Cheffy Demo Preview" width="850" />
</p>

<table>
  <tr>
    <td width="50%">
      <b>1. Add your ingredients</b><br/>
      <img src="./images/mr-cheffy/home.png" alt="Home page with ingredient list and the Find Recipe and Create with AI buttons" />
    </td>
    <td width="50%">
      <b>2. Find matching recipes</b><br/>
      <img src="./images/mr-cheffy/match-results.png" alt="Search results sorted by match score" />
    </td>
  </tr>
  <tr>
    <td width="50%">
      <b>3. Or create a new recipe with AI</b><br/>
      <img src="./images/mr-cheffy/ai-recipe.png" alt="AI-generated recipe card with photo, match score, ingredients and steps" />
    </td>
    <td width="50%">
      <b>4. Cook step by step</b><br/>
      <img src="./images/mr-cheffy/recipe-page.png" alt="Recipe detail page with match score, cooking time and ingredients" />
    </td>
  </tr>
</table>

### Admin Dashboard

<table>
  <tr>
    <td width="50%">
      <b>Admin login</b><br/>
      <img src="./images/mr-cheffy/admin-login.png" alt="Admin login page with email and password fields" />
    </td>
    <td width="50%">
      <b>Manage recipes (create, view, edit, delete)</b><br/>
      <img src="./images/mr-cheffy/admin-dashboard.png" alt="Admin dashboard listing recipes with View, Edit and Delete actions" />
    </td>
  </tr>
</table>

---

## More in the README

- [Architecture](https://github.com/Poonmeemana/Mr.cheffy#%EF%B8%8F-architecture): diagram of the React app, Express API, MongoDB and AI services, with the job of each layer and the request flows.
- [The matching algorithm](https://github.com/Poonmeemana/Mr.cheffy#the-matching-algorithm): how the weighted match score and missing ingredients are calculated.
- [How "Create with AI" works](https://github.com/Poonmeemana/Mr.cheffy#how-create-with-ai-works): from your ingredients to a checked recipe with a photo.
