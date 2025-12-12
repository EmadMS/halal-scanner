import express from "express";
import cors from "cors";
import axios from "axios";

const app = express();
app.use(cors());
app.use(express.json());

/***** FREE API SOURCES USED ******
 * → OpenFoodFacts (product + ingredients)
 * → No direct halal API exists free — we analyse ingredients
 *********************************/

// Words considered doubtful/haram
const haramList = ["gelatin", "pork", "lard", "pepsin", "alcohol", "ethanol"];

function checkHalalStatus(ingredients) {
  if (!ingredients) return "Unknown";

  let lower = ingredients.toLowerCase();

  for (let item of haramList) {
    if (lower.includes(item)) return "❌ Haram / Doubtful";
  }
  return "✔ Halal (No haram ingredients detected)";
}

// API route your app calls
app.get("/api/check/:barcode", async (req, res) => {
  try {
    const { barcode } = req.params;
    const url = `https://world.openfoodfacts.org/api/v0/product/${barcode}.json`;

    const response = await axios.get(url);
    const product = response.data.product;

    if (!product) return res.json({ status: "Not Found" });

    const ingredients = product.ingredients_text || "No ingredients listed";

    return res.json({
      product: product.product_name || "Unknown product",
      ingredients,
      halalStatus: checkHalalStatus(ingredients)
    });

  } catch (err) {
    return res.json({ status: "Error", details: err.message });
  }
});

app.listen(5000, () => console.log("🔥 Backend running at http://localhost:5000"));
