// A. import express (make sure to add the 'type': 'module' property and value set within the package.json file.
{
  "type": "module"
}
import express from "express";

// B. create the express app
const app = express();

// C. set the 'public' folder as a static folder
app.use(express.static("public"));

// D. get the '/' route and have it load 'index.html' from the public folder
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

// E. have the app listen on port 5000
app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});