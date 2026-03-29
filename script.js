const input = document.querySelector("#search");
const result = document.querySelector("#results");
const toggle = document.querySelector(".checkbox");

toggle.addEventListener("click", () => {
    document.body.style.backgroundColor = toggle.checked ? "black" : "rgb(208, 227, 243)";
    document.body.style.color = toggle.checked ? "white" : "black";
})

let timer;
let savedata;

input.addEventListener("input", () => {
    clearTimeout(timer);
    timer = setTimeout(search, 300);
})

async function search() {
    const intval = input.value;
    if (intval === "") {
        result.textContent = ""
        return;
    }

    result.textContent = "Loading ...";

    try {
        const URL = `https://api.github.com/search/users?q=${intval}`;
        const response = await fetch(URL);
        if (!response.ok) {
            result.textContent = "";
            result.textContent = "User not found";
            return;
        }
        const data = await response.json();
        const item = data.items;


        savedata = item;

        restoredata(savedata);


    } catch (error) {
        result.textContent = "";
        result.textContent = "error";
    }

}

function restoredata(data) {
    result.innerHTML = "";
    let count = 0;
    for (const element of data) {
        const avatar = element.avatar_url;
        const username = element.login;
        const card = document.createElement("div");
        const img = document.createElement("img");
        const hed = document.createElement("h2");
        card.className = "card"
        img.src = avatar;
        img.alt = username;
        img.style.margin = "15px 0";
        img.style.width = "200px";
        hed.textContent = `username: ${username}`;
        card.append(img, hed);
        result.appendChild(card);

        card.addEventListener("click", async () => {
            const url = `https://api.github.com/users/${username}`
            result.textContent = "Loading ...";
            try {
                const secresponse = await fetch(url);
                if (!secresponse.ok) {
                    result.innerHTML = "";
                    result.textContent = "User not found";
                    return;
                }
                const secdata = await secresponse.json();
                const pubrepo = secdata.public_repos;
                const Followers = secdata.followers;
                const Following = secdata.following;
                result.innerHTML = "";
                const back = document.createElement("button");
                const card = document.createElement("div");
                const img = document.createElement("img");
                card.className = "profile"
                img.src = secdata.avatar_url;
                img.alt = username;
                img.style.width = "400px";
                back.textContent = "Back";
                back.style.margin = "20px 0"
                card.style.cursor = "pointer";
                const hed = document.createElement("h3");
                const hed1 = document.createElement("h3");
                const hed2 = document.createElement("h3");
                const hed3 = document.createElement("h3");

                hed.textContent = `username: ${secdata.login}`;
                hed1.textContent = `public_repos: ${pubrepo}`;
                hed2.textContent = `Followers: ${Followers}`;
                hed3.textContent = `Following: ${Following}`;

                card.append(back, img, hed, hed1, hed2, hed3);
                result.appendChild(card);
                back.addEventListener("click", () => {
                    setTimeout(restoredata(savedata), 100);
                });
            } catch (error) {
                result.innerHTML = "";
                result.textContent = "error";
            }

        })

        count++;
        if (count >= 10) break;
    }
}