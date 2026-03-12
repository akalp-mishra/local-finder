import connection from "../sql/postgresql-client.js"

// Register a new store
async function registerStore(req, res) {
  const { name, category, address, latitude, longitude, hours, phone } = req.body
  const owner_id = req.user?.id

  try {
    if (!owner_id) {
      return res.status(401).json({ message: "Unauthorized" })
    }

    // Check if user already has a store
    const existing = await connection.query(
      "SELECT id FROM stores WHERE owner_id = $1",
      [owner_id]
    )

    if (existing.rows.length > 0) {
      return res.status(400).json({ message: "User already has a registered store" })
    }

    const result = await connection.query(
      `INSERT INTO stores (owner_id, name, category, address, latitude, longitude, hours, phone, is_verified)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, false)
       RETURNING id, name, category, address, is_verified`,
      [owner_id, name, category, address, latitude || null, longitude || null, hours, phone]
    )

    res.status(201).json({
      message: "Store registered successfully",
      store: result.rows[0]
    })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}

// Get store details
async function getStoreDetails(req, res) {
  const { id } = req.params

  try {
    const result = await connection.query(
      "SELECT * FROM stores WHERE id = $1",
      [id]
    )

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Store not found" })
    }

    res.json(result.rows[0])
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}

// Update store details
async function updateStore(req, res) {
  const { id } = req.params
  const { name, category, address, latitude, longitude, hours, phone } = req.body
  const owner_id = req.user?.id

  try {
    // Check if store exists and belongs to user
    const store = await connection.query(
      "SELECT owner_id FROM stores WHERE id = $1",
      [id]
    )

    if (store.rows.length === 0) {
      return res.status(404).json({ message: "Store not found" })
    }

    if (store.rows[0].owner_id !== owner_id) {
      return res.status(403).json({ message: "Unauthorized" })
    }

    const result = await connection.query(
      `UPDATE stores 
       SET name = $1, category = $2, address = $3, latitude = $4, longitude = $5, hours = $6, phone = $7, updated_at = CURRENT_TIMESTAMP
       WHERE id = $8
       RETURNING *`,
      [name, category, address, latitude, longitude, hours, phone, id]
    )

    res.json(result.rows[0])
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}

export { registerStore, getStoreDetails, updateStore }
