function createProject(){

    let projectName =
    document.getElementById("projectName").value;

    let goalAmount =
    document.getElementById("goalAmount").value;

    if(projectName === "" || goalAmount === ""){

        alert("Please fill all fields");

        return;
    }

    let projectCard =
    document.createElement("div");

    projectCard.classList.add("project-card");

    projectCard.innerHTML = `

    <h3>${projectName}</h3>

    <p class="goal">
    Funding Goal: ₹${goalAmount}
    </p>

    <p>
    Raised: ₹<span class="raised">
    0
    </span>
    </p>

    <div class="progress-container">

        <div class="progress">

        </div>

    </div>

    <p>
    <span class="percent">
    0
    </span>% Funded
    </p>

    <button
    class="donate-btn"
    onclick="donate(this,${goalAmount})">

    Donate ₹500

    </button>

    `;

    document
    .getElementById("projects")
    .appendChild(projectCard);

    document
    .getElementById("projectName")
    .value = "";

    document
    .getElementById("goalAmount")
    .value = "";
}

function donate(button,goal){

    let card =
    button.parentElement;

    let raised =
    card.querySelector(".raised");

    let progress =
    card.querySelector(".progress");

    let percent =
    card.querySelector(".percent");

    let currentRaised =
    parseInt(raised.innerText);

    currentRaised += 500;

    raised.innerText =
    currentRaised;

    let percentage =
    (currentRaised / goal) * 100;

    if(percentage > 100){

        percentage = 100;
    }

    progress.style.width =
    percentage + "%";

    percent.innerText =
    Math.floor(percentage);

    if(percentage >= 100){

        button.innerText =
        "Goal Reached 🎉";

        button.disabled = true;
    }
}