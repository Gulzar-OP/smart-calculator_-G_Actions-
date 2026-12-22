import { useState } from "react";
import "./App.css";

const API_URL =
    import.meta.env.VITE_API_URL ||
    "http://localhost:2000";

function App() {

    const [a, setA] = useState("");
    const [b, setB] = useState("");
    const [operation, setOperation] = useState("add");
    const [result, setResult] = useState(null);
    const [error, setError] = useState("");

    const calculate = async () => {

        setError("");
        setResult(null);

        if (a === "" || b === "") {
            setError("Enter both numbers");
            return;
        }

        try {

            const response = await fetch(
                `${API_URL}/api/calculate`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        a: Number(a),
                        b: Number(b),
                        operation
                    })
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message);
            }

            setResult(data.result);

        } catch (error) {
            setError(error.message);
        }
    };

    return (
        <div className="calculator">

            <h1>Smart Calculator</h1>

            <input
                type="number"
                placeholder="First number"
                value={a}
                onChange={e => setA(e.target.value)}
            />

            <input
                type="number"
                placeholder="Second number"
                value={b}
                onChange={e => setB(e.target.value)}
            />

            <select
                value={operation}
                onChange={e => setOperation(e.target.value)}
            >
                <option value="add">Addition</option>
                <option value="subtract">Subtraction</option>
                <option value="multiply">Multiplication</option>
                <option value="divide">Division</option>
            </select>

            <button onClick={calculate}>
                Calculate
            </button>

            {result !== null && (
                <h2>Result: {result}</h2>
            )}

            {error && (
                <p className="error">{error}</p>
            )}

        </div>
    );
}

export default App;