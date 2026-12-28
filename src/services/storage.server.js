const { ImageKit, toFile } = require("@imagekit/nodejs");

const imagekit = new ImageKit({
    privateKey: process.env.IMAGEKIT_PRIVET_KEY
});

async function uplodfile(buffer, filename, folder = "/assets") {
    const file = await toFile(buffer, filename)
    const result = await imagekit.files.upload({
        file,
        fileName: filename,
        folder
    });
    return {
        url: result.url,
        fileId: result.fileId
    }
}

async function deleteFile(fileId) {
    return await imagekit.files.delete(fileId);

}
module.exports = { uplodfile, deleteFile }