import { useState } from "react";
import { checkHalal } from "./api/checkHalal";

function App() {
  const [barcode, setBarcode] = useState("");
  const [result, setResult] = useState(null);

  const handleCheck = async () => {
    const data = await checkHalal(barcode);
    setResult(data);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "60px" }}>
      <h1>Halal Scanner</h1>

      <input
        type="text"
        placeholder="Enter Barcode"
        value={barcode}
        onChange={(e) => setBarcode(e.target.value)}
      />

      <button onClick={handleCheck}>Check</button>

      {result && (
        <div style={{ marginTop: "20px" }}>
          <h2>Status: {result.status}</h2>
          {result.product && <p>Product: {result.product}</p>}
          {result.ingredients && <p>Ingredients: {result.ingredients}</p>}
        </div>
      )}
    </div>
  );
}

export default App;
