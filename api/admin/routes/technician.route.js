const express = require('express')
const router = express.Router();
const authMiddleWare = require("../middlewares/auth.middleware")
const uploadCloud = require("../middlewares/uploadCloud.middleware")
const controller = require("../controller/technician.controller")
const multer = require("multer")
const upload = multer()

router.get('/admin/technicians/get-all', controller.getAllTechnicians);
router.get('/admin/technicians/get-by-id/:id', controller.getTechnicianById);
router.post('/admin/technicians/create', upload.single("thumbnail"), uploadCloud.upload, controller.createTechnician);
router.put('/admin/technicians/edit/:id', upload.single("thumbnail"), uploadCloud.upload, controller.editTechnician);
router.delete('/admin/technicians/delete/:id', controller.deleteTechnician);

module.exports = router;