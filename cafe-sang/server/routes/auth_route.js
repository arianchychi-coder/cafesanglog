const express = require("express")
const authController = require("../controllers/auth_controller")
const router = express.Router()
router.get("/users",authController.getAll)
router.post("/api/register",authController.register)
router.post("/api/login",authController.login)
router.put("/api/editpassword",authController.editPassword)
module.exports = router