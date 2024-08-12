import React, { useEffect, useState } from 'react';
import '../styles/BreakfastPage.css';

function BreakfastPage() {
    const [breakfastRecipes, setBreakfastRecipes] = useState([]);
    const [selectedRecipe, setSelectedRecipe] = useState(null); 

    useEffect(() => {
        fetchBreakfastRecipes();
    }, []);

    const fetchBreakfastRecipes = async () => {
        try {
            const response = await fetch(
                'https://api.spoonacular.com/recipes/complexSearch?type=breakfast&number=30&apiKey=9dbf7f00d54a4cf4a0567989e32485ca'
            );
            const data = await response.json();
            console.log("Breakfast Recipes API Response:", data);

            if (data.results && Array.isArray(data.results)) {
                const enrichedRecipes = data.results.map(recipe => ({
                    ...recipe,
                    rating: Math.round((Math.random() * 4 + 1) * 10) / 10,
                    readyInMinutes: recipe.readyInMinutes || Math.round(Math.random() * 60)
                }));
                setBreakfastRecipes(enrichedRecipes);
            } else {
                console.error("No breakfast recipes available:", data);
                setBreakfastRecipes([]);
            }
        } catch (error) {
            console.error("Error fetching breakfast recipes:", error);
            setBreakfastRecipes([]);
        }
    };

    const fetchRecipeDetails = async (id) => {
        try {
            const response = await fetch(
                `https://api.spoonacular.com/recipes/${id}/information?apiKey=9dbf7f00d54a4cf4a0567989e32485ca`
            );
            const data = await response.json();
            console.log("Selected Recipe Details:", data);

            let instructions = "";

            if (data.instructions) {
                instructions = data.instructions;
            } else if (data.analyzedInstructions && data.analyzedInstructions.length > 0) {
                instructions = data.analyzedInstructions[0].steps.map(step => step.step).join(" ");
            }

            console.log("Instructions found:", instructions); 

           
            setSelectedRecipe({
                ...data,
                instructions: instructions || "No instructions available for this recipe."
            });
        } catch (error) {
            console.error("Error fetching recipe details:", error);
        }
    };


    const handleRecipeClick = (id) => {
        fetchRecipeDetails(id);
    };

    return (
        <div className="breakfast-page-container">
            <h1>Breakfast Recipes</h1>
            <div className="breakfast-recipes-grid">
                {breakfastRecipes.length > 0 ? (
                    breakfastRecipes.map((recipe) => (
                        <div key={recipe.id} className="recipe-item" onClick={() => handleRecipeClick(recipe.id)}>
                            <img src={recipe.image} alt={recipe.title} className="recipe-image" />
                            <p>{recipe.title}</p>
                            <div className="recipe-info">
                                <span className="recipe-rating">⭐ {recipe.rating} / 5</span>
                                <span className="recipe-cook-time">⏱ {recipe.readyInMinutes} min</span>
                            </div>
                        </div>
                    ))
                ) : (
                    <p>No breakfast recipes available.</p>
                )}
            </div>

            {selectedRecipe && (
                <div className="recipe-details">
                    <h2>{selectedRecipe.title}</h2>
                    <img src={selectedRecipe.image} alt={selectedRecipe.title} />
                    <p><strong>Servings:</strong> {selectedRecipe.servings}</p>
                    <p><strong>Cooking Time:</strong> {selectedRecipe.readyInMinutes} minutes</p>
                    <p><strong>Price per Serving:</strong> ${selectedRecipe.pricePerServing.toFixed(2)}</p>
                    <h3>Ingredients:</h3>
                    <ul>
                        {selectedRecipe.extendedIngredients.map((ingredient) => (
                                 <li key={ingredient.id}>{ingredient.original}</li>
                                 ))}
                             </ul>
                             <h3>Instructions:</h3>
                             <p>{selectedRecipe.instructions}</p>
                         </div>
                     )}
                 </div>
             );
         }
export default BreakfastPage;
