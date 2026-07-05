// In this part we will be working with the file system module for folders
const fs = require("fs");

fs.mkdir("node-tutorial", (err) => {
  if (err) console.log(err);
  else {
    fs.writeFile('./node-tutorial/example1.txt', '123', (err) => {
        if(err) 
            console.log(err)
        else 
            console.log("file created successfully")
    })
  }
});

// fs.rmdir() will only work if the directory is empty


/* We can use fs.readDie() to get an array of all the files inside a directory
and then run a for loop to delete all of them */