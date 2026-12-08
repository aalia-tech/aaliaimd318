document.addEventListener("DOMContentLoaded", function () {

    function updateTime() {
        const now = new Date();
        const dateText = now.toLocaleDateString("en-MY", {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric"
        });
        const timeText = now.toLocaleTimeString("en-MY");

        ["currentDate", "welcomeDate"].forEach(function (id) {
            const element = document.getElementById(id);
            if (element) element.textContent = dateText;
        });

        ["currentTime", "welcomeTime"].forEach(function (id) {
            const element = document.getElementById(id);
            if (element) element.textContent = timeText;
        });
    }

    updateTime();
    setInterval(updateTime, 1000);

    document.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function (event) {
            const address = link.getAttribute("href");

            if (!address || address.startsWith("http") ||
                address.startsWith("mailto:") ||
                link.target === "_blank") return;

            event.preventDefault();
            document.body.classList.add("page-leaving");

            setTimeout(function () {
                window.location.href = address;
            }, 500);
        });
    });

    document.querySelectorAll("img").forEach(function (image) {
        image.addEventListener("click", function () {
            const viewer = document.createElement("div");
            viewer.style.cssText =
                "position:fixed;inset:0;z-index:9999;display:flex;" +
                "align-items:center;justify-content:center;" +
                "background:#49382ef2;padding:25px;cursor:pointer;";

            viewer.innerHTML =
                '<img src="' + image.src + '" alt="' + image.alt +
                '" style="max-width:90vw;max-height:85vh;object-fit:contain;' +
                'border:8px solid #fffaf4;">';

            document.body.appendChild(viewer);
            viewer.onclick = function () {
                viewer.remove();
            };
        });
    });

    document.querySelectorAll(".video-card video").forEach(function (video) {
        const button = document.createElement("button");
        button.className = "button";
        button.textContent = "View Larger";
        video.parentElement.appendChild(button);

        button.onclick = function () {
            const popup = document.createElement("div");
            popup.style.cssText =
                "position:fixed;inset:0;z-index:9999;display:flex;" +
                "align-items:center;justify-content:center;" +
                "background:#49382ef2;padding:20px;";

            popup.innerHTML =
                '<video src="' + video.currentSrc +
                '" controls playsinline style="width:300px;height:430px;' +
                'max-width:85vw;max-height:85vh;object-fit:contain;' +
                'background:#8a9ea7;border:7px solid #fffaf4;"></video>';

            document.body.appendChild(popup);
            popup.onclick = function (event) {
                if (event.target === popup) popup.remove();
            };
        };
    });
});
