import dotenv from "dotenv"
import express from "express"
import cors from "cors"
import authenticate from "./middleware/authMiddleware.js"
import routes from "./routes/routes.js"

dotenv.config()

const app = express()

// enable CORS and JSON body parsing *before* registering routes
app.use(cors())
app.use(express.json())

app.use(routes)

app.get("/profile", authenticate.userAuthenticate, (req, res) => {
  res.json({
    message: "Authorized",
    user: req.user
  })
})

app.get("/shops", authenticate.shopAuthenticate, (req, res) => {
  res.json({
    message: "SHOP CREATED",
    user: req.user
  })
})

app.listen(5000, () => {
  console.log("Server running on port 5000")
})