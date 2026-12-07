import React,{useState} from "react";
function Cr() {
    const [name,setName]=useState(true);
    const change1 = () => setName((current) => !current);

    return (
        <section className="page-card switch-page">
            <h1>Switch pages</h1>
            <div className="switch-panel" aria-live="polite">
                <h2>{name ? "Page 1" : "Page 2"}</h2>
                <p>{name ? "Nethra" : "Sabiiiiiiii"}</p>
            </div>
            <button type="button" onClick={change1}>Switch page</button>
        </section>
    );
}

export default Cr;