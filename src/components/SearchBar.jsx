import "./SearchBar.css"

function SearchBar({search,setSearch})
{
  

  return(
    <div className="search">

      <input type="text"
      placeholder="Enter the recipe name"
      value={search}
      onChange={(e)=>setSearch(e.target.value)}


       />

    </div>
  )
}

export default SearchBar;