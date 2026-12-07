import { useState } from 'react';

function App() {

    const [name, setName] = useState("");

    return (
        <div>
            <h1>Enter Your Name</h1>

            <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name"
            />

            <h2>Your Name: {name}</h2>
        </div>
    );
}

export default App;