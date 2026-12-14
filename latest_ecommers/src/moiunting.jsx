import { useState, useEffect } from "react";

function Greet() {
    const [count, setCount] = useState(0);

    // Mounting
    useEffect(() => {
        alert("The page is mounted");
    }, []);

    // Updating
    useEffect(() => {
        alert("Count has changed!");
    }, [count]);

    // Cleanup / Unmounting
    useEffect(() => {
        const timer = setInterval(() => {
            console.log("Timer running");
        }, 1000);

        return () => {
            clearInterval(timer);
            console.log("Timer stopped");
        };
    }, []);

    return (
        <>
            <p>{count}</p>
            <button onClick={() => setCount(count + 1)}>
                Click
            </button>
        </>
    );
}

export default Greet;