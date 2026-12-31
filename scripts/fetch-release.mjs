import { updateReleaseSnapshot } from './release-snapshot.mjs';

const snapshot = await updateReleaseSnapshot();
console.log(`Release metadata: ${snapshot.tag} (${snapshot.source})`);
