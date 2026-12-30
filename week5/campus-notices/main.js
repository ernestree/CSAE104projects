
// STEP 1: CHECK LOGGED-IN USER

const user = JSON.parse(
    sessionStorage.getItem("user")
);

if (!user) {
    location.replace("splash.html");
} else {

    // STEP 2: GET HTML ELEMENTS

    const list = document.querySelector("#list");
    const status = document.querySelector("#status");
    const retryButton = document.querySelector("#retryButton");
    const search = document.querySelector("#search");
    const categoryFilter = document.querySelector("#categoryFilter");
    const postForm = document.querySelector("#postForm");

    // STEP 3: STORE NOTICES IN MEMORY

    let notices = [];
    let customNotices = [];
    let deletedNoticeIds = [];

    // STEP 4: FETCH NOTICES FROM JSON

    async function loadNotices() {

        status.textContent = "Loading notices...";
        retryButton.hidden = true;
        list.innerHTML = "";

        try {

            const response = await fetch("./notices.json");

            if (!response.ok) {
                throw new Error("Unable to load notices.");
            }

            const data = await response.json();

            if (!Array.isArray(data)) {
                throw new Error("Invalid notices data.");
            }

            notices = data;

            status.textContent = "";
            filterNotices();

        } catch (error) {

            console.error("Error loading notices:", error);

            status.textContent =
                "Failed to load notices. Please try again.";

            retryButton.hidden = false;
            list.innerHTML = "";

        }
    }

    // STEP 5: RETRY BUTTON

    retryButton.addEventListener("click", loadNotices);

    // STEP 6: GET ALL NOTICES

    function getAllNotices() {

        const remainingNotices = notices.filter(
            (n) => !deletedNoticeIds.includes(n.id)
        );

        return [
            ...customNotices,
            ...remainingNotices
        ];
    }

    // STEP 7: DISPLAY NOTICE CARDS

    function render(items) {

        list.innerHTML = "";

        if (items.length === 0) {

            const empty = document.createElement("li");
            empty.textContent = "No notices found.";
            list.appendChild(empty);

            return;
        }

        items.forEach((n) => {

            const li = document.createElement("li");

            const title = document.createElement("h3");
            title.textContent = n.title;

            const category = document.createElement("p");
            category.textContent = "Category: " + n.category;

            const date = document.createElement("p");
            date.textContent = "Date: " + n.date;

            const message = document.createElement("p");
            message.textContent = n.message;

            li.appendChild(title);
            li.appendChild(category);
            li.appendChild(date);
            li.appendChild(message);

            // DELETE BUTTON

            const deleteButton = document.createElement("button");

            deleteButton.textContent = "Delete";
            deleteButton.className = "delete-btn";

            deleteButton.addEventListener("click", () => {

                const confirmed = confirm(
                    "Are you sure you want to delete this notice?"
                );

                if (confirmed) {

                    if (n.isCustom) {

                        customNotices = customNotices.filter(
                            (item) => item.id !== n.id
                        );

                    } else {

                        deletedNoticeIds.push(n.id);

                    }

                    filterNotices();
                }
            });

            li.appendChild(deleteButton);
            list.appendChild(li);

        });
    }

    // STEP 8: SEARCH AND CATEGORY FILTER

    function filterNotices() {

        const text = search.value.toLowerCase();
        const selectedCategory = categoryFilter.value;

        const matches = getAllNotices().filter((n) => {

            const matchesSearch =
                n.title.toLowerCase().includes(text) ||
                n.category.toLowerCase().includes(text) ||
                n.message.toLowerCase().includes(text);

            const matchesCategory =
                selectedCategory === "All" ||
                n.category === selectedCategory;

            return matchesSearch && matchesCategory;

        });

        render(matches);
    }

    search.addEventListener("input", filterNotices);

    categoryFilter.addEventListener(
        "change",
        filterNotices
    );

    // STEP 9: POST A NOTICE

    postForm.addEventListener("submit", (event) => {

        event.preventDefault();

        const title = document.querySelector("#title").value.trim();
        const category = document.querySelector("#category").value;
        const dateValue = document.querySelector("#date").value;
        const message = document.querySelector("#message").value.trim();
        const email = document.querySelector("#email").value.trim();

        if (!title || !dateValue || !message || !email) {

            alert("Please complete all fields.");
            return;

        }

        const formattedDate = new Date(
            dateValue + "T00:00:00"
        ).toLocaleDateString("en-GB", {
            day: "numeric",
            month: "long",
            year: "numeric"
        });

        const newNotice = {

            id: Date.now(),
            title: title,
            category: category,
            date: formattedDate,
            message: message,
            isCustom: true

        };

        customNotices.unshift(newNotice);

        postForm.reset();
        search.value = "";
        categoryFilter.value = "All";

        filterNotices();

        alert("Notice posted successfully!");

    });

    // STEP 10: ACCOUNT BUTTONS

    const welcome = document.querySelector("#welcome");
    const registerLink = document.querySelector("#registerLink");
    const loginLink = document.querySelector("#loginLink");
    const logoutButton = document.querySelector("#logout");

    welcome.textContent = user.name;

    registerLink.hidden = true;
    loginLink.hidden = true;
    logoutButton.hidden = false;

    logoutButton.addEventListener("click", () => {

        sessionStorage.removeItem("user");
        location.href = "welcome.html";

    });

    // LOAD NOTICES WHEN PAGE STARTS

    loadNotices();

}


// STEP 11: DARK MODE TOGGLE

const themeToggle = document.querySelector("#themeToggle");

const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {

    document.body.classList.add("dark-mode");
    themeToggle.textContent = "☀️ Light Mode";

} else {

    themeToggle.textContent = "🌙 Dark Mode";

}

themeToggle.addEventListener("click", () => {

    document.body.classList.toggle("dark-mode");

    const isDarkMode =
        document.body.classList.contains("dark-mode");

    if (isDarkMode) {

        localStorage.setItem("theme", "dark");
        themeToggle.textContent = "☀️ Light Mode";

    } else {

        localStorage.setItem("theme", "light");
        themeToggle.textContent = "🌙 Dark Mode";

    }

});
