import React, { useState } from 'react'
import "./Color.css"
import colorData from '../../colorData'
const ColorExpo = () => {
    const [input,setInput]=useState("");
    const [colorName,setColorName]=useState("");
    const [colorHex,setColorHex]=useState("");
    const [error,setError]=useState('');

const handleSearch=()=>{
   
    const formatted=input.trim().toLowerCase();

    if(formatted && colorData[formatted]){
        setColorName(formatted);
        setColorHex(colorData[formatted]);
        setError("");
    }else{
        setError("Sorry, I could not recognize that color.");
        setColorName("");
        setColorHex("");
    }

};

  return (
    <div className='container'>
        <h2>Color Explorer</h2>
    <div>
        <input type="text"
               placeholder='Enter color name'
               value={input}
               onChange={(e)=>setInput(e.target.value)}
        />
        <button onClick={handleSearch}>Search</button>
    </div>

     {error &&(
        <p className='error'>{error}</p>
     )}

     {colorHex &&(
        <div className='result'>
        <div className='circle'
           style={{backgroundColor:colorHex}}
        
         > </div>
         <p>Name:{colorName}</p>
         <p>Hex:{colorHex}</p>
       </div>
     )}

    </div>
  )
}

export default ColorExpo