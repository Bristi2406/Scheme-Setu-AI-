import { Scheme } from '../models/Scheme';
import { mockSchemes } from './mockSchemes';

export async function seedSchemesIfNeeded() {
  const isValidHttpUrl = (value: string) => {
    try {
      const url = new URL(value);
      return url.protocol === 'http:' || url.protocol === 'https:';
    } catch {
      return false;
    }
  };

  const operations = mockSchemes.map(({ id, _id, ...scheme }) => {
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

  await Scheme.bulkWrite(operations, { ordered: false });

  console.log(`Synced ${mockSchemes.length} Gujarat scheme records`);
}
