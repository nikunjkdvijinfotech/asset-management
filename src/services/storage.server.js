const cloudinary = require("cloudinary").v2;

cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET
});

function uplodfile(buffer, filename, folder = "assets") {
    return new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
            {
                folder,
                resource_type: "auto",
                filename_override: filename,
                use_filename: true,
                unique_filename: true
            },
            (error, result) => {
                if (error) {
                    return reject(error);
                }
                resolve({
                    url: result.secure_url,
                    fileId: result.public_id,
                    resourceType: result.resource_type
                });
            }
        );

        stream.end(buffer);
    });
}

async function deleteFile(fileId, resourceType = "image") {
    return await cloudinary.uploader.destroy(fileId, {
        resource_type: resourceType
    });
}

module.exports = { uplodfile, deleteFile };