export function renderAvatar(gameArea) {

    gameArea.innerHTML = "";

    const root = document.createElement("div");
    root.className = "avatar-root";

    root.innerHTML = `
        <div class="avatar-layout">

            <div class="avatar-panel">

                <div class="mission-box">
                    <h2>🎯 Mission</h2>
                    <div id="avatarMission">
                        Press New Mission
                    </div>
                </div>

                <div class="avatar-character">

                    <div class="avatar-head">
                        <div class="avatar-hair" id="avatarHair"></div>
                        <div class="avatar-face">🙂</div>
                    </div>

                    <div class="avatar-body" id="avatarBody"></div>

                    <div class="avatar-arms">
                        <div class="arm"></div>
                        <div class="arm"></div>
                    </div>

                    <div class="avatar-legs">
                        <div class="leg" id="avatarLegLeft"></div>
                        <div class="leg" id="avatarLegRight"></div>
                    </div>

                    <div class="avatar-glasses" id="avatarGlasses">
                        👓
                    </div>

                </div>

            </div>

            <div class="avatar-controls">

                <div class="avatar-section">
                    <h3>Hair</h3>

                    <button data-hair="black">Black</button>
                    <button data-hair="brown">Brown</button>
                    <button data-hair="gold">Blonde</button>
                    <button data-hair="red">Red</button>
                </div>

                <div class="avatar-section">
                    <h3>Hair Length</h3>

                    <button data-hairlength="short">Short</button>
                    <button data-hairlength="medium">Medium</button>
                    <button data-hairlength="long">Long</button>
                </div>

                <div class="avatar-section">
                    <h3>Height</h3>

                    <button data-height="short">Short</button>
                    <button data-height="average">Average</button>
                    <button data-height="tall">Tall</button>
                </div>

                <div class="avatar-section">
                    <h3>Weight</h3>

                    <button data-weight="thin">Thin</button>
                    <button data-weight="average">Average</button>
                    <button data-weight="heavy">Heavy</button>
                </div>

                <div class="avatar-section">
                    <h3>Shirt</h3>

                    <button data-shirt="red">Red</button>
                    <button data-shirt="blue">Blue</button>
                    <button data-shirt="green">Green</button>
                    <button data-shirt="purple">Purple</button>
                </div>

                <div class="avatar-section">
                    <h3>Pants</h3>

                    <button data-pants="navy">Blue</button>
                    <button data-pants="black">Black</button>
                    <button data-pants="brown">Brown</button>
                </div>

                <div class="avatar-section">
                    <h3>Accessory</h3>

                    <button data-glasses="false">None</button>
                    <button data-glasses="true">Glasses</button>
                </div>

                <div class="avatar-section">
                    <button id="newMissionBtn">
                        🎲 New Mission
                    </button>

                    <button id="checkAvatarBtn">
                        ✅ Check
                    </button>
                </div>

                <div class="avatar-section">
                    <div id="avatarResult"></div>
                </div>

            </div>

        </div>
    `;

    gameArea.appendChild(root);

    const avatar = {
        hair: "black",
        hairLength: "medium",
        shirt: "blue",
        pants: "navy",
        height: "average",
        weight: "average",
        glasses: false
    };

    let mission = null;

    const hairEl = document.getElementById("avatarHair");
    const bodyEl = document.getElementById("avatarBody");
    const leftLeg = document.getElementById("avatarLegLeft");
    const rightLeg = document.getElementById("avatarLegRight");
    const glassesEl = document.getElementById("avatarGlasses");

    function updateAvatar() {
        hairEl.style.background = avatar.hair;
        bodyEl.style.background = avatar.shirt;

        leftLeg.style.background = avatar.pants;
        rightLeg.style.background = avatar.pants;

        glassesEl.style.display =
            avatar.glasses ? "block" : "none";

        // HEIGHT
        const character =
        document.querySelector(".avatar-character");
        if (avatar.height === "short")
            character.style.transform = "scaleY(0.9)";
        if (avatar.height === "average")
            character.style.transform = "scaleY(1)";
        if (avatar.height === "tall")
            character.style.transform = "scaleY(1.15)";

        // WEIGHT
        if (avatar.weight === "thin") {
            bodyEl.style.width = "80px";
        }
        if (avatar.weight === "average") {
            bodyEl.style.width = "100px";
        }
        if (avatar.weight === "heavy") {
            bodyEl.style.width = "130px";
        }

        // HAIR LENGTH
        if (avatar.hairLength === "short") {
            hairEl.style.height = "20px";
        }
        if (avatar.hairLength === "medium") {
            hairEl.style.height = "35px";
        }
        if (avatar.hairLength === "long") {
            hairEl.style.height = "55px";
        }
    }

    updateAvatar();

    document.querySelectorAll("[data-hair]").forEach(btn => {
        btn.onclick = () => {
            avatar.hair = btn.dataset.hair;
            updateAvatar();
        };
    });

    document.querySelectorAll("[data-hairlength]").forEach(btn => {
        btn.onclick = () => {
            avatar.hairLength = btn.dataset.hairlength;
            updateAvatar();
        };
    });

    document.querySelectorAll("[data-height]").forEach(btn => {
        btn.onclick = () => {
            avatar.height = btn.dataset.height;
            updateAvatar();
        };
    });

    document.querySelectorAll("[data-weight]").forEach(btn => {
        btn.onclick = () => {
            avatar.weight = btn.dataset.weight;
            updateAvatar();
        };
    });

    document.querySelectorAll("[data-shirt]").forEach(btn => {
        btn.onclick = () => {
            avatar.shirt = btn.dataset.shirt;
            updateAvatar();
        };
    });

    document.querySelectorAll("[data-pants]").forEach(btn => {
        btn.onclick = () => {
            avatar.pants = btn.dataset.pants;
            updateAvatar();
        };
    });

    document.querySelectorAll("[data-glasses]").forEach(btn => {
        btn.onclick = () => {
            avatar.glasses =
                btn.dataset.glasses === "true";

            updateAvatar();
        };
    });

    document.getElementById("newMissionBtn").onclick = () => {

        const hairs = ["black","brown","gold","red"];
        const shirts = ["red","blue","green","purple"];
        const pants = ["navy","black","brown"];

        mission = {
            hair: hairs[Math.floor(Math.random()*hairs.length)],
            shirt: shirts[Math.floor(Math.random()*shirts.length)],
            pants: pants[Math.floor(Math.random()*pants.length)],
            hairLength:
                ["short","medium","long"]
                [Math.floor(Math.random()*3)],
            height:
                ["short","average","tall"]
                [Math.floor(Math.random()*3)],
            weight:
                ["thin","average","heavy"]
                [Math.floor(Math.random()*3)],
            glasses: Math.random() > 0.5
        };

        document.getElementById("avatarMission").innerHTML = `
            Hair: ${mission.hair}<br>
            Shirt: ${mission.shirt}<br>
            Pants: ${mission.pants}<br>
            Height: ${mission.height}<br>
            Weight: ${mission.weight}<br>
            Hair Length: ${mission.hairLength}<br>
            ${mission.glasses ? "Glasses" : "No Glasses"}
        `;
    };

    document.getElementById("checkAvatarBtn").onclick = () => {

        if (!mission) return;

        const correct =
            avatar.hair === mission.hair &&
            avatar.shirt === mission.shirt &&
            avatar.pants === mission.pants &&
            avatar.height === mission.height &&
            avatar.weight === mission.weight &&
            avatar.hairLength === mission.hairLength &&
            avatar.glasses === mission.glasses;

        document.getElementById("avatarResult").innerHTML =
            correct
                ? "🎉 Correct!"
                : "❌ Try Again";
    };
}
