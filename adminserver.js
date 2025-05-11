const express = require('express');
const mongoose = require('mongoose');
const multer = require('multer');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();


app.use(cors());
app.use(express.json());
app.use('/uploads', express.static('uploads'));

mongoose.connect('mongodb://127.0.0.1:27017/noticeBoardDB', {
    useNewUrlParser: true,
    useUnifiedTopology: true
})
.then(() => console.log('MongoDB Connected'))
.catch(err => console.log('MongoDB Error:', err));


const NoticeSchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: { type: String, required: true },
    category: { type: String, required: true },
    file: String,
    createdAt: { type: Date, default: Date.now }
});

const Notice = mongoose.model('Notice', NoticeSchema);


const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        const uploadDir = path.join(__dirname, 'uploads');
        if (!fs.existsSync(uploadDir)) {
            fs.mkdirSync(uploadDir);
        }
        cb(null, uploadDir);
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + '-' + file.originalname);
    }
});

const upload = multer({ 
    storage: storage,
    fileFilter: (req, file, cb) => {
        const filetypes = /jpeg|jpg|png|gif|pdf/;
        const extname = filetypes.test(path.extname(file.originalname).toLowerCase());
        const mimetype = filetypes.test(file.mimetype);
        if (extname && mimetype) {
            return cb(null, true);
        }
        cb(new Error('Only images and PDFs are allowed'));
    }
});


app.post('/notices', upload.single('file'), async (req, res) => {
    try {
        const { title, description, category } = req.body;
        const filePath = req.file ? '/uploads/' + req.file.filename : null;
        
        const newNotice = new Notice({
            title,
            description,
            category,
            file: filePath
        });

        await newNotice.save();
        res.status(201).json(newNotice);
    } catch (err) {
        console.error(err);
        if (req.file) {
            fs.unlinkSync(path.join(__dirname, 'uploads', req.file.filename));
        }
        res.status(400).json({ error: err.message });
    }
});

// Get All Notices
app.get('/notices', async (req, res) => {
    try {
        const notices = await Notice.find().sort({ createdAt: -1 });
        res.json(notices);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Failed to fetch notices' });
    }
});

// Get Single Notice
app.get('/notices/:id', async (req, res) => {
    try {
        const notice = await Notice.findById(req.params.id);
        if (!notice) return res.status(404).json({ error: 'Notice not found' });
        res.json(notice);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Failed to fetch notice' });
    }
});

// Update Notice
app.put('/notices/:id', upload.single('file'), async (req, res) => {
    try {
        const { title, description, category } = req.body;
        const updateData = { title, description, category };

        if (req.file) {
            updateData.file = '/uploads/' + req.file.filename;
            
            // Delete old file
            const oldNotice = await Notice.findById(req.params.id);
            if (oldNotice?.file) {
                const oldPath = path.join(__dirname, oldNotice.file);
                if (fs.existsSync(oldPath)) {
                    fs.unlinkSync(oldPath);
                }
            }
        }

        const updatedNotice = await Notice.findByIdAndUpdate(
            req.params.id,
            updateData,
            { new: true }
        );

        if (!updatedNotice) {
            return res.status(404).json({ error: 'Notice not found' });
        }

        res.json(updatedNotice);
    } catch (err) {
        console.error(err);
        if (req.file) {
            fs.unlinkSync(path.join(__dirname, 'uploads', req.file.filename));
        }
        res.status(400).json({ error: err.message });
    }
});

// Delete Notice
app.delete('/notices/:id', async (req, res) => {
    try {
        const notice = await Notice.findByIdAndDelete(req.params.id);
        
        if (!notice) {
            return res.status(404).json({ error: 'Notice not found' });
        }

        // Delete associated file
        if (notice.file) {
            const filePath = path.join(__dirname, notice.file);
            if (fs.existsSync(filePath)) {
                fs.unlinkSync(filePath);
            }
        }

        res.json({ message: 'Notice deleted successfully' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Failed to delete notice' });
    }
});

// Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));