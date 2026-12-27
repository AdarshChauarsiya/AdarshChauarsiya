// One source for both the README animations and the interactive page.
// A step moves the pawn from one box to another. `set` changes a box until the run ends.
export const W = 880, H = 400;

export const scenarios = [
  {
    id: "voicebot", file: "voicebot", title: "Voice agent",
    intro: "The agent phones a customer to book a release slot. Choose what the customer says.",
    nodes: {
      caller: { x: 20, y: 60, label: "Customer", sub: "on the phone" },
      phone: { x: 240, y: 60, label: "Exotel", sub: "phone line" },
      stt: { x: 460, y: 60, label: "Speech to text", sub: "audio in, words out" },
      agent: { x: 680, y: 60, label: "LangGraph agent", sub: "LLM decides" },
      tts: { x: 460, y: 210, label: "Text to speech", sub: "words in, audio out" },
      slots: { x: 680, y: 210, label: "Slot booking", sub: "tool the agent calls" },
    },
    edges: [["caller", "phone"], ["phone", "stt"], ["stt", "agent"], ["agent", "slots"], ["agent", "tts"], ["tts", "phone"]],
    choices: [
      { label: "“Tomorrow at 11 works”", steps: [
        ["phone", "caller", "“Hello, when would you like to visit for your release?”"],
        ["caller", "phone", "“Tomorrow at 11 works for me.”"],
        ["phone", "stt", "Audio streams in while the customer is still speaking"],
        ["stt", "agent", "Transcript: tomorrow, 11:00"],
        ["agent", "slots", "The customer agreed to a time, so the agent asks for 11:00", { agent: ["on", "intent: book, consent: yes"] }],
        ["slots", "agent", "11:00 is free and now reserved", { slots: ["ok", "11:00 booked"] }],
        ["agent", "tts", "The agent writes a short confirmation"],
        ["tts", "phone", "The reply becomes speech"],
        ["phone", "caller", "“Done. You are booked for 11 tomorrow.”", { caller: ["ok", "booked"] }],
      ] },
      { label: "“Can I come at 10?” (slot is full)", steps: [
        ["caller", "phone", "“Can I come at 10?”"],
        ["phone", "stt", "Audio streams in"],
        ["stt", "agent", "Transcript: 10:00"],
        ["agent", "slots", "The agent asks for 10:00"],
        ["slots", "agent", "10:00 is full. 12:00 is open", { slots: ["bad", "10:00 full"] }],
        ["agent", "tts", "The agent offers the open slot and books nothing yet", { agent: ["on", "waiting for consent"] }],
        ["tts", "phone", "The reply becomes speech"],
        ["phone", "caller", "“10 is full. Would 12 work for you?”"],
      ] },
      { label: "“Not now, call me later”", steps: [
        ["caller", "phone", "“Not now, call me later.”"],
        ["phone", "stt", "Audio streams in"],
        ["stt", "agent", "Transcript: call later"],
        ["agent", "tts", "No consent, so the booking tool is never called", { agent: ["on", "intent: later, consent: no"], slots: ["off", "not called"] }],
        ["tts", "phone", "The reply becomes speech"],
        ["phone", "caller", "“No problem. We will call you another time.”"],
      ] },
    ],
  },
  {
    id: "chatbot", file: "chatbot", title: "Tool-using chatbot",
    intro: "One LangGraph loop, five tools. Choose a question and watch which tool the model picks.",
    nodes: {
      user: { x: 20, y: 135, label: "You", sub: "ask by voice" },
      stt: { x: 220, y: 60, label: "Sarvam", sub: "speech to text" },
      tts: { x: 220, y: 210, label: "Sarvam", sub: "text to speech" },
      llm: { x: 430, y: 135, label: "Qwen on Groq", sub: "answer or call a tool?" },
      weather: { x: 680, y: 14, label: "Weather", sub: "my wrapper", h: 48 },
      loan: { x: 680, y: 76, label: "Loan lookup", sub: "my wrapper", h: 48 },
      arxiv: { x: 680, y: 138, label: "arXiv", sub: "papers", h: 48 },
      wiki: { x: 680, y: 200, label: "Wikipedia", sub: "facts", h: 48 },
      tavily: { x: 680, y: 262, label: "Tavily", sub: "web search", h: 48 },
    },
    edges: [["user", "stt"], ["stt", "llm"], ["llm", "tts"], ["tts", "user"], ["llm", "weather"], ["llm", "loan"], ["llm", "arxiv"], ["llm", "wiki"], ["llm", "tavily"]],
    choices: [
      { label: "Two tools in one question", steps: chat("“What’s my loan rate, and is it raining in Noida?”", [
        ["loan", "get_loan(“Adarsh|interest”)", "Interest rate found"],
        ["weather", "One part is still unanswered: get_weather(“Noida”)", "Light rain, 24°C"],
      ], "“I found your rate, and yes, it is raining lightly in Noida.”") },
      { label: "Find a research paper", steps: chat("“Find the paper that introduced transformers.”", [
        ["arxiv", "Research question: search arXiv", "Attention Is All You Need, 2017"],
      ], "“It is Attention Is All You Need, from 2017.”") },
      { label: "Ask for today’s news", steps: chat("“What happened in AI today?”", [
        ["tavily", "The model cannot know today’s news: search the web", "Five recent results"],
      ], "“Here are today’s main stories.”") },
      { label: "Just say hello", steps: chat("“Hi, how are you?”", [], "“Doing well. What can I look up for you?”") },
    ],
  },
  {
    id: "esign", file: "esign", title: "eSign orchestration", live: true,
    intro: "Break Provider A, keep sending documents, and watch the circuit breaker move traffic to Provider B.",
    nodes: {
      app: { x: 20, y: 135, label: "Loan service", sub: "needs a signature" },
      orch: { x: 230, y: 135, label: "eSign service", sub: "one API for all lenders" },
      brk: { x: 450, y: 135, label: "Circuit breaker", sub: "closed" },
      a: { x: 680, y: 60, label: "Provider A", sub: "primary, healthy" },
      b: { x: 680, y: 210, label: "Provider B", sub: "standby" },
      redis: { x: 450, y: 250, label: "Redis", sub: "shared breaker state", h: 48 },
      flag: { x: 450, y: 34, label: "Flagsmith", sub: "routing flags", h: 48 },
    },
    edges: [["app", "orch"], ["orch", "brk"], ["brk", "a"], ["brk", "b"], ["brk", "redis"], ["flag", "brk"]],
    choices: [{ label: "", steps: [
      ["app", "orch", "A service asks for a document to be signed"],
      ["orch", "brk", "Breaker is closed, so traffic goes to the primary"],
      ["brk", "a", "Provider A returns a signing link", { a: ["ok", "primary, healthy"] }],
      ["brk", "a", "Later, Provider A starts timing out", { a: ["bad", "timing out"] }],
      ["brk", "redis", "Failures pass the limit. The breaker opens for every server", { brk: ["bad", "open"], redis: ["on", "state: open"] }],
      ["brk", "b", "Provider B takes over. Customers keep signing", { b: ["ok", "taking all traffic"] }],
      ["brk", "a", "After a pause, one trial request tests Provider A", { brk: ["on", "half open"], a: ["on", "being tested"] }],
      ["a", "brk", "The trial works. The breaker closes and A is primary again", { a: ["ok", "primary, healthy"], brk: ["ok", "closed"], b: ["", "standby"], redis: ["", "state: closed"] }],
    ] }],
  },
  {
    id: "booknest", file: "booknest", title: "BookNest (MERN)",
    intro: "A reading tracker. Choose a request and see how far it gets.",
    nodes: {
      react: { x: 20, y: 135, label: "React", sub: "the page you click" },
      jwt: { x: 240, y: 135, label: "Login check", sub: "JWT in a cookie" },
      api: { x: 460, y: 135, label: "Express route", sub: "/api/shelf" },
      db: { x: 680, y: 135, label: "MongoDB", sub: "one entry per reader and book" },
    },
    edges: [["react", "jwt"], ["jwt", "api"], ["api", "db"]],
    choices: [
      { label: "Add the same book twice", steps: [
        ["react", "jwt", "Add “Chess Fundamentals” to my shelf"],
        ["jwt", "api", "The cookie is valid, so the request continues", { jwt: ["ok", "signed in"] }],
        ["api", "db", "Save this book for this reader"],
        ["db", "react", "201: saved", { db: ["ok", "saved"] }],
        ["react", "jwt", "A double click sends it again"],
        ["jwt", "api", "Still signed in"],
        ["api", "db", "Save this book for this reader"],
        ["db", "react", "409: the unique index refuses the duplicate", { db: ["bad", "already there"] }],
      ] },
      { label: "Use an expired login", steps: [
        ["react", "jwt", "Open my shelf"],
        ["jwt", "react", "401: log in again. The route never runs", { jwt: ["bad", "token expired"], api: ["off", "not reached"], db: ["off", "not reached"] }],
      ] },
      { label: "Edit someone else’s shelf", steps: [
        ["react", "jwt", "Change an entry that belongs to Asha"],
        ["jwt", "api", "The cookie is valid. This reader is Ben", { jwt: ["ok", "signed in as Ben"] }],
        ["api", "db", "Find this entry where the owner is Ben"],
        ["db", "react", "404: no match, so nothing leaks and nothing changes", { db: ["bad", "no match"] }],
      ] },
    ],
  },
  {
    id: "tenmoves", file: "tenmoves", title: "TenMoves live chess (MERN)",
    intro: "The server is the referee. Choose a move for White to send.",
    nodes: {
      white: { x: 20, y: 60, label: "White’s browser", sub: "React board" },
      black: { x: 20, y: 210, label: "Black’s browser", sub: "React board" },
      io: { x: 350, y: 135, label: "Socket.IO server", sub: "Node.js, Express" },
      rules: { x: 680, y: 60, label: "Rules check", sub: "chess.js" },
      db: { x: 680, y: 210, label: "MongoDB", sub: "every move saved" },
    },
    edges: [["white", "io"], ["black", "io"], ["io", "rules"], ["io", "db"]],
    choices: [
      { label: "Legal move: Bishop to b5", steps: [
        ["white", "io", "Bishop from f1 to b5"],
        ["io", "rules", "Is it White’s turn, and can the bishop get there?"],
        ["rules", "io", "Legal. The move is written Bb5", { rules: ["ok", "legal"] }],
        ["io", "db", "Save it, but only if nobody moved in the meantime"],
        ["db", "io", "Saved as move 3", { db: ["ok", "Bb5 saved"] }],
        ["io", "black", "Black’s board updates at once", { black: ["ok", "sees Bb5"] }],
      ] },
      { label: "Illegal move: Bishop to b6", steps: [
        ["white", "io", "A modified browser sends bishop from f1 to b6"],
        ["io", "rules", "Can the bishop get there?"],
        ["rules", "io", "No. b6 is not on its diagonal", { rules: ["bad", "not legal"] }],
        ["io", "white", "Refused. Nothing is saved and Black sees nothing", { white: ["bad", "move refused"], db: ["off", "untouched"], black: ["off", "nothing sent"] }],
      ] },
      { label: "Lose the connection and return", steps: [
        ["white", "io", "White’s browser reconnects and shows its seat token", { white: ["on", "reconnecting"] }],
        ["io", "db", "Load the game"],
        ["db", "io", "Every move so far"],
        ["io", "white", "Same seat, same position", { white: ["ok", "back in the game"] }],
      ] },
    ],
  },
];

function chat(question, calls, answer) {
  return [
    ["user", "stt", question],
    ["stt", "llm", "Your speech arrives as text"],
    ...calls.flatMap(([tool, ask, result]) => [
      ["llm", tool, ask, { [tool]: ["on", "called"] }],
      [tool, "llm", `${result}. The result goes back to the model`, { [tool]: ["ok", "done"] }],
    ]),
    ["llm", "tts", calls.length ? "Nothing left to look up, so the loop ends" : "No tool needed, so the model answers directly"],
    ["tts", "user", answer],
  ];
}
