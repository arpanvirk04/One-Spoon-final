import React from 'react';
import { Route, Routes } from 'react-router-dom';
import Home from './components/Home';
import Contact from './components/Contact';
import AboutUs from './components/AboutUs';
import RecipeCategories from './components/RecipeCategories';
import Breakfast from './components/Breakfast'; // Import your components
import Lunch from './components/Lunch';
import Dinner from './components/Dinner';
import Snacks from './components/Snacks';
import Desserts from './components/Desserts';
import Vegan from './components/Vegan';
import Navbar from './components/Navbar';
import SignInSignUp from './components/SignInSignUp';
import Footer from './components/Footer';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';

function App() {
    const numberOfRecipes = 7; // Set the number of recipes to display in each category

    return (
        <div className="App">
            <Navbar />
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/about-us" element={<AboutUs />} />
                <Route path="/recipe-categories" element={<RecipeCategories />} />
                <Route path="/categories/breakfast" element={<Breakfast numberOfRecipes={10} />} />

                <Route path="/categories/lunch" element={<Lunch numberOfRecipes={numberOfRecipes} />} />
                <Route path="/categories/dinner" element={<Dinner numberOfRecipes={numberOfRecipes} />} />
                <Route path="/categories/snacks" element={<Snacks numberOfRecipes={numberOfRecipes} />} />
                <Route path="/categories/desserts" element={<Desserts numberOfRecipes={numberOfRecipes} />} />
                <Route path="/categories/vegan" element={<Vegan numberOfRecipes={numberOfRecipes} />} />
                <Route path="/sign-in-sign-up" element={<SignInSignUp />} />
                <Route path="/" element={<Footer />} />
            </Routes>
        </div>
    );
}

export default App;

