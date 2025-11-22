document.getElementById("extract").addEventListener("click", async () => {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

  chrome.tabs.sendMessage(
    tab.id,
    { type: "SCRAPE_TABLELOG" },
    response => {
      const list = response?.data || [];
      renderList(list);
    }
  );
});

function renderList(data) {
  const container = document.getElementById("list");
  container.innerHTML = "";

  data.forEach(item => {
    const div = document.createElement("div");
    div.className = "shop";

    div.innerHTML = `
      <a href="${item.url}" target="_blank">${item.name}</a>
      <div>評価: ${item.rating}</div>
      <div>レビュー数: ${item.reviews}</div>
      <div>予算: ${item.budget}</div>
    `;

    container.appendChild(div);
  });
}

