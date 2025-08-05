 import SearchBar from "../components/SearchBar";
 import RecipeCard from "../components/RecipeCard";
 import recipes from "../data/recipes";
 import { useState } from "react";



function RecipePage(){

  const[search,setSearch]= useState("");

  const filteredRecipes = recipes.filter((recipe)=>
  recipe.name.toLowerCase().includes(search.toLocaleLowerCase()))
 
  return(

    <div>
       <SearchBar search={search} setSearch={setSearch} />


       {filteredRecipes.length>0 ?(
        filteredRecipes.map((recipe)=>(
          <RecipeCard
           key= {recipe.id}
           recipe={recipe}
           
      />
        ))
      ):(
        <p>No recipes found</p>
      )}
      </div>

        )
       }

  export default RecipePage;