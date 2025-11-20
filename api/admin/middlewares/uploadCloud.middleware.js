const cloudinary = require('cloudinary').v2;
const streamifier = require('streamifier');

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET
});

module.exports.upload = async (req, res, next) => {
  if (!req.file) return next();

  const folderName = req.body.folder || 'default_folder';

  const streamUpload = (fileBuffer) => {
    return new Promise((resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream(
        { folder: folderName },
        (error, result) => {
          if (result) resolve(result);
          else reject(error);
        }
      );
      streamifier.createReadStream(fileBuffer).pipe(stream);
    });
  };

  try {
    const result = await streamUpload(req.file.buffer);
    req.body[req.file.fieldname] = result.secure_url; // gán URL Cloudinary vào body
    next();
  } catch (error) {
    console.error('Error uploading to Cloudinary:', error);
    return res.status(500).json({
      code: 500,
      message: 'Lỗi khi upload file lên Cloudinary!',
      error: error.message,
    });
  }
};
