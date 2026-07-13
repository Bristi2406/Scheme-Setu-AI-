"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const schemeController_1 = require("../controllers/schemeController");
const authMiddleware_1 = require("../middleware/authMiddleware");
const router = express_1.default.Router();
router.get('/', schemeController_1.getSchemes);
router.get('/search', authMiddleware_1.optionalProtect, schemeController_1.searchSchemes);
router.get('/recommended', authMiddleware_1.protect, schemeController_1.getRecommendedSchemes);
router.get('/saved', authMiddleware_1.protect, schemeController_1.getSavedSchemes);
router.get('/recently-viewed', authMiddleware_1.protect, schemeController_1.getRecentlyViewedSchemes);
router.post('/save/:id', authMiddleware_1.protect, schemeController_1.saveScheme);
router.delete('/save/:id', authMiddleware_1.protect, schemeController_1.removeSavedScheme);
router.get('/:id', authMiddleware_1.optionalProtect, schemeController_1.getSchemeById);
router.post('/', authMiddleware_1.protect, schemeController_1.createScheme);
exports.default = router;
