function scrapeTabelogList() {
  const items = [...document.querySelectorAll(".list-rst")];

  const results = items.map(el => {
    const nameEl = el.querySelector(".list-rst__rst-name a");
    const ratingEl = el.querySelector(".list-rst__rating-val");
    const reviewEl = el.querySelector(".list-rst__rvw-count");
    const budgetEl = el.querySelector(".c-rating-v3__time-price");

    return {
      name: nameEl?.textContent.trim() || "",
      url: nameEl?.href || "",
      rating: ratingEl?.textContent.trim() || "",
      reviews: reviewEl?.textContent.replace(/\D/g, "") || "0",
      budget: budgetEl?.textContent.trim() || ""
    };
  });

  return results;
}

// popup.js からの要求に応答
chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
  if (msg.type === "SCRAPE_TABLELOG") {
    const data = scrapeTabelogList();
    sendResponse({ data });
  }
});

