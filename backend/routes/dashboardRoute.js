const express = require("express");
const router = express.Router();
const { prisma } = require("../lib/prisma");
const { dashboard,addFolder , getChildren} = require("../controllers/dashboardController.js");
const isAuthenticated = (req,res,next) =>
{
    if(req.isAuthenticated()) return next();
    res.status(401).json({message:"Not authenticated"});
}

router.get('/dashboard',isAuthenticated,dashboard);
router.post('/dashboard',isAuthenticated,addFolder);

// router.get("/folders",getRootFolder);
router.get("/folders/:id",isAuthenticated,getChildren);
router.post('/folders', async (req, res) => {
    const { name, parentId } = req.body;

    if (!req.user) {
        return res.status(401).json({ error: 'Not authenticated' });
    }

    try {
        const folder = await prisma.folder.create({
            data: {
                name,
                parentId: parentId || null,
                userId: req.user.id,
            },
        });
        res.json(folder);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to create folder' });
    }
});
module.exports = router;