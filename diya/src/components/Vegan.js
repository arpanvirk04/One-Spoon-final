import React, { useEffect, useState } from 'react';
import '../styles/VeganPage.css'; 

function Vegan() {
    const [veganRecipes, setVeganRecipes] = useState([]);

    useEffect(() => {
        fetchVeganRecipes();
    }, []);

    const fetchVeganRecipes = async () => {
        try {
            const response = await fetch(
                'https://api.spoonacular.com/recipes/complexSearch?diet=vegan&number=30&apiKey=c3418deeb33c420aad49d713d7b6a85f'

            );
            const data = await response.json();
            console.log("Vegan Recipes API Response:", data);

            if (data.results && Array.isArray(data.results)) {
                const enrichedRecipes = data.results.map(recipe => ({
                    ...recipe,
                    rating: Math.round((Math.random() * 4 + 1) * 10) / 10, 
                    readyInMinutes: recipe.readyInMinutes || Math.round(Math.random() * 60) 
                }));
                setVeganRecipes(enrichedRecipes);
            } else {
                console.error("No vegan recipes available:", data);
                setVeganRecipes([]);
            }
        } catch (error) {
            console.error("Error fetching vegan recipes:", error);
            setVeganRecipes([]);
        }
    };

    return (
        <div className="vegan-page-container">
            <h1>Vegan Recipes</h1>
            <div className="vegan-recipes-grid">
                {veganRecipes.length > 0 ? (
                    veganRecipes.map((recipe) => (
                        <div key={recipe.id} className="recipe-item">
                            <img src={recipe.image} alt={recipe.title} className="recipe-image" />
                            <p>{recipe.title}</p>
                            <div className="recipe-info">
                                <span className="recipe-rating">⭐ {recipe.rating} / 5</span>
                                <span className="recipe-cook-time">⏱ {recipe.readyInMinutes} min</span>
                            </div>
                        </div>
                    ))
                ) : (
                    <p>No vegan recipes available.</p>
                )}
            </div>
        </div>
    );
}

export default Vegan;
