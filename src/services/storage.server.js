const { Imagekit, toFile } = require("@imagekit/nodejs");

const imagekit = new Imagekit({
    privateKey: process.env.IMAGEKIT_PRIVET_KEY
});

async function uplodfile(buffer, filename, folder = "/assets") {
    const file = await toFile(buffer, filename)
    const result = await imagekit.file.upload({
        file,
        filename,
        folder
    });
    return {
        url: result.url,
        fileId: result.fileId
    }
}

async function deleteFile(fileId) {
    return await imagekit.file.delete(fileId);

}
module.exports = { uplodfile, deleteFile }