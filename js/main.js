const data = [
    {
        img: "../images/image.webp",
        title: "Depal Sl03",
        text: "chiroyli moshina",
        narx: 320000
    }
]

const userList = document.getElementById("userList");

function addUser() {
    let result = "";
    data.forEach((user, index) => {
        result += `
        <li class="item">
            <div class="card">
                <img class="img" src="${user.img}">
                <h1 class="title">${user.title}</h1>
                <p class="text">${user.text}</p>
                <p class="text__name">${user.narx}</p>
                <h1 class="number">0</h1>
                <div class="buttons">card
                    <button class="ayir">-</button>
                    <button class="sub">RESET</button>
                    <button class="qowiw">+</button>
                </div>
            </div>
        </li>
        `;
    });
    userList.innerHTML = result;

    const cards = userList.querySelectorAll(".card");
    cards.forEach(card => {
        let number = card.querySelector(".number");
        let ayir = card.querySelector(".ayir");
        let sub = card.querySelector(".sub");
        let qowiw = card.querySelector(".qowiw");

        let count = 0;

        qowiw.addEventListener("click", () => {
            count++;
            number.textContent = count;
        });

        ayir.addEventListener("click", () => {
            count--;
            number.textContent = count;
        });

        sub.addEventListener("click", () => {
            count = 0;
            number.textContent = count;
        });
    });
}

addUser();
