// Working with the File System Module
const fs = require("fs");

// creating a file
fs.writeFile("example.txt", "This an example file", (err) => {
  if (err) {
    console.log(err);
  } else {
    console.log("File successfully created");
    // reading the contents of the file
    fs.readFile("example.txt", "utf-8", (err, file) => {
      if (err) {
        console.log(err);
      } else {
        console.log(file);
      }
    });
  }
});

// fs.appendFile() is used for appending / updating the contents of the file
// fs.rename() is used to rename the file 
// fs.unlink() is used to delete the file permanently
