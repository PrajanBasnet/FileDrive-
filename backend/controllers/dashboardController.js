const { prisma } = require("../lib/prisma");

const addFolder = async (req, res) => {
    try {
        const { folderName, parentId } = req.body;

        if (parentId) {
            const parentFolder = await prisma.folder.findFirst({
                where: { id: parentId, userId: req.user.id }
            });
            if (!parentFolder) {
                return res.status(404).json({ error: "Parent folder not found" });
            }
        }

        const folder = await prisma.folder.create({
            data: {
                name: folderName,
                userId: req.user.id,
                parentId: parentId || null
            }
        });

        res.status(201).json({ message: "Successfully Created Folder", folder });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};


const dashboard = async (req, res) => {
    try {
        const folders = await prisma.folder.findMany({
            where: {
                 parentId:null,
                 userId: req.user.id },
            orderBy: { createdAt: "desc" }
        });

        res.status(200).json({ folders });
    } catch (error) {
        res.status(500).json({ message: "Error in allFolder DashboardController" });
    }
};

async function getChildren(req,res) {
    const folderId = Number(req.params.id);

    const [folders, files] = await Promise.all([
        prisma.folder.findMany({ where: { parentId: folderId } }),
        prisma.file.findMany({ where: { folderId } }),
    ]);
    res.json({ folders, files });    
}

module.exports = { dashboard, addFolder,getChildren };
