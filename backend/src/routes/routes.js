import express from "express"
import signup from "../controllers/signup.js"
import login from "../controllers/login.js"
import shopsRegister from "../controllers/shopsRegister.js"
import { searchProducts, getNearbyStores } from "../controllers/search.js"
import { registerStore, getStoreDetails, updateStore } from "../controllers/stores.js"
import { getInquiries, respondToInquiry, getInquiryHistory } from "../controllers/inquiries.js"
import { getCustomerDashboard, getRetailerDashboard } from "../controllers/dashboard.js"
import { analyzeProduct } from "../controllers/verify.js"
import authenticate from "../middleware/authMiddleware.js"
import cors from "cors"

const router = express.Router()
router.use(cors())

// Auth routes
router.post("/signup", signup)
router.post("/login", login)

// Store routes
router.post("/shops", authenticate.shopAuthenticate, shopsRegister)
router.post("/api/stores", authenticate.userAuthenticate, registerStore)
router.get("/api/stores/:id", getStoreDetails)
router.put("/api/stores/:id", authenticate.userAuthenticate, updateStore)
router.get("/api/stores", getNearbyStores)

// Search routes
router.post("/api/search", searchProducts)

// Inquiry routes
router.get("/api/inquiries", authenticate.userAuthenticate, getInquiries)
router.post("/api/inquiries/:id/respond", authenticate.userAuthenticate, respondToInquiry)
router.get("/api/inquiries/history", authenticate.userAuthenticate, getInquiryHistory)

// Dashboard routes
router.get("/api/dashboard/customer", authenticate.userAuthenticate, getCustomerDashboard)
router.get("/api/dashboard/retailer", authenticate.userAuthenticate, getRetailerDashboard)

// Verification routes
router.post("/api/verify-product", analyzeProduct)

// Profile route (existing)
router.get("/profile", authenticate.userAuthenticate, (req, res) => {
  res.json({
    message: "Authorized",
    user: req.user
  })
})

export default router