import React,{ useRef } from "react";

function Useref()
{
    const inputRef=useRef(null);
    const handleFocus=()=> {
        inputRef.current.focus();
    }
    return (
        <main className="ref-demo">
            <section className="ref-card">
                <p className="ref-eyebrow">REACT BASICS</p>
                <h1>useRef</h1>
                <p className="ref-description">Move focus to the input with a click.</p>
                <label htmlFor="name-input">Your name</label>
                <div className="ref-controls">
                    <input id="name-input" ref={inputRef} placeholder="Enter your name" />
                    <button type="button" onClick={handleFocus}>Focus input</button>
                </div>
            </section>
        </main>
    )
}

export default Useref;