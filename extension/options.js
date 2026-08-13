const apiKeyEl = document.getElementById("apiKey");
const modelEl = document.getElementById("visionModel");
const baseUrlEl = document.getElementById("apiBaseUrl");
const statusEl = document.getElementById("status");
const testStatusEl = document.getElementById("testStatus");
const testBtn = document.getElementById("test");
const toggleBtn = document.getElementById("toggle");

// key 存 local（不同步），模型/地址存 sync（可跨设备）
Promise.all([
  chrome.storage.local.get("apiKey"),
  chrome.storage.sync.get(["visionModel", "apiBaseUrl"]),
]).then(([local, sync]) => {
  if (local.apiKey) apiKeyEl.value = local.apiKey;
  modelEl.value = sync.visionModel || "gpt-5.5";
  baseUrlEl.value = sync.apiBaseUrl || "https://aihubmix.com/v1";
});

function setStatus(text, kind) {
  statusEl.textContent = text;
  statusEl.className = kind || "";
}

function setTestStatus(text, kind) {
  testStatusEl.textContent = text;
  testStatusEl.className = kind || "";
}

toggleBtn.addEventListener("click", () => {
  const willShow = apiKeyEl.type === "password";
  apiKeyEl.type = willShow ? "text" : "password";
  toggleBtn.textContent = willShow ? "隐藏" : "显示";
  toggleBtn.setAttribute("aria-label", `${willShow ? "隐藏" : "显示"} API Key`);
});

// 读输入框当前值（未保存也能测）
function readForm() {
  return {
    apiKey: apiKeyEl.value.trim(),
    model: modelEl.value.trim() || "gpt-5.5",
    baseUrl: (baseUrlEl.value.trim() || "https://aihubmix.com/v1").replace(/\/$/, ""),
  };
}

document.getElementById("save").addEventListener("click", async () => {
  const cfg = readForm();
  if (!cfg.apiKey) {
    setStatus("请输入 API Key", "err");
    apiKeyEl.focus();
    return;
  }
  await chrome.storage.local.set({ apiKey: cfg.apiKey });
  await chrome.storage.sync.set({ visionModel: cfg.model, apiBaseUrl: cfg.baseUrl });
  setStatus("已保存，可以去图片上右键使用", "ok");
  setTimeout(() => setStatus("", ""), 2000);
});

// 测试连接：用当前输入值 GET /models 验证 Key 是否有效（最轻量，不消耗推理）
testBtn.addEventListener("click", async () => {
  const cfg = readForm();
  if (!cfg.apiKey) {
    setTestStatus("请输入 API Key", "err");
    apiKeyEl.focus();
    return;
  }
  setTestStatus("正在测试…", "");
  testBtn.disabled = true;
  try {
    const res = await fetch(`${cfg.baseUrl}/models`, {
      headers: { Authorization: `Bearer ${cfg.apiKey}` },
    });
    if (res.ok) {
      setTestStatus("连接成功", "ok");
    } else if (res.status === 401 || res.status === 403) {
      setTestStatus("API Key 无效或未授权", "err");
    } else {
      setTestStatus("连接失败，请检查 API 地址", "err");
    }
  } catch {
    setTestStatus("无法连接，请检查网络或 API 地址", "err");
  } finally {
    testBtn.disabled = false;
  }
});
