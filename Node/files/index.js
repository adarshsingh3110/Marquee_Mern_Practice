// const fs = require("fs");
// const path = require("path");

// //1.Read (sync)
// let data = fs.readFileSync(path.join(__dirname, "data.txt"), "utf-8");
// console.log(data);
// console.log("Reading successfully");

// // 2. Write (sync)
// fs.writeFileSync(path.join(__dirname, "user.txt"), "Adarsh");
// console.log("written successfully");

// // 3. Rename (sync)
// fs.renameSync(
//     path.join(__dirname, "user.txt"),
//     path.join(__dirname, "student.txt")
// );
// console.log("rename successfully");

// // 4. Append (sync)
// // fs.appendFileSync(path.join(__dirname, "student.txt"), "\nNew Line");
// // console.log("appended successfully");

// // 5. Delete (sync)
// // fs.unlinkSync(path.join(__dirname, "student.txt"));
// // console.log("deleted successfully");

// // 6. Write (async, callback)
// fs.writeFile(path.join(__dirname, "employee.txt"), "Dumy Data", (err) => {
//     if (err) return console.log(err);
//     console.log("employee.txt written");
// });
const fs = require("fs");
const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function menu() {
    console.log(`


1. Create File
2. Read File
3. Update File
4. Append File
5. Delete File
6. Rename File
    `);

    rl.question("Enter your choice: ", (choice) => {

        switch (choice) {

            case "1":
                rl.question("Enter filename: ", (name) => {
                    rl.question("Enter content: ", (data) => {
                        fs.writeFile(name, data, (err) => {
                            if (err) console.log(err.message);
                            else console.log("File created!");
                            menu();
                        });
                    });
                });
                break;

            case "2":
                rl.question("Enter filename: ", (name) => {
                    fs.readFile(name, "utf-8", (err, data) => {
                        if (err) console.log(err.message);
                        else console.log("Content:", data);
                        menu();
                    });
                });
                break;

            case "3":
                rl.question("Enter filename: ", (name) => {
                    rl.question("Enter new content: ", (data) => {
                        fs.writeFile(name, data, (err) => {
                            if (err) console.log(err.message);
                            else console.log("File updated!");
                            menu();
                        });
                    });
                });
                break;

            case "4":
                rl.question("Enter filename: ", (name) => {
                    rl.question("Enter content: ", (data) => {
                        fs.appendFile(name, "\n" + data, (err) => {
                            if (err) console.log(err.message);
                            else console.log("Content appended!");
                            menu();
                        });
                    });
                });
                break;

            case "5":
                rl.question("Enter filename: ", (name) => {
                    fs.unlink(name, (err) => {
                        if (err) console.log(err.message);
                        else console.log("File deleted!");
                        menu();
                    });
                });
                break;

            case "6":
                rl.question("Enter old filename: ", (oldName) => {
                    rl.question("Enter new filename: ", (newName) => {
                        fs.rename(oldName, newName, (err) => {
                            if (err) console.log(err.message);
                            else console.log("File renamed!");
                            menu();
                        });
                    });
                });
                break;
        }
    });
}

menu();