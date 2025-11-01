const express = require('express')
const router = express.Router();
const authMiddleWare = require("../middlewares/auth.middleware")
const uploadCloud = require("../middlewares/uploadCloud.middleware")
const multer = require("multer")
const upload = multer()
const controller = require("../controller/account.controller")

router.post("/admin/accounts/login", controller.login)
router.post("/admin/accounts/checkToken", controller.checkToken)
// router.get('/admin/accounts/verify', authMiddleWare.requireAuth, controller.verifyAccount);
// router.post("/checkToken", controller.checkToken)
router.get('/admin/get-all', controller.getAllAdmins);
router.get('/admin/get-by-id/:id', controller.getAdminById);
router.post('/admin/create', upload.single("thumbnail"), uploadCloud.upload, controller.createAdmin);
router.put('/admin/edit/:id', upload.single("thumbnail"), uploadCloud.upload, controller.editAdmin);
router.delete('/admin/delete/:id', controller.deleteAdmin);


module.exports = router;