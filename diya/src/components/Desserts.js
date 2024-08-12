import React, { useEffect, useState } from 'react';
import '../styles/DessertPage.css'; 

function DessertPage() {
    const [dessertRecipes, setDessertRecipes] = useState([]);

    useEffect(() => {
        fetchDessertRecipes();
    }, []);

    const fetchDessertRecipes = async () => {
        try {
            const response = await fetch(
                'https://api.spoonacular.com/recipes/complexSearch?type=dessert&number=30&apiKey=9dbf7f00d54a4cf4a0567989e32485ca'

            );
            const data = await response.json();
            console.log("Dessert Recipes API Response:", data);

            if (data.results && Array.isArray(data.results)) {
               
                const enrichedRecipes = data.results.map(recipe => ({
                    ...recipe,
                    rating: Math.round((Math.random() * 4 + 1) * 10) / 10, 
                    readyInMinutes: recipe.readyInMinutes || Math.round(Math.random() * 60) 
                }));
                setDessertRecipes(enrichedRecipes);
            } else {
                console.error("No dessert recipes available:", data);
                setDessertRecipes([]);
            }
        } catch (error) {
            console.error("Error fetching dessert recipes:", error);
            setDessertRecipes([]);
        }
    };

    return (
        <div className="dessert-page-container">
            <h1>Dessert Recipes</h1>
            <div className="dessert-recipes-grid">
                {dessertRecipes.length > 0 ? (
                    dessertRecipes.map((recipe) => (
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
                    <p>No dessert recipes available.</p>
                )}
            </div>
        </div>
    );
}

export default DessertPage;
