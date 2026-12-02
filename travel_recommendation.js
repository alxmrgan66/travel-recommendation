const input = document.getElementById("searchInput");
const results = document.getElementById("results");

async function searchRecommendations() {
    const keyword = input.value.trim().toLowerCase();
    results.innerHTML = "";

    try {
        const response = await fetch("travel_recommendation_api.json");
        if (!response.ok) throw new Error("Unable to load destinations");

        const data = await response.json();
        let matches = [];

        if (["beach", "beaches"].includes(keyword)) {
            matches = data.beaches;
        } else if (["temple", "temples"].includes(keyword)) {
            matches = data.temples;
        } else if (["country", "countries"].includes(keyword)) {
            matches = data.countries;
        } else if (keyword) {
            matches = Object.values(data).flat().filter(item =>
                item.name.toLowerCase().includes(keyword)
            );
        }

        if (!matches.length) {
            results.textContent = "No destinations found. Try beach, temple or country.";
            return;
        }

        matches.forEach(item => {
            const card = document.createElement("article");
            card.className = "destination";

            const img = document.createElement("img");
            img.src = item.imageUrl;
            img.alt = item.name;

            const content = document.createElement("div");
            const title = document.createElement("h2");
            title.textContent = item.name;

            const description = document.createElement("p");
            description.textContent = item.description;

            content.append(title, description);
            card.append(img, content);
            results.appendChild(card);
        });
    } catch (error) {
        results.textContent = error.message;
    }
}

document.getElementById("searchBtn")
    .addEventListener("click", searchRecommendations);

document.getElementById("clearBtn")
    .addEventListener("click", () => {
        input.value = "";
        results.innerHTML = "";
        input.focus();
    });

input.addEventListener("keydown", event => {
    if (event.key === "Enter") searchRecommendations();
});
