document.addEventListener("DOMContentLoaded", function () {
  const searchInput = document.getElementById("searchInput");
  const speechItems = document.querySelectorAll(".speech li a");

  // Create suggestion container
  const suggestionBox = document.createElement("div");
  suggestionBox.setAttribute("id", "suggestionBox");
  suggestionBox.style.position = "absolute";
  suggestionBox.style.backgroundColor = "white";
  suggestionBox.style.border = "2px solid #0d6efd";
  suggestionBox.style.width = "290px";
  suggestionBox.style.maxHeight = "400px";
  suggestionBox.style.overflowY = "auto";
  suggestionBox.style.zIndex = "1000";
  suggestionBox.style.display = "none";
  suggestionBox.style.borderRadius = "8px";
  suggestionBox.style.boxShadow = "0 4px 8px rgba(0,0,0,0.2)";
  suggestionBox.style.transition = "ease-in 0.3s";

  // Place suggestion box under the search bar
  searchInput.parentNode.appendChild(suggestionBox);

  function searchSpeech() {
    let input = searchInput.value.toLowerCase().trim();
    suggestionBox.innerHTML = "";

    if (input === "") {
      suggestionBox.style.display = "none";
      return;
    }

    let found = false;

    speechItems.forEach((item) => {
      const text = item.textContent.toLowerCase();
      const href = item.getAttribute("href");

      if (text.includes(input)) {
        found = true;

        const suggestion = document.createElement("div");
        suggestion.textContent = item.textContent;
        suggestion.style.padding = "10px";
        suggestion.style.cursor = "pointer";
        suggestion.style.backgroundColor = "skyblue";
        suggestion.style.color = "white";
        suggestion.style.fontWeight = "bold";
        suggestion.style.borderBottom = "1px solid rgba(255,255,255,0.3)";
        suggestion.style.transition = "all 0.3s ease-in";
        suggestion.style.borderRadius = "5px";

        // Hover effect: blue + inset glow
        suggestion.addEventListener("mouseover", () => {
          suggestion.style.backgroundColor = "blue";
          suggestion.style.boxShadow = `inset 250px 0 0 blue`;
          suggestion.style.color = "white";
        });

        suggestion.addEventListener("mouseout", () => {
          suggestion.style.backgroundColor = "skyblue";
          suggestion.style.boxShadow = "none";
          suggestion.style.color = "white";
        });

        // On click → redirect
        suggestion.addEventListener("click", () => {
          window.location.href = href;
        });

        suggestionBox.appendChild(suggestion);
      }
    });

    suggestionBox.style.display = found ? "block" : "none";
  }

  searchInput.addEventListener("input", searchSpeech);

  document.addEventListener("click", (e) => {
    if (!searchInput.contains(e.target) && !suggestionBox.contains(e.target)) {
      suggestionBox.style.display = "none";
    }
  });
});
