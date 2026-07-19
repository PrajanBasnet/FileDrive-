const { prisma } = require("../lib/prisma");

// const dashboard = async(req,res) =>{
//     try {
//         return res.status(200).json({message:"success"})
//     } catch (error) {
//        return  res.status(500).json({message:"Error"})
//     }
// }

const addFolder = async(req,res) =>{
    try {
        const { folderName } = req.body;
        const addFolder = await prisma.folder.create({
            data:{
                name:folderName,
                userId:req.user.id
            }
        });

        res.status(201).json({message:"Sucessfully Created Folder"});
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

const dashboard = async(req,res) =>{
    try {
        const folder = await prisma.folder.findMany({
            where:{
                userId:req.user.id,
                parentId:null
            },
            orderBy:{ createdAt:'desc'}
        });
        res.status(200).json({folder});
    } catch (error) {
        res.status(500).json({message:"Error in allFolder DashboardController"});
    }
}


module.exports = { dashboard,addFolder }