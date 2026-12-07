import React from "react";
function Map1()
{
    const name=["Nethra", "Sabi", "Nanditaa", "Neema"];
    return (
        <div>
        {name.map((item,index)=>{
            return <p key={index}>{item} - {index}</p>
        })}
        </div>
    )
}

export default Map1;