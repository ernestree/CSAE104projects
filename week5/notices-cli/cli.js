const fs = require("fs");

const FILE = "notices.json";

function loadNotices() {
    const data = fs.readFileSync(FILE, "utf8");
    return JSON.parse(data);
}

function saveNotices(notices) {
    fs.writeFileSync(FILE, JSON.stringify(notices, null, 2));
}

const command = process.argv[2];

if (command === "list") {
    const notices = loadNotices();

    console.log("Campus Notices:");

    notices.forEach((notice) => {
        console.log(`${notice.id}. ${notice.title}`);
        console.log(notice.message);
        console.log("--------------------");
    });

} else if (command === "add") {
    const title = process.argv[3];
    const message = process.argv.slice(4).join(" ");

    if (!title || !message) {
        console.log('Usage: node cli.js add "Title" "Message"');
    } else {
        const notices = loadNotices();

        const newNotice = {
            id: notices.length + 1,
            title: title,
            message: message
        };

        notices.push(newNotice);
        saveNotices(notices);

        console.log("Notice added successfully!");
    }

} else {
    console.log("Unknown command.");
    console.log("Available commands: list, add");
}