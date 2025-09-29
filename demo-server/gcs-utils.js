// GCS utility for both real and emulator
const { Storage } = require('@google-cloud/storage');

const GCS_BUCKET_NAME = process.env.GCS_BUCKET_NAME || 'eval-baseline-outputs-20250928';
const USE_GCS_EMULATOR = process.env.USE_GCS_EMULATOR === 'true' || process.env.USE_MOCK_CLOUD === 'true';

// Configure storage client
const storageOptions = {};
if (USE_GCS_EMULATOR) {
    storageOptions.apiEndpoint = 'http://localhost:4443';
    storageOptions.projectId = 'demo-project';
    storageOptions.useAuthWithCustomEndpoint = false;
}
const storage = new Storage(storageOptions);
const bucket = storage.bucket(GCS_BUCKET_NAME);

async function listFiles() {
    const [files] = await bucket.getFiles();
    return files.map(f => f.name);
}

async function uploadFile(localPath, destName) {
    await bucket.upload(localPath, { destination: destName });
}

async function downloadFile(fileName, destPath) {
    const file = bucket.file(fileName);
    await file.download({ destination: destPath });
}

module.exports = {
    listFiles,
    uploadFile,
    downloadFile,
};
