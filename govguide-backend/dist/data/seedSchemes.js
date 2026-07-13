"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.seedSchemesIfNeeded = seedSchemesIfNeeded;
const Scheme_1 = require("../models/Scheme");
const mockSchemes_1 = require("./mockSchemes");
async function seedSchemesIfNeeded() {
    const isValidHttpUrl = (value) => {
        try {
            const url = new URL(value);
            return url.protocol === 'http:' || url.protocol === 'https:';
        }
        catch {
            return false;
        }
    };
    const operations = mockSchemes_1.mockSchemes.map(({ id, _id, ...scheme }) => {
        if (!isValidHttpUrl(scheme.officialLink)) {
            throw new Error(`Invalid official URL for ${scheme.name}: ${scheme.officialLink}`);
        }
        return {
            updateOne: {
                filter: { name: scheme.name },
                update: {
                    $set: {
                        ...scheme,
                        lastUpdated: new Date(scheme.lastUpdated),
                        deadline: scheme.deadline ? new Date(scheme.deadline) : undefined,
                    }
                },
                upsert: true,
            }
        };
    });
    await Scheme_1.Scheme.bulkWrite(operations, { ordered: false });
    console.log(`Synced ${mockSchemes_1.mockSchemes.length} Gujarat scheme records`);
}
