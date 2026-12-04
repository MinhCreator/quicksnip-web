const multer = require("multer");
const path = require("path");
const { v4: uuidv4 } = require("uuid");

// Disk storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    cb(null, `${uuidv4()}${ext}`);
  },
});

// File filter
const fileFilter = (req, file, cb) => {
  const allowed = [".jpg", ".jpeg", ".png", ".gif", ".pdf"];
  const ext = path.extname(file.originalname).toLowerCase();

  if (allowed.includes(ext)) {
    cb(null, true);
  } else {
    cb(new Error(`File type ${ext} is not allowed`), false);
  }
};

const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
});

// Usage in route:
// router.post('/upload', authenticate, upload.single('avatar'), controller.uploadAvatar);
// router.post('/uploads', authenticate, upload.array('files', 5), controller.uploadFiles);

// Route handler:
exports.uploadAvatar = asyncHandler(async (req, res) => {
  if (!req.file) throw AppError.badRequest("No file uploaded");

  res.json({
    success: true,
    data: {
      filename: req.file.filename,
      size: req.file.size,
      mimetype: req.file.mimetype,
      url: `/uploads/${req.file.filename}`,
    },
  });
});
