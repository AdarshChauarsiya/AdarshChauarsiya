<div align="center">

<img src="assets/hero.svg" width="880" alt="Adarsh Kumar Chaurasiya. I build voice agents and the backend services behind them."/>

<p>
  <a href="https://adarshchauarsiya.github.io/Portfolio_1/"><img src="assets/btn-portfolio.svg" alt="Portfolio"/></a>
  <a href="https://www.linkedin.com/in/adarshchaurasiya/"><img src="assets/btn-linkedin.svg" alt="LinkedIn"/></a>
  <a href="mailto:adarshkumarchaurasiya@gmail.com"><img src="assets/btn-email.svg" alt="Email"/></a>
  <a href="https://leetcode.com/u/Adarsh_Chaurasiya/"><img src="assets/btn-leetcode.svg" alt="LeetCode"/></a>
  <a href="https://drive.google.com/uc?export=download&id=1VM_yq7TK9GERlcYgprzmNxUmCibXly-z"><img src="assets/btn-resume.svg" alt="Resume"/></a>
</p>

</div>

I'm a software engineer at **Rupeek Fintech** in Bengaluru, on the team that looks after a loan once it has been paid out. My work falls into two halves: voice agents that hold real phone conversations, and the backend services that must keep going when a provider fails.

> [!TIP]
> Every project here has a version you can play with. **[Open the simulator](https://adarshchauarsiya.github.io/AdarshChauarsiya/simulator/)** and be the customer on the call, break a signing provider, or try to cheat at chess.

## Awards and milestones

<img src="assets/awards.svg" width="880" alt="First place, GIH Hackathon. Runner-up, Nest Hackathon (regional). Fourth, Intercollege Coding Competition. Third in department, CGPA 8.6. Global rank 3520, TCS CodeVita Season 11. 1000+ LeetCode problems. 1500+ Code Studio problems. Mentor rating 4.73 of 5 at Coding Ninjas."/>

See my solved problems on [LeetCode](https://leetcode.com/u/Adarsh_Chaurasiya/) and [Code Studio](https://www.naukri.com/code360/profile/86ff0df7-7617-466e-9b57-5a09cb30c265).

## Projects

### 1. Agentic AI voice agent

<a href="https://adarshchauarsiya.github.io/AdarshChauarsiya/simulator/#voicebot"><img src="assets/voicebot.svg" width="880" alt="Animation: a phone call. The customer says tomorrow at 11, the 11 o’clock slot turns green and the agent confirms."/></a>

An agent that phones customers and books their release slot. Speech becomes text, a LangGraph agent works out what the person wants, and the reply is spoken back over Exotel.

- **The rule that matters:** the agent books only after the customer agrees to a time.
- **After the call:** results reach our systems through signed webhooks. Idempotency keys stop a repeated webhook from being processed twice.
- **Also built:** real-time bulk ingestion for the renewal bot, replacing polling, with an hourly retry job.

`Python` `FastAPI` `LangGraph` `Exotel` `PostgreSQL`

<details>
<summary><b>How a call flows</b></summary>

```mermaid
sequenceDiagram
    participant C as Customer
    participant P as Exotel
    participant A as LangGraph agent
    participant S as Slot booking
    A->>P: Greeting, as speech
    P->>C: "When would you like to visit?"
    C->>P: "Tomorrow at 11"
    P->>A: Speech to text
    A->>S: Is 11:00 free?
    S-->>A: Yes, reserved
    A->>P: Confirmation, as speech
    P->>C: "You are booked for 11"
```

</details>

### 2. Tool-using chatbot

<a href="https://adarshchauarsiya.github.io/AdarshChauarsiya/simulator/#chatbot"><img src="assets/chatbot.svg" width="880" alt="Animation: five tools circle a model. One question makes it call loan lookup, then weather, then answer."/></a>

You ask by voice, and the model decides which of five tools it needs: weather, loan lookup, arXiv, Wikipedia or web search. Each result goes back to the model, so one question can use several tools before it answers. I wrote the weather and loan wrappers myself.

`Python` `LangGraph` `Groq` `Sarvam` `Streamlit`

<!-- Add the repo link here only after its API keys are revoked and removed from Git history:
[Code](https://github.com/AdarshChauarsiya/Agentic_Chatbot) -->

<details>
<summary><b>The LangGraph loop</b></summary>

```mermaid
flowchart LR
    Q([Your question]) --> M{Model}
    M -->|needs data| T[Weather, loan, arXiv, Wikipedia or web search]
    T -->|result| M
    M -->|has the answer| R([Spoken reply])
```

</details>

### 3. Document service orchestration

<a href="https://adarshchauarsiya.github.io/AdarshChauarsiya/simulator/#esign"><img src="assets/esign.svg" width="880" alt="Animation: documents ride a rail to Provider A. It fails, a switch sends them to Provider B, and a trial document brings A back."/></a>

Internal teams call one API to get a document signed. Behind it sit several lenders and more than one signing provider.

- **Failover:** a circuit breaker watches the provider. When failures spike, traffic moves to the backup, and it returns once a trial request succeeds.
- **Shared state:** the breaker's state lives in Redis, so every server agrees on it. Feature flags control routing.
- **Now building:** a new service that generates documents as well as signing them, and signing by several people in sequence.

`Node.js` `Opossum` `Redis` `Flagsmith` `MongoDB` `Kafka` `PostgreSQL` `AWS`

<details>
<summary><b>The circuit breaker’s states</b></summary>

```mermaid
stateDiagram-v2
    direction LR
    [*] --> Closed
    Closed --> Open: failures pass the limit
    Open --> HalfOpen: pause is over
    HalfOpen --> Closed: trial works
    HalfOpen --> Open: trial fails
    Closed: Closed (use Provider A)
    Open: Open (use Provider B)
    HalfOpen: Half open (test Provider A)
```

</details>

### 4. BookNest, a MERN reading tracker

<a href="https://adarshchauarsiya.github.io/AdarshChauarsiya/simulator/#booknest"><img src="assets/booknest.svg" width="880" alt="Animation: a book flies onto a shelf. A second click sends it again and the shelf bounces it back."/></a>

Search a catalogue, build a shelf and track what you are reading. It is a React rebuild of my earlier [Book-Store](https://github.com/AdarshChauarsiya/Book-Store). Passwords are hashed, logins use an httpOnly cookie, and a unique database index stops duplicates even when two requests arrive together.

`MongoDB` `Express` `React` `Node.js` · **[Live app](https://booknest-mern-mmtw.onrender.com)** · [Code](https://github.com/AdarshChauarsiya/booknest-mern)

<details>
<summary><b>The data model</b></summary>

```mermaid
erDiagram
    USER ||--o{ SHELF_ITEM : keeps
    BOOK ||--o{ SHELF_ITEM : "appears in"
    USER {
        string email UK
        string passwordHash
        string role
    }
    BOOK {
        string title
        string author
        string category
    }
    SHELF_ITEM {
        ObjectId user
        ObjectId book
        string status
    }
```

</details>

### 5. TenMoves, live chess on the MERN stack

<a href="https://adarshchauarsiya.github.io/AdarshChauarsiya/simulator/#tenmoves"><img src="assets/tenmoves.svg" width="880" alt="Animation: a legal bishop move appears on both boards. A move out of turn is refused and the other board never sees it."/></a>

Start a game, share a six-letter code and play in the browser. The server checks every move, so a modified browser cannot play an illegal one. Reload or lose your connection and you return to the same seat. Anyone else with the code can watch.

`MongoDB` `Express` `React` `Node.js` `Socket.IO` · [Code](https://github.com/AdarshChauarsiya/tenmoves-chess)

<details>
<summary><b>What happens to one move</b></summary>

```mermaid
sequenceDiagram
    participant W as White
    participant S as Server
    participant D as MongoDB
    participant B as Black
    W->>S: move f1 to b5
    S->>S: Right player? Legal move?
    S->>D: Save if nobody moved meanwhile
    par Both screens
        S-->>W: New position
    and
        S-->>B: New position
    end
```

</details>

## More projects

Select a card to open the project.

<p align="center">
<a href="https://movie-recommendation-system-1-9e2r.onrender.com/"><img src="assets/card-movies.svg" width="49%" alt="Movie recommender, live"/></a>
<img src="assets/card-otp.svg" width="49%" alt="OTP fraud prevention"/>
<a href="https://github.com/AdarshChauarsiya/Digit-Classification-Project"><img src="assets/card-digits.svg" width="49%" alt="Handwritten digits, 97.6% accurate"/></a>
<a href="https://github.com/AdarshChauarsiya/Data-Science-Assignment-eCommerce-Transactions-Dataset"><img src="assets/card-customers.svg" width="49%" alt="Shopper segments"/></a>
<a href="https://github.com/AdarshChauarsiya/Bank-Loan-Analysis-Tableau"><img src="assets/card-loans.svg" width="49%" alt="Bank loan dashboard"/></a>
<a href="https://github.com/AdarshChauarsiya/Case-Study-of-indian-Startups"><img src="assets/card-startups.svg" width="49%" alt="Startup funding study"/></a>
<a href="https://adarshchauarsiya.github.io/Portfolio_1/"><img src="assets/card-portfolio.svg" width="49%" alt="Portfolio site, live"/></a>
<a href="https://github.com/AdarshChauarsiya/Leetcode_My_Problems-Sol."><img src="assets/card-dsa.svg" width="49%" alt="LeetCode solutions"/></a>
</p>

I also wrote about [how the movie recommender works](https://medium.com/@adarshkumarchaurasiya/movie-recommendation-system-bollywood-and-hollywood-using-python-streamlit-and-count-vectorizer-31877398c72c).

<!-- Link the OTP card to its repo only after the Twilio token in that repo is revoked. -->

## Experience

<img src="assets/experience.svg" width="880" alt="Timeline: SDE-1 at Rupeek since September 2025, SDE intern at Rupeek from April to August 2025, mentor at Coding Ninjas in 2024, and machine learning intern at The Sparks Foundation from 2023 to 2024."/>

<details>
<summary><b>What I did in each role</b></summary>

**Software Engineer (SDE-1), Rupeek Fintech** · Sep 2025 to now

- Built the voice agent for release calls, and lead the integration of a voice bot for renewal calls: event contracts, signed callbacks and transcript delivery.
- Built the instant loan renewal workflow, which closes the old loan and opens the new one automatically. When nothing goes wrong, a renewal now takes **2 to 3 hours instead of 2 to 3 days**.
- Designed the document generation and eSign platform (HLD and LLD), with circuit-breaker failover between two signing providers.
- Built document pipelines with Chromium, Ghostscript, Apache PDFBox and Strapi, and tracked P95 latency to find slow steps.
- Integrated IG and consumption loans, with scheme-based credit assessment.
- Wrote Zeebe/Camunda workers and scheduled jobs that generate and deliver renewal files to a lending partner.
- Mentor interns: knowledge-transfer sessions, onboarding and code review.

**Software Engineering Intern, Rupeek Fintech** · Apr to Aug 2025

- Built a LangGraph chatbot from scratch, with custom API tools.
- Built the eSign service that internal teams use to request signatures, track status and fetch signing links.

**Mentor, Coding Ninjas** · Jan to May 2024. Resolved about 600 DSA and machine-learning doubts, rated 4.73 out of 5.

**Machine Learning Intern, The Sparks Foundation** · Nov 2023 to Jan 2024. Regression and NLP models.

**B.Tech in Information Technology, G.L. Bajaj Institute** · 2021 to 2025. CGPA 8.6, third in the department.

</details>

## Tools I use

<img src="assets/tools.svg" width="880" alt="JavaScript, Python, Java, C++, SQL, Node.js, Express, FastAPI, Socket.IO, Kafka, Zeebe, Camunda, Opossum, LangGraph, LiveKit, LLM tool calling, speech to text, text to speech, scikit-learn, PostgreSQL, MongoDB, Redis, MySQL, SQLite, Chromium, Ghostscript, Apache PDFBox, Strapi, AWS, Docker, Jenkins, Grafana, Liquibase, Flagsmith, React, HTML and CSS."/>

---

<div align="center">

Let’s talk: [email me](mailto:adarshkumarchaurasiya@gmail.com) or [say hello on LinkedIn](https://www.linkedin.com/in/adarshchaurasiya/).

</div>
