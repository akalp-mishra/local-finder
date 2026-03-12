import connection from "../sql/postgresql-client.js"

// Search for products at nearby stores
async function searchProducts(req, res) {
  const { product, latitude, longitude, radius = 3 } = req.body

  try {
    // Save search history
    if (req.user?.id) {
      await connection.query(
        `INSERT INTO search_history (user_id, product_name, latitude, longitude, radius)
         VALUES ($1, $2, $3, $4, $5)`,
        [req.user.id, product, latitude, longitude, radius]
      )
    }

    // Get nearby stores and count inquiries
    const result = await connection.query(
      `SELECT 
        s.id, s.name, s.category, s.address, 
        s.latitude, s.longitude, s.phone, s.hours,
        SQRT(POWER(s.latitude - $1, 2) + POWER(s.longitude - $2, 2)) * 111 as distance
      FROM stores s
      WHERE is_verified = true
      AND SQRT(POWER(s.latitude - $1, 2) + POWER(s.longitude - $2, 2)) * 111 <= $3
      ORDER BY distance ASC
      LIMIT 20`,
      [latitude, longitude, radius]
    )

    res.json({
      success: true,
      product,
      results: result.rows,
      count: result.rows.length,
    })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}

// Get nearby stores
async function getNearbyStores(req, res) {
  const { latitude, longitude, radius = 3 } = req.query

  try {
    const result = await connection.query(
      `SELECT 
        id, name, category, address, 
        latitude, longitude, phone, hours,
        SQRT(POWER(latitude - $1, 2) + POWER(longitude - $2, 2)) * 111 as distance
      FROM stores
      WHERE is_verified = true
      AND SQRT(POWER(latitude - $1, 2) + POWER(longitude - $2, 2)) * 111 <= $3
      ORDER BY distance ASC`,
      [latitude, longitude, radius]
    )

    res.json(result.rows)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}

export { searchProducts, getNearbyStores }
