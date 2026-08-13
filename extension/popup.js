const apiKeyEl = document.getElementById("apiKey");
const status = document.getElementById("status");

chrome.storage.local.get("apiKey").then(({ apiKey }) => {
  if (apiKey) apiKeyEl.value = apiKey;
});

document.getElementById("toggle").addEventListener("click", () => {
  const willShow = apiKeyEl.type === "password";
  apiKeyEl.type = willShow ? "text" : "password";
  const toggleBtn = document.getElementById("toggle");
  toggleBtn.textContent = willShow ? "隐藏" : "显示";
  toggleBtn.setAttribute("aria-label", `${willShow ? "隐藏" : "显示"} API Key`);
});

document.getElementById("save").addEventListener("click", async () => {
  const key = apiKeyEl.value.trim();
  if (!key) {
    status.textContent = "请输入 API Key";
    status.className = "status err";
    apiKeyEl.focus();
    return;
  }
  await chrome.storage.local.set({ apiKey: key });
  status.textContent = "已保存，可以去图片上右键使用";
  status.className = "status ok";
  setTimeout(() => (status.textContent = ""), 2000);
});

document.getElementById("more").addEventListener("click", (e) => {
  e.preventDefault();
  chrome.runtime.openOptionsPage();
});
