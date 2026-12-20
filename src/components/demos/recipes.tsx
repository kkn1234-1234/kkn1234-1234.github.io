"use client";

import { useState } from "react";
import phone from "@/assets/food-recipe-phone.jpg";
import wide from "@/assets/food-recipe.jpg";
import { Screen } from "./screen";
import { DemoStage, PanelHeading } from "./stage";

/** The app's own list of recipes. */
const recipes = [
  ["Chicken Biryani", "Main Course"],
  ["Paneer Butter Masala", "Main Course"],
  ["Gulab Jamun", "Dessert"],
  ["Vada Pav", "Snacks"],
  ["Butter Chicken", "Main Course"],
  ["Dhokla", "Snacks"],
  ["Kheer", "Dessert"],
  ["Masala Dosa", "Snacks"],
  ["Pani Puri", "Snacks"],
  ["Rajma Chawal", "Main Course"],
  ["Margherita Pizza", "Main Course"],
  ["Pasta Carbonara", "Main Course"],
  ["Lasagna", "Main Course"],
  ["Tiramisu", "Dessert"],
  ["Risotto", "Main Course"],
  ["Bruschetta", "Snacks"],
  ["Minestrone Soup", "Starter"],
  ["Blueberry Cheesecake", "Dessert"],
  ["Panna Cotta", "Dessert"],
  ["Caprese Salad", "Starter"],
  ["Tacos", "Main Course"],
  ["Chicken Drumstick", "Snacks"],
  ["Enchiladas", "Main Course"],
  ["Churros", "Dessert"],
  ["Quesadilla", "Snacks"],
  ["Hummus", "Snacks"],
  ["Greek Salad", "Starter"],
  ["Falafel", "Snacks"],
  ["Shawarma", "Main Course"],
  ["Baklava", "Dessert"],
];
const categories = ["All", "Main Course", "Dessert", "Snacks"];
const shown = 4;

export function RecipeDemo() {
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const found = recipes.filter(
    ([name, type]) => (category === "All" || type === category) && name.toLowerCase().includes(query.toLowerCase()),
  );
  const count = `${found.length} ${found.length === 1 ? "recipe" : "recipes"}`;

  return (
    <DemoStage
      question="Looking for something sweet?"
      title="Food Recipe App"
      label="The app’s own recipes"
      picture={
        <Screen
          wide={wide}
          phone={phone}
          alt="Food Recipe App with a search box, category buttons, and cards for Chicken Biryani and Paneer Butter Masala"
        />
      }
      panel={
        <>
          <PanelHeading title="Find a recipe" status={count} strong />
          <input
            type="search"
            className="demo-field mt-3"
            placeholder="Search recipes"
            aria-label="Search recipes by name"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
          <div className="mt-2 grid grid-cols-2 gap-2">
            {categories.map((option) => (
              <button
                key={option}
                type="button"
                className="demo-choice"
                aria-pressed={category === option}
                onClick={() => setCategory(option)}
              >
                {option}
              </button>
            ))}
          </div>
          <ul className="mt-3 min-h-[7.75rem] text-[0.9375rem] leading-relaxed">
            {found.slice(0, shown).map(([name]) => (
              <li key={name}>{name}</li>
            ))}
            {found.length > shown && <li className="text-[#4b5b6e]">and {found.length - shown} more</li>}
            {!found.length && <li>No recipes found</li>}
          </ul>
        </>
      }
      announce={found.length ? count : "No recipes found"}
      note="Search and category work together, the same way they do in the app."
    />
  );
}
