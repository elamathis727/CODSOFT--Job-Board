const cloudinary = require('cloudinary').v2;
const streamifier = require('streamifier');
const path = require('path');
const fs = require('fs');

const useCloudinary = 
  process.env.CLOUDINARY_CLOUD_NAME && 
  process.env.CLOUDINARY_API_KEY && 
  process.env.CLOUDINARY_API_SECRET;

if (useCloudinary) {
  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
  });
}

/**
 * Upload file to Cloudinary or save locally
 * @param {Buffer} fileBuffer
 * @param {string} folder
 * @returns {Promise<string>} file URL
 */
exports.uploadFile = async (fileBuffer, folder = 'uploads') => {
  // Use Cloudinary if configured
  if (useCloudinary) {
    return new Promise((resolve, reject) => {
      const uploadStream = cloudinary.uploader.upload_stream(
        { folder, resource_type: 'auto' },
        (error, result) => {
          if (error) reject(error);
          else resolve(result.secure_url);
        }
      );
      streamifier.createReadStream(fileBuffer).pipe(uploadStream);
    });
  }

  // Otherwise save locally
  const uploadsDir = path.join(__dirname, '..', 'uploads', folder);
  
  // Create folder if it doesn't exist
  if (!fs.existsSync(uploadsDir)) {
    fs.mkdirSync(uploadsDir, { recursive: true });
  }

  const fileName = `${Date.now()}-${Math.random().toString(36).substring(7)}.pdf`;
  const filePath = path.join(uploadsDir, fileName);
  
  fs.writeFileSync(filePath, fileBuffer);
  
  // Return a local URL
  const localUrl = `/uploads/${folder}/${fileName}`;
  console.log('File saved locally:', localUrl);
  return localUrl;
};