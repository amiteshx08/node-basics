// Readable and Writable streams
const fs = require("fs");

const readStream = fs.createReadStream("./example.txt", "utf-8");
const writeStream = fs.createWriteStream("./example2.txt");
readStream.on("data", (chunk) => {
  writeStream.write(chunk);
});

// Stream uses a small buffer, which allows us to read the file in chunks.
// Stream are also instances of the Events class.
// We should use streams for large files, as it breaks down the file into chunks.