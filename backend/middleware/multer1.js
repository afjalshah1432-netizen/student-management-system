import multer from "multer";

const storage=multer.diskStorage({
    destination:(req,file,cb)=>{
        cb(null,"uploads");
    },
    filename:(req,file,cb)=>{
        cb(null,Date.now()+"-"+file.originalname);
    }
});

const upload=multer({storage:storage,
        limits:{
            fileSize:1024*1024*10
        },
        fileFilter:(req,file,cb)=>{
            if(file.mimetype.startsWith("image")){
                cb(null,true)
            }
            else{
                cb(new Error("only image allowed"),false);
            }
        }
    });

export default upload;