"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const mongoose_1 = __importDefault(require("mongoose"));
const cors_1 = __importDefault(require("cors"));
const dotenv_1 = __importDefault(require("dotenv"));
const authRoutes_1 = __importDefault(require("./routes/authRoutes"));
const schemeRoutes_1 = __importDefault(require("./routes/schemeRoutes"));
const seedSchemes_1 = require("./data/seedSchemes");
dotenv_1.default.config();
const app = (0, express_1.default)();
const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/schemesetu';
mongoose_1.default.set('bufferCommands', false);
app.use((0, cors_1.default)());
app.use(express_1.default.json());
// Routes
app.use('/api/auth', authRoutes_1.default);
app.use('/api/schemes', schemeRoutes_1.default);
app.get('/api/health', (_req, res) => {
    res.status(200).json({
        status: 'OK',
        message: 'API is running',
        database: mongoose_1.default.connection.readyState === 1 ? 'connected' : 'offline',
    });
});
mongoose_1.default.connect(MONGODB_URI)
    .then(async () => {
    console.log('Connected to MongoDB');
    await (0, seedSchemes_1.seedSchemesIfNeeded)();
})
    .catch((error) => {
    console.error('MongoDB connection error:', error.message);
    console.log('Continuing with in-memory demo data.');
});
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
