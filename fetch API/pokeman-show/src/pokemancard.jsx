export const Pokemancards=({pokemanData})=>{
   return(
    <li className="pokemon-card">
        <figure>
           <img src={pokemanData.sprites.other.dream_world.front_default} alt={pokemanData.name} className="pokemon-image "/>
        </figure>
        <h1 className="pokemon-name">{pokemanData.name}</h1>
        <div className="pokemon-info pokemon-highlight ">
        <p>
            {pokemanData.types.map((curType)=>curType.type.name).join(", ")};
        </p>
        </div>
        <div className="grid-three-cols">
            <p className="pokemon-info"> 
            <span>Height:</span>{pokemanData.height}
            </p>
            <p className="pokemon-info">
            <span>weight:</span>{pokemanData.weight}
            </p>
            <p className="pokemon-info">
            <span>speed:</span>{pokemanData.stats[5].base_stat}
            </p>
        </div>

        <div className="grid-three-cols">
        <div className="pokeman-info">
        <p>{pokemanData.base_experience}</p>
        <span>Experience:</span>
        </div>
         <div className="pokeman-info">
        <p>{pokemanData.stats[1].base_stat}</p>
        <span>Attack:</span>
        </div>
        <div className="pokeman-info">
            <p>{pokemanData.abilities.map((curinfo)=>curinfo.ability.name).slice(0,1).join(", ")}</p>
            <span>Abilities</span>
        </div>  
        </div>

    </li>
    
   );
};