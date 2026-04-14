const { workerData, parentPort } = require('worker_threads');
const sharp = require('sharp');

(async () => {
    try {
        await sharp(workerData.input)
            .resize(300, 300) // resize image
            .toFormat('webp') // convert format
            .toFile(workerData.output);

        parentPort.postMessage('✅ Image processed successfully');
    } catch (err) {
        parentPort.postMessage('❌ Error: ' + err.message);
    }
})();