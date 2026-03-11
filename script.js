const display = document.getElementById("display");
let isOn = true;

document.querySelectorAll("button").forEach(btn => {
    btn.addEventListener("click", () => {
        const value = btn.textContent;

        if (value === "ON") {
            isOn = true;
            display.value = "";
            return;
        }

        if (value === "OFF") {
            isOn = false;
            display.value = "";
            return;
        }

        if (!isOn) return;

        if (value === "AC") {
            display.value = "";
            return;
        }

        if (value === "DEL") {
            display.value = display.value.slice(0, -1);
            return;
        }

        if (value === "=") {
            try {
                display.value = eval(
                    display.value.replace(/×/g, "*").replace(/÷/g, "/")
                );
            } catch {
                display.value = "Error";
            }
            return;
        }

        if (value.length === 1) {
            display.value += value;
        }
    });
});
