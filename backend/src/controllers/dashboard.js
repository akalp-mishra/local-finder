import connection from "../sql/postgresql-client.js"

// Get customer dashboard data
async function getCustomerDashboard(req, res) {
  const user_id = req.user?.id

  try {
    if (!user_id) {
      return res.status(401).json({ message: "Unauthorized" })
    }

    // Get search count
    const searches = await connection.query(
      "SELECT COUNT(*) as count FROM search_history WHERE user_id = $1",
      [user_id]
    )

    // Get unique stores from inquiries
    const stores = await connection.query(
      "SELECT COUNT(DISTINCT store_id) as count FROM inquiries WHERE customer_id = $1",
      [user_id]
    )

    // Get found products
    const found = await connection.query(
      "SELECT COUNT(*) as count FROM inquiries WHERE customer_id = $1 AND status = 'yes'",
      [user_id]
    )

    // Get verified products
    const verified = await connection.query(
      "SELECT COUNT(*) as count FROM verification_history WHERE user_id = $1",
      [user_id]
    )

    // Get recent searches
    const recentSearches = await connection.query(
      `SELECT product_name, created_at FROM search_history WHERE user_id = $1
       ORDER BY created_at DESC LIMIT 5`,
      [user_id]
    )

    res.json({
      stats: {
        searches: parseInt(searches.rows[0].count),
        stores: parseInt(stores.rows[0].count),
        found: parseInt(found.rows[0].count),
        verified: parseInt(verified.rows[0].count),
      },
      recentSearches: recentSearches.rows,
    })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}

// Get retailer dashboard data
async function getRetailerDashboard(req, res) {
  const user_id = req.user?.id

  try {
    if (!user_id) {
      return res.status(401).json({ message: "Unauthorized" })
    }

    // Get store
    const store = await connection.query(
      "SELECT id, name FROM stores WHERE owner_id = $1",
      [user_id]
    )

    if (store.rows.length === 0) {
      return res.status(404).json({ message: "Store not found" })
    }

    const store_id = store.rows[0].id

    // Get total inquiries
    const inquiries = await connection.query(
      "SELECT COUNT(*) as count FROM inquiries WHERE store_id = $1",
      [store_id]
    )

    // Get yes responses
    const yes = await connection.query(
      "SELECT COUNT(*) as count FROM inquiries WHERE store_id = $1 AND status = 'yes'",
      [store_id]
    )

    // Get visitors (count of customers who got yes)
    const visitors = await connection.query(
      `SELECT COUNT(DISTINCT customer_id) as count FROM inquiries 
       WHERE store_id = $1 AND status = 'yes'`,
      [store_id]
    )

    res.json({
      store: store.rows[0],
      stats: {
        inquiries: parseInt(inquiries.rows[0].count),
        yes: parseInt(yes.rows[0].count),
        visitors: parseInt(visitors.rows[0].count),
        rating: 4.8, // Mock rating
      },
    })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}

export { getCustomerDashboard, getRetailerDashboard }
