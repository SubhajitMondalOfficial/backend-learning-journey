import multer from "multer" 

// file upload destination and filename configuration

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
    cb(null, "./public/temp")
},
    filename: function (req, file, cb) { 
        cb(null, file.originalname) 
  }
})

export const upload = multer({ 
    storage,
})
