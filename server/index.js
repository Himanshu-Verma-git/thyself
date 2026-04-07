const express = require('express');
const fs = require('fs');
const path = require('path');
const matter = require('gray-matter');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');

require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, '../public')));

// Rate Limiting
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100, // Limit each IP to 100 requests per window
    standardHeaders: true,
    legacyHeaders: false,
});
app.use('/api/', limiter);

const loginLimiter = rateLimit({
    windowMs: 60 * 60 * 1000, // 1 hour
    max: 10, // Limit each IP to 10 login attempts per hour
    message: { error: 'Too many login attempts, please try again later.' }
});

// Trust proxy for Nginx/Docker
app.set('trust proxy', 1);

const contentDir = path.join(__dirname, '../content');

// --- Helper: Path Validation ---
const isValidType = (type) => ['blogs', 'projects', 'thoughts'].includes(type);
const isValidId = (id) => {
    if (!id || typeof id !== 'string') return false;
    // Prevent directory traversal: no dots alone, no path separators
    if (id.includes('..') || id.includes('/') || id.includes('\\')) return false;
    return id.endsWith('.md');
};

// --- API Routes: Content Read (Public) ---

// Helper to read directory and parse frontmatter
const getDirContent = (type) => {
    const dirPath = path.join(contentDir, type);
    if (!fs.existsSync(dirPath)) return [];

    const files = fs.readdirSync(dirPath).filter(f => f.endsWith('.md'));
    const items = files.map(filename => {
        const filePath = path.join(dirPath, filename);
        const fileContent = fs.readFileSync(filePath, 'utf8');
        const parsed = matter(fileContent);
        
        // Use file stats for date if not in frontmatter
        const stats = fs.statSync(filePath);
        // Format YYYY-MM-DD
        const dateStr = stats.birthtime.toISOString().split('T')[0];

        return {
            id: filename,
            title: parsed.data.title || filename.replace('.md', ''),
            date: parsed.data.date || dateStr,
            tags: parsed.data.tags || [],
            type: type
        };
    });

    // Sort by date descending
    return items.sort((a, b) => new Date(b.date) - new Date(a.date));
};

// Get list of a specific type (blogs, projects, thoughts)
app.get('/api/content/:type', (req, res) => {
    const { type } = req.params;
    // Prevent directory traversal
    if (!isValidType(type)) {
        return res.status(400).json({ error: 'Invalid content type' });
    }
    
    try {
        const items = getDirContent(type);
        res.json(items);
    } catch (error) {
        console.error("API error reading dir", error);
        res.status(500).json({ error: 'Server error reading content' });
    }
});

// Get single file (from a subfolder)
app.get('/api/content/:type/:id', (req, res) => {
    const { type, id } = req.params;
    if (!isValidType(type) || !isValidId(id)) {
        return res.status(400).json({ error: 'Invalid request' });
    }

    const filePath = path.join(contentDir, type, id);
    if (!fs.existsSync(filePath)) {
        return res.status(404).json({ error: 'File not found' });
    }

    try {
        const fileContent = fs.readFileSync(filePath, 'utf8');
        // We send the raw content. The frontend will parse it or extract frontmatter if needed.
        // For rendering, we usually don't want to show the frontmatter table.
        const parsed = matter(fileContent);
        
        // parsed.content is just the markdown without frontmatter
        res.json({ content: parsed.content, meta: parsed.data });
    } catch (error) {
        res.status(500).json({ error: 'Server error reading file' });
    }
});

// Get root file (home.md, about.md)
app.get('/api/content/:id', (req, res) => {
    const { id } = req.params;
    let filename = id;
    if (!filename.endsWith('.md')) filename += '.md';
    
    // Strict validation for root files
    if (!isValidId(filename)) {
        return res.status(400).json({ error: 'Invalid request' });
    }

    const filePath = path.join(contentDir, filename);
    if (!fs.existsSync(filePath)) {
         return res.status(404).json({ error: 'File not found' });
    }

    try {
        const fileContent = fs.readFileSync(filePath, 'utf8');
        const parsed = matter(fileContent);
        res.json({ content: parsed.content || fileContent, meta: parsed.data });
    } catch (error) {
        res.status(500).json({ error: 'Server error reading file' });
    }
});

// Serve frontend for all other routes (SPA)
app.use((req, res) => {
    res.sendFile(path.join(__dirname, '../public/index.html'));
});

app.listen(PORT, () => {
    console.log(`Backend server running on port ${PORT}`);
});
