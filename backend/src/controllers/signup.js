import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
import dotenv from "dotenv"
import connection from "../sql/postgresql-client.js"

dotenv.config()

async function signup(req, res) {
  const { email, password, name, role, phone } = req.body

  try {
    const existingUser = await connection.query(
        "SELECT id FROM users WHERE email=$1",
        [email]
    )
        
    if (existingUser.rows.length > 0) {
        return res.status(400).json({ message: "User already exists" })
    }

    const saltRounds = 10
    const passwordHash = await bcrypt.hash(password, saltRounds)

    const result = await connection.query(
      `INSERT INTO users (email,password_hash,name,role,phone)
       VALUES ($1,$2,$3,$4,$5)
       RETURNING id,email,name,role,phone`,
      [email, passwordHash, name, role, phone]
    )

    const user = result.rows[0]
    const token = jwt.sign(
      { id: user.id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "24h" }
    )

    res.status(201).json({
      message: "User created",
      token,
      user
    })

  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}

export default signup;