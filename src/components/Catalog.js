import { useState } from "react";

function Catalog(props){
    const cat = props.cat;
    //const active = "Active";
    const [color,setColor] = useState("");
    const [active,setActive] = useState("Active");
    const disable =()=>{ //arrow function
        setActive("Deactive");
    }

    const favourite = ()=>{
        setColor(color === "text-danger" ? "text-black" : "text-danger");
    }
    // const favourites = ()=>{
    //     setColor("text-black");
    // }
    return (
        <div>
            <h1>{cat.name}</h1>
            <h2>Total item: {cat.count} products</h2>
            <p>{active}</p>
            <button onClick={disable} type="button">Disable</button> 
            <p><i onClick={favourite} class={"bi bi-suit-heart-fill "+ color}></i></p>
            
        </div>
    )
}
export default Catalog;