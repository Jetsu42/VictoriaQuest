function showSuccess(title, text, nextUrl, buttonText = "Continue") {
  const overlay = document.createElement("div");
  overlay.className = "success-overlay";
  overlay.innerHTML = `
    <div class="success-card" role="dialog" aria-modal="true">
      <p class="eyebrow">Quest Progress</p>
      <h2>${title}</h2>
      <p>${text}</p>
      <button class="primary" type="button">${buttonText}</button>
    </div>`;
  document.body.appendChild(overlay);
  overlay.querySelector("button").addEventListener("click", () => {
    window.location.href = nextUrl;
  });
}

function initWordle(answer) {
  const grid = document.querySelector("[data-wordle-grid]");
  const form = document.querySelector("[data-wordle-form]");
  const input = document.querySelector("[data-wordle-input]");
  const message = document.querySelector("[data-wordle-message]");
  let row = 0;
  const startingRows = 6;

  for (let i = 0; i < startingRows * 5; i++) {
    const tile = document.createElement("div");
    tile.className = "tile";
    grid.appendChild(tile);
  }

  function ensureRow() {
    if (grid.children.length < (row + 1) * 5) {
      for (let i = 0; i < 5; i++) {
        const tile = document.createElement("div");
        tile.className = "tile";
        grid.appendChild(tile);
      }
    }
  }

  form.addEventListener("submit", event => {
    event.preventDefault();
    const guess = input.value.trim().toUpperCase();
    if (guess.length !== 5) {
      message.textContent = "Enter a five-letter word.";
      return;
    }
    ensureRow();

    const remaining = {};
    for (let i = 0; i < 5; i++) {
      if (guess[i] !== answer[i]) remaining[answer[i]] = (remaining[answer[i]] || 0) + 1;
    }

    const states = Array(5).fill("absent");
    for (let i = 0; i < 5; i++) {
      if (guess[i] === answer[i]) states[i] = "correct";
    }
    for (let i = 0; i < 5; i++) {
      if (states[i] !== "correct" && remaining[guess[i]] > 0) {
        states[i] = "present";
        remaining[guess[i]]--;
      }
    }

    const start = row * 5;
    for (let i = 0; i < 5; i++) {
      const tile = grid.children[start + i];
      tile.textContent = guess[i];
      tile.classList.add("pop");
      setTimeout(() => {
        tile.classList.remove("pop");
        tile.classList.add(states[i]);
      }, i * 90);
    }

    input.value = "";
    message.textContent = guess === answer ? "The word is clear!" : "Not quite. Try another word.";

    if (guess === answer) {
      setTimeout(() => showSuccess(
        document.body.dataset.successTitle || "Quest solved!",
        document.body.dataset.successText || "Your next clue awaits.",
        document.body.dataset.nextUrl || "index.html"
      ), 550);
    } else {
      row++;
    }
  });
}
