const fs = require("fs");
const path = require("path");

//Create Folder
fs.mkdir(path.join(__dirname, "/test"), {}, (err) => {
  if (err) throw err;
  console.log("Folder created");
});

//Create and Write
fs.writeFile(
  path.join(__dirname, "/test", "hello.txt"),
  "Hello World! ",
  (err) => {
    if (err) throw err;
    console.log("Written");
    //Append File
    fs.appendFile(
      path.join(__dirname, "/test", "hello.txt"),
      "I love Node.js",
      (err) => {
        if (err) throw err;
        console.log("Appended");
      },
    );
  },
);

//Read File
fs.readFile(path.join(__dirname, "/test", "hello.txt"), "utf8", (err, data) => {
  if (err) throw err;
  console.log(data);
});

//Rename File
fs.rename(
  path.join(__dirname, "/test", "hello.txt"),
  path.join(__dirname, "/test", "world.txt"),
  (err) => {
    if (err) throw err;
    console.log("File renamed");
  },
);
