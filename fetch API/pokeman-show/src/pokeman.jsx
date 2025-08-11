import { useEffect, useState } from "react";
import { Pokemancards } from "./pokemancard";


export const Pokeman=()=>{
    const[pokeman,setPokeman]=useState([]);
    const[Loading,setloading]=useState(true);
    const[error,seterror]=useState(null);
    const[search,setSearch]=useState("");

    const Api="https://pokeapi.co/api/v2/pokemon/?limit=200";
    const fetchPokeman=async()=>{
        try{
        const response=await fetch(Api);
        const dataPack=await response.json();
        
        const detailedPokeman=dataPack.results.map(async(currentPokeman)=>{
        const res=await fetch(currentPokeman.url); 
        const data=await res.json();
        return data;
        });
        

        const detailedResponse=await Promise.all(detailedPokeman);
        setPokeman(detailedResponse);
        console.log(detailedResponse);
        setloading(false);
        }
        catch(error){
            setloading(false);
            seterror(error);
        }
    }
    useEffect(()=>{
        fetchPokeman();
    },[])

    if(Loading){
        return(
            <div>
                <h1>Loading....</h1>
            </div>
        )
    }

    if(error){
        return(
            <div>
                <h1>{error.message}</h1>
            </div>
        )
    }

    const searchData= pokeman.filter((curPokeman)=>
        curPokeman.name.toLowerCase().includes(search.toLowerCase())
);
    return(
        <section className="container">
            <header>
                <h1>Lets catch Pokeman</h1> 
            </header>
            <div className="pokemon-search">
                <input type="text" 
                placeholder="enter pokeman name" 
                value={search} 
                onChange={(e)=>setSearch(e.target.value)}
                ></input>
            </div>

            <div className="containers">
                <ul className="cards">
                    {
                        searchData.map((curPokeman)=>{
                            return <Pokemancards key={curPokeman.id} pokemanData={curPokeman}/> 
                        })};
                </ul>
            </div>
        </section>
    )
}