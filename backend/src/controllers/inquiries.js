import connection from "../sql/postgresql-client.js"

// Get pending inquiries for a store
async function getInquiries(req, res) {
  const { store } = req.query
  const user_id = req.user?.id

  try {
    if (!user_id) {
      return res.status(401).json({ message: "Unauthorized" })
    }

    // Verify store belongs to user
    const storeCheck = await connection.query(
      "SELECT id FROM stores WHERE id = $1 AND owner_id = $2",
      [store, user_id]
    )

    if (storeCheck.rows.length === 0) {
      return res.status(403).json({ message: "Unauthorized" })
    }

    // Get inquiries
    const result = await connection.query(
      `SELECT i.*, u.name as customer_name, u.phone as customer_phone
       FROM inquiries i
       JOIN users u ON i.customer_id = u.id
       WHERE i.store_id = $1 AND i.status = 'pending'
       ORDER BY i.created_at DESC`,
      [store]
    )

    res.json(result.rows)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}

// Respond to an inquiry
async function respondToInquiry(req, res) {
  const { id } = req.params
  const { response } = req.body
  const user_id = req.user?.id

  if (!['yes', 'no'].includes(response)) {
    return res.status(400).json({ message: "Response must be 'yes' or 'no'" })
  }

  try {
    // Get inquiry and verify ownership
    const inquiry = await connection.query(
      `SELECT i.*, s.owner_id
       FROM inquiries i
       JOIN stores s ON i.store_id = s.id
       WHERE i.id = $1`,
      [id]
    )

    if (inquiry.rows.length === 0) {
      return res.status(404).json({ message: "Inquiry not found" })
    }

    if (inquiry.rows[0].owner_id !== user_id) {
      return res.status(403).json({ message: "Unauthorized" })
    }

    // Update inquiry
    const result = await connection.query(
      `UPDATE inquiries
       SET status = $1, responded_at = CURRENT_TIMESTAMP, updated_at = CURRENT_TIMESTAMP
       WHERE id = $2
       RETURNING *`,
      [response, id]
    )

    res.json(result.rows[0])
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}

// Get response history for a store
async function getInquiryHistory(req, res) {
  const { store } = req.query
  const user_id = req.user?.id

  try {
    if (!user_id) {
      return res.status(401).json({ message: "Unauthorized" })
    }

    // Verify store belongs to user
    const storeCheck = await connection.query(
      "SELECT id FROM stores WHERE id = $1 AND owner_id = $2",
      [store, user_id]
    )

    if (storeCheck.rows.length === 0) {
      return res.status(403).json({ message: "Unauthorized" })
    }

    // Get history
    const result = await connection.query(
      `SELECT i.*, u.name as customer_name, u.phone as customer_phone
       FROM inquiries i
       JOIN users u ON i.customer_id = u.id
       WHERE i.store_id = $1 AND i.status != 'pending'
       ORDER BY i.responded_at DESC`,
      [store]
    )

    res.json(result.rows)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}

export { getInquiries, respondToInquiry, getInquiryHistory }
