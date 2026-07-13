"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getRecentlyViewedSchemes = exports.removeSavedScheme = exports.saveScheme = exports.getSavedSchemes = exports.getRecommendedSchemes = exports.createScheme = exports.getSchemeById = exports.searchSchemes = exports.getSchemes = void 0;
const mongoose_1 = __importDefault(require("mongoose"));
const Scheme_1 = require("../models/Scheme");
const User_1 = require("../models/User");
const mockSchemes_1 = require("../data/mockSchemes");
const DEFAULT_PAGE_SIZE = 10;
const toComparable = (value) => value?.trim().toLowerCase() || '';
const asBoolean = (value) => value === true || value === 'true' || value === '1' || value === 'yes';
const asNumber = (value) => {
    const parsed = Number(value);
    return Number.isFinite(parsed) ? parsed : undefined;
};
const includesComparable = (values, target) => {
    const normalizedTarget = toComparable(target);
    if (!values?.length || !normalizedTarget)
        return false;
    return values.some((value) => {
        const normalized = toComparable(value);
        return normalized === normalizedTarget || normalized.includes(normalizedTarget) || normalizedTarget.includes(normalized);
    });
};
const textMatches = (scheme, query) => {
    if (!query)
        return true;
    const criteria = scheme.eligibilityCriteria || {};
    const textValues = [
        scheme.name,
        scheme.title,
        scheme.description,
        scheme.category,
        scheme.department,
        scheme.state,
        scheme.applicationProcess,
        ...(scheme.benefits || []),
        ...(scheme.requiredDocuments || []),
        ...(criteria.districts || []),
        ...(criteria.occupations || []),
        ...(criteria.caste || []),
        ...(criteria.interests || []),
        criteria.gender,
    ];
    return textValues
        .filter(Boolean)
        .some((value) => toComparable(String(value)).includes(query));
};
const userInterests = (profile) => [
    profile.startupInterest ? 'startup' : '',
    profile.loanInterest ? 'loan' : '',
    profile.scholarshipInterest ? 'scholarship' : '',
    profile.housingInterest ? 'housing' : '',
    profile.healthcareInterest ? 'healthcare' : '',
    profile.pensionInterest ? 'pension' : '',
].filter(Boolean);
const addRule = (passed, passedMessage, missingMessage, result, weight = 1) => {
    result.total += weight;
    if (passed) {
        result.matched += weight;
        result.whyEligible.push(passedMessage);
    }
    else {
        result.missingRequirements.push(missingMessage);
    }
};
const evaluateScheme = (scheme, profile = {}) => {
    const criteria = scheme.eligibilityCriteria || {};
    const result = {
        matched: 0,
        total: 0,
        whyEligible: [],
        missingRequirements: [],
    };
    if (scheme.state === 'Gujarat') {
        addRule(!profile.state || toComparable(profile.state) === 'gujarat', 'Gujarat resident or Gujarat scheme selected', 'State should be Gujarat', result);
    }
    if (criteria.minAge) {
        addRule(Boolean(profile.age && profile.age >= criteria.minAge), `Age is at least ${criteria.minAge}`, `Minimum age ${criteria.minAge} required`, result, 1.25);
    }
    if (criteria.maxAge) {
        addRule(Boolean(profile.age && profile.age <= criteria.maxAge), `Age is within ${criteria.maxAge}`, `Maximum age ${criteria.maxAge} required`, result, 1.25);
    }
    if (criteria.maxIncome) {
        addRule(Boolean(profile.income && profile.income <= criteria.maxIncome), `Income is below Rs. ${criteria.maxIncome.toLocaleString('en-IN')}`, `Income should be below Rs. ${criteria.maxIncome.toLocaleString('en-IN')}`, result, 1.5);
    }
    if (criteria.districts?.length) {
        addRule(includesComparable(criteria.districts, profile.district), 'District is eligible', `Eligible districts: ${criteria.districts.join(', ')}`, result);
    }
    else if (profile.district) {
        result.whyEligible.push('Available across Gujarat districts');
    }
    if (criteria.occupations?.length) {
        addRule(includesComparable(criteria.occupations, profile.occupation), 'Occupation matches scheme criteria', `Occupation should match: ${criteria.occupations.join(', ')}`, result);
    }
    if (profile.education && toComparable(`${scheme.category} ${scheme.department} ${scheme.description}`).includes('student')) {
        result.matched += 0.5;
        result.total += 0.5;
        result.whyEligible.push('Education details support a student-focused scheme');
    }
    if (criteria.gender) {
        addRule(toComparable(profile.gender) === toComparable(criteria.gender), `Gender matches ${criteria.gender}`, `Gender should be ${criteria.gender}`, result, 1.25);
    }
    if (criteria.caste?.length) {
        addRule(includesComparable(criteria.caste, profile.caste), 'Caste/category certificate matches', `Eligible caste/category: ${criteria.caste.join(', ')}`, result);
    }
    if (criteria.studentRequired)
        addRule(Boolean(profile.isStudent), 'Student profile matches', 'Applicant should be a student', result, 1.25);
    if (criteria.farmerRequired)
        addRule(Boolean(profile.isFarmer), 'Farmer profile matches', 'Applicant should be a farmer', result, 1.25);
    if (criteria.bplRequired)
        addRule(Boolean(profile.bplStatus), 'BPL status matches', 'BPL status is required', result, 1.25);
    if (criteria.minorityRequired)
        addRule(Boolean(profile.minority), 'Minority status matches', 'Minority status is required', result);
    if (criteria.widowRequired)
        addRule(Boolean(profile.isWidow), 'Widow status matches', 'Widow status is required', result, 1.25);
    if (criteria.seniorCitizenRequired) {
        addRule(Boolean(profile.isSeniorCitizen || (profile.age && profile.age >= 60)), 'Senior citizen requirement matches', 'Senior citizen status is required', result, 1.25);
    }
    if (criteria.businessOwnerRequired)
        addRule(Boolean(profile.isBusinessOwner), 'Business owner profile matches', 'Business owner status is required', result, 1.25);
    if (criteria.disabilityRequired)
        addRule(Boolean(profile.hasDisability), 'Disability status matches', 'Disability certificate/status is required', result, 1.25);
    if (criteria.interests?.length) {
        const interests = userInterests(profile);
        addRule(criteria.interests.some((interest) => interests.includes(toComparable(interest))), 'Interest matches scheme purpose', `Relevant interest needed: ${criteria.interests.join(', ')}`, result);
    }
    const categoryInterestMatch = (profile.scholarshipInterest && toComparable(scheme.category).includes('student')) ||
        (profile.housingInterest && toComparable(scheme.category).includes('housing')) ||
        (profile.healthcareInterest && toComparable(scheme.category).includes('health')) ||
        (profile.pensionInterest && toComparable(`${scheme.category} ${scheme.description}`).includes('pension')) ||
        (profile.startupInterest && toComparable(scheme.category).includes('business'));
    if (categoryInterestMatch) {
        result.total += 0.75;
        result.matched += 0.75;
        result.whyEligible.push('Scheme category aligns with your interests');
    }
    const matchPercentage = result.total === 0 ? 100 : Math.max(0, Math.min(100, Math.round((result.matched / result.total) * 100)));
    return {
        ...scheme,
        matchPercentage,
        whyEligible: result.whyEligible,
        missingRequirements: result.missingRequirements,
    };
};
const getSchemeObjects = async () => {
    if (mongoose_1.default.connection.readyState !== 1)
        return mockSchemes_1.mockSchemes;
    return Scheme_1.Scheme.find({ status: 'active' }).lean();
};
const matchesFlag = (scheme, criteriaKey, categoryWords, requested) => {
    if (!requested)
        return true;
    const criteria = scheme.eligibilityCriteria || {};
    const searchable = toComparable(`${scheme.category} ${scheme.department} ${scheme.description} ${scheme.name}`);
    return Boolean(criteria[criteriaKey]) || categoryWords.some((word) => searchable.includes(word));
};
const filterSchemeObjects = (schemes, req) => {
    const query = toComparable(req.query.query);
    const category = toComparable(req.query.category);
    const district = toComparable(req.query.district);
    const department = toComparable(req.query.department);
    const occupation = toComparable(req.query.occupation);
    const education = toComparable(req.query.education);
    const gender = toComparable(req.query.gender);
    const income = asNumber(req.query.income) ?? asNumber(req.query.maxIncome);
    const minIncome = asNumber(req.query.minIncome);
    const filters = {
        student: asBoolean(req.query.student),
        farmer: asBoolean(req.query.farmer),
        widow: asBoolean(req.query.widow),
        seniorCitizen: asBoolean(req.query.seniorCitizen),
        businessOwner: asBoolean(req.query.businessOwner),
        minority: asBoolean(req.query.minority),
        disability: asBoolean(req.query.disability),
        bplStatus: asBoolean(req.query.bplStatus),
    };
    return schemes.filter((scheme) => {
        const criteria = scheme.eligibilityCriteria || {};
        const normalizedCategory = toComparable(scheme.category);
        const normalizedDepartment = toComparable(scheme.department);
        const matchesQuery = textMatches(scheme, query);
        const matchesCategory = !category || normalizedCategory.includes(category) || textMatches(scheme, category);
        const matchesDepartment = !department || normalizedDepartment.includes(department);
        const matchesDistrict = !district || !criteria.districts?.length || includesComparable(criteria.districts, district);
        const matchesOccupation = !occupation || !criteria.occupations?.length || includesComparable(criteria.occupations, occupation) || textMatches(scheme, occupation);
        const matchesEducation = !education || textMatches(scheme, education) || normalizedCategory.includes('student') || normalizedDepartment.includes('education');
        const matchesGender = !gender || !criteria.gender || toComparable(criteria.gender) === gender;
        const matchesIncome = !income || !criteria.maxIncome || income <= criteria.maxIncome;
        const matchesMinIncome = !minIncome || !criteria.minIncome || minIncome >= criteria.minIncome;
        return (matchesQuery &&
            matchesCategory &&
            matchesDepartment &&
            matchesDistrict &&
            matchesOccupation &&
            matchesEducation &&
            matchesGender &&
            matchesIncome &&
            matchesMinIncome &&
            matchesFlag(scheme, 'studentRequired', ['student', 'education', 'scholarship'], filters.student) &&
            matchesFlag(scheme, 'farmerRequired', ['farmer', 'agriculture', 'khedut'], filters.farmer) &&
            matchesFlag(scheme, 'widowRequired', ['widow', 'ganga swarupa'], filters.widow) &&
            matchesFlag(scheme, 'seniorCitizenRequired', ['senior citizen', 'pension', 'vrudh'], filters.seniorCitizen) &&
            matchesFlag(scheme, 'businessOwnerRequired', ['business', 'msme', 'startup', 'entrepreneur'], filters.businessOwner) &&
            matchesFlag(scheme, 'minorityRequired', ['minority'], filters.minority) &&
            matchesFlag(scheme, 'disabilityRequired', ['disability', 'disabled', 'surdas'], filters.disability) &&
            matchesFlag(scheme, 'bplRequired', ['bpl', 'low-income', 'weaker'], filters.bplStatus));
    });
};
const sortSchemeObjects = (schemes, sort = '') => {
    const sorted = [...schemes];
    switch (sort) {
        case 'deadline':
            return sorted.sort((a, b) => new Date(a.deadline || '2999-12-31').getTime() - new Date(b.deadline || '2999-12-31').getTime());
        case 'updated':
            return sorted.sort((a, b) => new Date(b.lastUpdated || b.updatedAt || 0).getTime() - new Date(a.lastUpdated || a.updatedAt || 0).getTime());
        case 'alphabetical':
            return sorted.sort((a, b) => String(a.title || a.name).localeCompare(String(b.title || b.name)));
        case 'match':
        default:
            return sorted.sort((a, b) => (b.matchPercentage ?? 0) - (a.matchPercentage ?? 0));
    }
};
const paginate = (schemes, req) => {
    const page = Math.max(1, asNumber(req.query.page) || 1);
    const limit = Math.min(50, Math.max(1, asNumber(req.query.limit) || DEFAULT_PAGE_SIZE));
    const total = schemes.length;
    const totalPages = Math.max(1, Math.ceil(total / limit));
    const start = (page - 1) * limit;
    return {
        schemes: schemes.slice(start, start + limit),
        pagination: {
            page,
            limit,
            total,
            totalPages,
            hasPrevious: page > 1,
            hasNext: page < totalPages,
        },
    };
};
const recordSearchHistory = async (req) => {
    if (!req.user || mongoose_1.default.connection.readyState !== 1)
        return;
    const query = String(req.query.query || '').trim();
    const category = String(req.query.category || '').trim();
    const district = String(req.query.district || '').trim();
    const department = String(req.query.department || '').trim();
    if (!query && !category && !district && !department)
        return;
    const entry = { query, category, district, department, searchedAt: new Date() };
    const user = await User_1.User.findById(req.user._id).select('searchHistory');
    if (!user)
        return;
    const nextHistory = [entry, ...(user.searchHistory || []).filter((item) => item.query !== query || item.category !== category || item.district !== district || item.department !== department)].slice(0, 10);
    user.searchHistory = nextHistory;
    await user.save();
};
const getSearchHistory = async (req) => {
    if (!req.user || mongoose_1.default.connection.readyState !== 1)
        return [];
    const user = await User_1.User.findById(req.user._id).select('searchHistory').lean();
    return user?.searchHistory || [];
};
const getSchemes = async (req, res) => {
    try {
        const schemes = await getSchemeObjects();
        const filtered = sortSchemeObjects(filterSchemeObjects(schemes, req), String(req.query.sort || 'alphabetical'));
        if (req.query.page || req.query.limit) {
            res.json(paginate(filtered, req));
            return;
        }
        res.json(filtered);
    }
    catch {
        res.status(500).json({ message: 'Server Error while loading schemes' });
    }
};
exports.getSchemes = getSchemes;
const searchSchemes = async (req, res) => {
    try {
        const schemes = await getSchemeObjects();
        const profile = req.user?.profile;
        const filtered = filterSchemeObjects(schemes, req).map((scheme) => profile ? evaluateScheme(scheme, profile) : scheme);
        const sorted = sortSchemeObjects(filtered, String(req.query.sort || (profile ? 'match' : 'alphabetical')));
        const result = paginate(sorted, req);
        await recordSearchHistory(req);
        res.json({
            ...result,
            searchHistory: await getSearchHistory(req),
        });
    }
    catch {
        res.status(500).json({ message: 'Server Error while searching schemes' });
    }
};
exports.searchSchemes = searchSchemes;
const getSchemeById = async (req, res) => {
    try {
        const schemeId = String(req.params.id);
        let scheme;
        if (mongoose_1.default.connection.readyState !== 1) {
            scheme = mockSchemes_1.mockSchemes.find((item) => item.id === schemeId || item._id === schemeId);
        }
        else {
            scheme = mongoose_1.default.Types.ObjectId.isValid(schemeId)
                ? await Scheme_1.Scheme.findById(schemeId).lean()
                : await Scheme_1.Scheme.findOne({ $or: [{ name: schemeId }, { title: schemeId }] }).lean();
        }
        if (!scheme) {
            res.status(404).json({ message: 'Scheme not found' });
            return;
        }
        if (req.user && mongoose_1.default.connection.readyState === 1 && scheme._id) {
            const viewed = { scheme: scheme._id, viewedAt: new Date() };
            const user = await User_1.User.findById(req.user._id).select('recentlyViewedSchemes');
            if (user) {
                user.recentlyViewedSchemes = [
                    viewed,
                    ...(user.recentlyViewedSchemes || []).filter((item) => String(item.scheme) !== String(scheme._id)),
                ].slice(0, 10);
                await user.save();
            }
        }
        res.json(req.user ? evaluateScheme(scheme, req.user.profile) : scheme);
    }
    catch {
        res.status(500).json({ message: 'Server Error while loading scheme details' });
    }
};
exports.getSchemeById = getSchemeById;
const createScheme = async (req, res) => {
    try {
        if (mongoose_1.default.connection.readyState !== 1) {
            res.status(503).json({ message: 'Database is offline. Start MongoDB to create schemes.' });
            return;
        }
        if (req.user?.role !== 'admin') {
            res.status(403).json({ message: 'Not authorized as admin' });
            return;
        }
        const scheme = await Scheme_1.Scheme.create(req.body);
        res.status(201).json(scheme);
    }
    catch (error) {
        res.status(500).json({ message: 'Server Error while creating scheme', error });
    }
};
exports.createScheme = createScheme;
const getRecommendedSchemes = async (req, res) => {
    try {
        if (!req.user) {
            res.status(401).json({ message: 'Not authorized' });
            return;
        }
        const schemes = await getSchemeObjects();
        const recommended = sortSchemeObjects(schemes
            .map((scheme) => evaluateScheme(scheme, req.user.profile))
            .filter((scheme) => scheme.matchPercentage >= 40), String(req.query.sort || 'match'));
        if (req.query.page || req.query.limit) {
            res.json(paginate(recommended, req));
            return;
        }
        res.json(recommended);
    }
    catch {
        res.status(500).json({ message: 'Server Error while generating recommendations' });
    }
};
exports.getRecommendedSchemes = getRecommendedSchemes;
const getSavedSchemes = async (req, res) => {
    try {
        if (!req.user) {
            res.status(401).json({ message: 'Not authorized' });
            return;
        }
        if (mongoose_1.default.connection.readyState !== 1) {
            res.json([]);
            return;
        }
        const user = await User_1.User.findById(req.user._id).populate('savedSchemes').lean();
        const profile = req.user.profile;
        const savedSchemes = (user?.savedSchemes || []).map((scheme) => evaluateScheme(scheme, profile));
        res.json(savedSchemes);
    }
    catch {
        res.status(500).json({ message: 'Server Error while loading saved schemes' });
    }
};
exports.getSavedSchemes = getSavedSchemes;
const saveScheme = async (req, res) => {
    try {
        if (!req.user) {
            res.status(401).json({ message: 'Not authorized' });
            return;
        }
        const schemeId = String(req.params.id);
        if (mongoose_1.default.connection.readyState !== 1 || !mongoose_1.default.Types.ObjectId.isValid(schemeId)) {
            res.status(400).json({ message: 'A valid MongoDB scheme id is required to save a scheme' });
            return;
        }
        const scheme = await Scheme_1.Scheme.findById(schemeId).lean();
        if (!scheme) {
            res.status(404).json({ message: 'Scheme not found' });
            return;
        }
        await User_1.User.findByIdAndUpdate(req.user._id, { $addToSet: { savedSchemes: scheme._id } });
        res.status(200).json({ message: 'Scheme saved', scheme });
    }
    catch {
        res.status(500).json({ message: 'Server Error while saving scheme' });
    }
};
exports.saveScheme = saveScheme;
const removeSavedScheme = async (req, res) => {
    try {
        if (!req.user) {
            res.status(401).json({ message: 'Not authorized' });
            return;
        }
        const schemeId = String(req.params.id);
        if (mongoose_1.default.connection.readyState !== 1 || !mongoose_1.default.Types.ObjectId.isValid(schemeId)) {
            res.status(400).json({ message: 'A valid MongoDB scheme id is required to remove a saved scheme' });
            return;
        }
        await User_1.User.findByIdAndUpdate(req.user._id, { $pull: { savedSchemes: schemeId } });
        res.status(200).json({ message: 'Scheme removed' });
    }
    catch {
        res.status(500).json({ message: 'Server Error while removing saved scheme' });
    }
};
exports.removeSavedScheme = removeSavedScheme;
const getRecentlyViewedSchemes = async (req, res) => {
    try {
        if (!req.user) {
            res.status(401).json({ message: 'Not authorized' });
            return;
        }
        if (mongoose_1.default.connection.readyState !== 1) {
            res.json([]);
            return;
        }
        const user = await User_1.User.findById(req.user._id)
            .populate('recentlyViewedSchemes.scheme')
            .select('recentlyViewedSchemes')
            .lean();
        const profile = req.user.profile;
        const viewed = (user?.recentlyViewedSchemes || [])
            .map((item) => item.scheme ? evaluateScheme(item.scheme, profile) : null)
            .filter(Boolean);
        res.json(viewed);
    }
    catch {
        res.status(500).json({ message: 'Server Error while loading recently viewed schemes' });
    }
};
exports.getRecentlyViewedSchemes = getRecentlyViewedSchemes;
