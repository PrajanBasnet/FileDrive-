const multer = require('multer');
const upload = multer({storage:multer.memoryStorage()});
const supabase = require("../lib/supabase");
const { prisma } = require("../lib/prisma");

const express = require("express");
const router = express.Router();

router.post('/fileupload', upload.single('avatar'), async (req, res) => {
    if (!req.user) {
        return res.status(401).json({ error: 'Not authenticated' });
    }

    const file = req.file;
    if (!file) {
        return res.status(400).json({ error: 'No file uploaded' });
    }

    const { folderId } = req.body;
    const fileName = `${Date.now()}-${file.originalname}`;

    const { data, error } = await supabase.storage
        .from('avatar')
        .upload(fileName, file.buffer, {
            contentType: file.mimetype,
        });

    if (error) {
        console.log(error);
        return res.status(500).send("upload Failed");
    }

    const { data: urlData } = supabase.storage
        .from("avatar")
        .getPublicUrl(fileName);

    const savedFile = await prisma.file.create({
        data: {
            name: file.originalname,
            storagePath: urlData.publicUrl,
            mimeType: file.mimetype,
            size: file.size,
            userId: req.user.id,
            folderId: folderId ? parseInt(folderId) : null,
        },
    });

    res.json({ url: urlData.publicUrl, file: savedFile });
});

module.exports = router;