import "./RecipeCard.css"
import { useState } from "react";




function RecipeCard({recipe})
{
  const[showInstructions, setShowInstructions] = useState(false);

  const toggleInstructions = () =>{
    setShowInstructions(prev=>!prev);
  }

  

  return(
    <div className="card">
      <h2>{recipe.name}</h2>
      <img src={recipe.image} alt={recipe.name} />
      
      <button onClick={toggleInstructions}>
        {showInstructions?"Hide Detail":"View Detail"}
        </button>
        
          {showInstructions && (
            
          <p style={{whiteSpace:"pre-line",marginTop:"10px"}}>
            {recipe.instructions}
          </p>

          )
        }    
     
    </div>
  )
}

export default RecipeCard;



