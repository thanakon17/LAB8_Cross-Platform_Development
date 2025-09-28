const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("electronAPI", {
  sendMessage: (msg) => ipcRenderer.invoke("send-message", msg),
  sayHello: (name) => ipcRenderer.invoke("say-hello", name),
  getAgents: () => ipcRenderer.invoke("get-agents"),
  changeAgentStatus: (agentId, newStatus) =>
    ipcRenderer.invoke("change-agent-status", { agentId, newStatus }),
  login: (id, pw) => ipcRenderer.invoke("login", { id, pw }),
});

console.log("[PRELOAD] กำลังตั้งค่า security bridge...");

contextBridge.exposeInMainWorld("electronAPI", {
  sendMessage: (message) => {
    console.log("📤 [PRELOAD] ส่งข้อความ:", message);
    return ipcRenderer.invoke("send-message", message);
  },
  sayHello: (name) => {
    console.log("👋 [PRELOAD] ส่งคำทักทาย:", name);
    return ipcRenderer.invoke("say-hello", name);
  },
  getAgents: () => {
    console.log("📊 [PRELOAD] ร้องขอข้อมูล agents");
    return ipcRenderer.invoke("get-agents");
  },
  changeAgentStatus: (agentId, newStatus) => {
    console.log(`🔄 [PRELOAD] เปลี่ยนสถานะ ${agentId} เป็น ${newStatus}`);
    return ipcRenderer.invoke("change-agent-status", { agentId, newStatus });
  },
});

console.log("[PRELOAD] Security bridge พร้อมแล้ว");

contextBridge.exposeInMainWorld("electronAPI", {
  
  sendMessage: (message) => {
    console.log("📤 [PRELOAD] ส่งข้อความ:", message);
    return ipcRenderer.invoke("send-message", message);
  },

  sayHello: (name) => {
    console.log("👋 [PRELOAD] ส่งคำทักทาย:", name);
    return ipcRenderer.invoke("say-hello", name);
  },

  // ฟังก์ชันใหม่สำหรับ agent wallboard
  getAgents: () => {
    console.log("📊 [PRELOAD] ร้องขอข้อมูล agents");
    return ipcRenderer.invoke("get-agents");
  },

  changeAgentStatus: (agentId, newStatus) => {
    console.log(`🔄 [PRELOAD] เปลี่ยนสถานะ ${agentId} เป็น ${newStatus}`);
    return ipcRenderer.invoke("change-agent-status", { agentId, newStatus });
  },
});
