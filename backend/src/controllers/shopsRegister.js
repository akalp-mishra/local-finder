import connection from "../sql/postgresql-client.js";
import jasonwebtoken from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

async function shopsRegister(req, res) {
  // take the user_id from the token
  const token = req.headers.authorization.split(" ")[1];
  const decoded = jasonwebtoken.verify(token, process.env.JWT_SECRET);
  const user_id = decoded.id;
  const {shopName, shopAddress,  longitude, latitude} = req.body;

  try {
    const check = await connection.query(
      "SELECT * FROM shops WHERE user_id = $1 AND (shopName = $2 OR (longitude = $3 AND latitude = $4))",
      [user_id, shopName, longitude, latitude]
    );

    if (check.rows.length > 0) {
      return res.status(400).json({ message: "Shop already exists for this user with this name or at this location" });
    }

    const result = await connection.query(
      "INSERT INTO shops (user_id, shopName, shopAddress, longitude, latitude) VALUES ($1, $2, $3, $4, $5) RETURNING *",
      [user_id, shopName, shopAddress, longitude, latitude]
    );

    return res.status(201).json({
      message: "Shop registered successfully",
      shop: result.rows[0]
    });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

export default shopsRegister;
