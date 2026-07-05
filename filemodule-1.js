// In this part we will be working with the file system module for folders
const fs = require("fs");

fs.mkdir("node-tutorial", (err) => {
  if (err) console.log(err);
  else {
    console.log("folder created successfully");
    fs.rmdir('node-tutorial')
  }
});

