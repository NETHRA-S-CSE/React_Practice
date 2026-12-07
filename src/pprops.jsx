import React from "react";

function Student({name,age})
{
    return (
        <div>
            <h2>{name}</h2>
            <p>Age:{age}</p>
        </div>
    );
}

function Pprops()
{
    return (
        <div>
            <h1>Props example</h1>
            <Student name="Nethra" age={19}/>
            <Student name="Sabi" age={20}/>
            <Student name="Nanditaa" age={19}/>
            <Student name="Neema" age={20}/>
        </div>
    );
}

export default Pprops;