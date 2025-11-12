// simple chatbot UI injection and demo replies
(function(){
  const container = document.getElementById("chatbot-container");
  if(!container) return;

  container.innerHTML = `
    <div id="navaayu-chat" class="fixed bottom-6 right-6 z-50">
      <button id="chat-open" class="bg-emerald-600 text-white p-3 rounded-full shadow-lg"><i class="fas fa-comment"></i></button>
    </div>

    <div id="navaayu-window" class="fixed bottom-20 right-6 w-80 bg-white rounded-2xl shadow-lg overflow z-50">
      <div class="bg-emerald-600 text-white p-3 flex justify-between items-center">
        <div class="font-semibold">Navaayu Assistant</div>
        <button id="chat-close" class="text-white">&times;</button>
      </div>
      <div id="navaayu-messages" class="p-3 h-56 overflow-auto text-sm"></div>
      <form id="navaayu-form" class="flex border-t">
        <input id="navaayu-input" class="flex-1 p-3 text-sm" placeholder="Ask about treatments, events..." />
        <button class="bg-emerald-600 text-white px-4">Send</button>
      </form>
    </div>
  `;

  const openBtn = document.getElementById("chat-open");
  const closeBtn = document.getElementById("chat-close");
  const win = document.getElementById("navaayu-window");
  const form = document.getElementById("navaayu-form");
  const messages = document.getElementById("navaayu-messages");
  const input = document.getElementById("navaayu-input");

  openBtn.addEventListener("click", ()=> win.classList.toggle("hidden"));
  if (closeBtn) closeBtn.addEventListener("click", ()=> win.classList.add("hidden"));

  form.addEventListener("submit", (e)=>{
    e.preventDefault();
    const q = input.value.trim();
    if(!q) return;
    addMsg('user', q); input.value='';
    addMsg('bot','Typing...');
    setTimeout(()=>{
      // canned replies
      const text = q.toLowerCase();
      let r = "We offer Panchakarma, Abhyanga, Shirodhara and more. Ask about a specific therapy or event.";
      if(text.includes('panchakarma')) r = "Panchakarma is deep detoxification. We recommend a consultation first.";
      if(text.includes('price')||text.includes('cost')) r = "Prices vary by therapy — please book a consult so we can personalize.";
      if(text.includes('hours')||text.includes('time')) r = "Open Mon-Sat 9:00am - 6:00pm.";
      // replace last 'Typing...'
      const last = messages.lastElementChild;
      if (last && last.textContent === 'Typing...') last.remove();
      addMsg('bot', r);
    }, 800);
  });

 function addMsg(who, text) {
  const el = document.createElement('div');
  el.className = who === 'user' ? 'text-right mb-2' : 'text-left mb-2';
  el.innerHTML = `
    <div class="${who === 'user' ? 'inline-block bg-emerald-50 text-emerald-700' : 'inline-block bg-slate-50 text-slate-800'} rounded-xl px-3 py-2 text-sm">
      ${text}
    </div>
  `;
  messages.appendChild(el);
  messages.scrollTop = messages.scrollHeight;
}
}
)
