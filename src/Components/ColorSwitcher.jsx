import React, { useEffect, useState } from 'react'

const ColorSwitcher = () => {

    const [color,setColor] = useState("white")
    const [input,setInput] = useState("")
    useEffect(() => {
        try {
            document.body.style.backgroundColor = `${color}`
        } catch (error) {
            window.alert("Kindly Enter a Valid Color")
        }
    },[color])
    function ColorName(color){
       if (color === "red") return "#ff0000"
       if (color === "blue") return "#0000ff"
       if (color === "white") return "#ffffff"
       if (color === "black") return "#000000"
       else return color
    }

  return (
    <div className='Color__Switcher__Wrapper' style={{ color : "white"}}>
        {/* Heading  */}
        <h1 className="Color__Switcher__Heading">
            Color Switcher App
        </h1>
        {/* About Project Behaviour */}
        <p className='About__Project__Intro'>
            The color you are selecting through the clicking of buttons or 
            through the input form will be set to Background Color
        </p>
        {/*  Current  Theme  status  */}
        <h2>Current Background-Color : {ColorName(color)}</h2>
        {/* Buttons Section */}
        <div className="Color__Buttons__Wrapper">
            <button onClick={() => setColor("red")}>Red</button>
            <button onClick={() => setColor("blue")}>Blue</button>
            <button onClick={() => setColor("white")}>White</button>
            <button onClick={() => setColor("black")}>Black</button>
        </div>
        {/* Input Color Section */}
        <div className="Color__Input__Box">
            <input type="color" 
            placeholder='Enter a Valid Color Name'
            size={30}
            onChange={(e) => setInput(e.target.value)}
            />
        </div>
        {/* Input Color Process Button */}
        <div className="Input__SetBG__Box">
            <button onClick={() => setColor(input)}>Set To BackGround</button>
        </div>
    </div>
  )
}

export default ColorSwitcher