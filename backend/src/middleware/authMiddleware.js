import jwt from "jsonwebtoken"
import dotenv from "dotenv"

dotenv.config()

const userAuthenticate = (req, res, next) => {

  const authHeader = req.headers.authorization

  if (!authHeader) {
    return res.status(401).json({ message: "No token provided" })
  }

  const token = authHeader.split(" ")[1]

  try {

    const decoded = jwt.verify(token, process.env.JWT_SECRET)

    req.user = decoded

    next()

  } catch (err) {
    return res.status(401).json({ message: "Invalid token" })
  }
}

const shopAuthenticate = (req, res, next) => {
  const header = req.headers.authorization
  if (!header) {
    return res.status(401).json({ message: "No token provided" })
  }
  
  try {
    const token = header.split(" ")[1]
    const decoded = jwt.verify(token, process.env.JWT_SECRET)
    
    if (decoded.role !== "retailer") {
      return res.status(403).json({ message: "Only retailers can register shops" })
    }
    
    req.user = decoded
    next()
  } catch (err) {
    return res.status(401).json({ message: "Invalid token" })
  }
}

const authenticate={
  userAuthenticate,
  shopAuthenticate
}

export default authenticate;