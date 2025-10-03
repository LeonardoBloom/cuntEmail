document.getElementById("helloBtn").addEventListener("click", async () => {
  let [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

  chrome.scripting.executeScript({
    target: { tabId: tab.id },
    function: () => {
      alert("Hello from your extension, Leo~! >.<");
    },
  });
});
