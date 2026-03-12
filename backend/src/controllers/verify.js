import connection from "../sql/postgresql-client.js"

// Mock AI product verification
async function analyzeProduct(req, res) {
  const { product_name, brand, category, price_paid, description, image_url } = req.body
  const user_id = req.user?.id

  try {
    // Save verification attempt
    if (user_id) {
      await connection.query(
        `INSERT INTO verification_history (user_id, product_name, brand, category, price_paid, description, image_url)
         VALUES ($1, $2, $3, $4, $5, $6, $7)`,
        [user_id, product_name, brand, category, price_paid, description, image_url]
      )
    }

    // Mock AI analysis - generate random but realistic result
    const verdict = ['genuine', 'uncertain', 'fake'][Math.floor(Math.random() * 3)]
    const score = Math.floor(Math.random() * 40) + (verdict === 'genuine' ? 70 : verdict === 'uncertain' ? 40 : 20)

    res.json({
      success: true,
      verdict,
      score,
      checks: {
        packaging_consistency: verdict === 'genuine' ? 'OK' : 'WARNING',
        label_typography: verdict === 'genuine' ? 'OK' : 'WARNING',
        barcode_valid: Math.random() > 0.3,
        counterfeit_patterns: verdict !== 'fake' ? 'None detected' : 'Multiple patterns detected',
      },
      tips: [
        'Check the product packaging for spelling errors',
        'Verify the barcode scans correctly',
        'Compare with official product images online',
        'Check the hologram or security features',
      ],
    })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}

export { analyzeProduct }
