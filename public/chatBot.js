//imidiately invoked function expression
(function () {
  const api_url = "http://https://support-ai-ten.vercel.app/api/chat";
  const scriptTag = document.currentScript;
  const ownerId = scriptTag.getAttribute("data-owner-id");
  if (!ownerId) {
    console.log("ownerId is not found in data-owner-id attribute");
    return;
  }
  const button = document.createElement("div");
  button.innerHTML = "💬";
  Object.assign(button.style, {
    position: "fixed",
    bottom: "24px",
    right: "24px",
    width: "56px",
    height: "56px",
    borderRadius: "50%",
    background: "#000",
    color: "#fff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    alignItems: "center",
    cursor: "pointer",
    boxShadow: "0 15px 40px rgba(0,0,0,0.35)",
    zIndex: "999999",
  });
  document.body.appendChild(button);

  const box = document.createElement("div");
  Object.assign(box.style, {
    position: "fixed",
    bottom: "90px",
    right: "24px",
    width: "320px",
    height: "420px",
    background: "#fff",
    borderRadius: "14px",
    boxShadow: "0 25px 60px rgba(0,0,0,0.25)",
    zIndex: "999999",
    display: "none",
    flexDirection: "column",
    overflow: "hidden",
    fontFamily: "Inter,system-ui, sans-serif",
  });

  box.innerHTML = `
    <div style="background:#000; color:#fff; padding:12px 14px; font-size:14px; justify-content:space-between; align-items:center; display:flex;">
    <span>Customer Support</span>
    <span id="chat-close" style="cursor:pointer; font-size:16px;">✖️</span>
  </div> 

  <div id="chat-messages" style="flex:1; overflow-y:auto; padding:12px; background:#f9fafb ;display:flex; flex-direction:column;"></div>
  
<div style="display:flex; padding:8px; border-top:1px solid #e5e7eb;gap:6px;"> 
<input type="text" id="chat-input" style="flex:1; padding:8px 10px; border:1px solid #d1d5db; border-radius:8px; font-size:13px;outline:none;" placeholder='Type a message'/>
<button id="chat-send" style="padding:8px 12px; background:#000; color:#fff; border:none; border-radius:8px; cursor:pointer; font-size:13px">Send</button>
</div>

  `;
  document.body.appendChild(box);

  button.onclick = () => {
    box.style.display = box.style.display === "none" ? "flex" : "none";
  };

  document.getElementById("chat-close").onclick = () => {
    box.style.display = "none";
  };

  const input = document.getElementById("chat-input");
  const sendBtn = document.getElementById("chat-send");
  const messagesArea = document.getElementById("chat-messages");

  function addMessage(text, from) {
    const bubble = document.createElement("div");
    bubble.innerHTML = text;
    Object.assign(bubble.style, {
      maxWidth: "78%",
      padding: "8px 12px",
      borderRadius: "14px",
      marginBottom: "8px",
      lineHeight: "1.4",
      background: from === "user" ? "#000" : "#e5e7eb",
      color: from === "user" ? "#fff" : "#111",
      alignSelf: from === "user" ? "flex-end" : "flex-start",

      borderTopLeftRadius: from === "user" ? "14px" : "4px",
      borderTopRightRadius: from === "user" ? "4px" : "14px",
    });
    messagesArea.appendChild(bubble);
    messagesArea.scrollTop = messagesArea.scrollHeight;
  }

  sendBtn.onclick = async () => {
    const text = input.value.trim();
    if (!text) {
      return;
    }
    addMessage(text, "user");
    input.value = "";

    const typing = document.createElement("div");
    typing.innerHTML = "Typing...";
    Object.assign(typing.style, {
      fontSize: "12px",
      color: "#6b7280",
      marginBottom: "8px",
      alignSelf: "flex-start",
    });
    messagesArea.appendChild(typing);
    messagesArea.scrollTop = messagesArea.scrollHeight;

    try {
      // const response = await fetch(api_url, {
      //   method: "POST",
      //   headers: {
      //     "Content-Type": "application/json",
      //   },
      //   body: JSON.stringify({ ownerId, message: text }),
      // });

      // const data = await response.json();
      // messagesArea.removeChild(typing);
      // addMessage(data || "something went wrong", "ai");

      const response = await fetch(api_url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ ownerId, message: text }),
      });

      const data = await response.json();
      messagesArea.removeChild(typing);
      addMessage(data || "something went wrong", "ai");
    } catch (error) {
      console.log(error);
      messagesArea.removeChild(typing);
      addMessage("something went wrong", "ai");
    }
  };
})();
