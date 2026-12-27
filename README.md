<div align="center">

<img src="assets/hero.svg" width="880" alt="Adarsh Kumar Chaurasiya. A chessboard plays the Ruy Lopez while five moves name five career steps."/>

<p>
  <a href="https://adarshchauarsiya.github.io/Portfolio_1/"><img src="assets/btn-portfolio.svg" alt="Portfolio"/></a>
  <a href="https://www.linkedin.com/in/adarshchaurasiya/"><img src="assets/btn-linkedin.svg" alt="LinkedIn"/></a>
  <a href="mailto:adarshkumarchaurasiya@gmail.com"><img src="assets/btn-email.svg" alt="Email"/></a>
  <a href="https://leetcode.com/u/Adarsh_Chaurasiya/"><img src="assets/btn-leetcode.svg" alt="LeetCode, 1000+ solved"/></a>
  <a href="https://drive.google.com/uc?export=download&id=1VM_yq7TK9GERlcYgprzmNxUmCibXly-z"><img src="assets/btn-resume.svg" alt="Resume"/></a>
</p>

</div>

I'm a software engineer at **Rupeek Fintech** in Bengaluru, on the team that looks after a loan once it has been paid out. My work falls into two halves: voice agents that hold real phone conversations, and the backend services that must keep going when a provider fails.

I also play chess, which explains the pawns below. Challenge me to a game along with the interview.

## Achievements

<img src="assets/achievements.svg" width="880" alt="Winner, GIH Hackathon. Runner-up, Nest Hackathon (regional). Global rank 3520, TCS CodeVita Season 11. Rank 4, Intercollege Coding Competition. 1000+ LeetCode problems. 1500+ Code Studio problems. Department rank 3, CGPA 8.6. About 600 doubts resolved at Coding Ninjas, rated 4.73 of 5."/>

See my solved problems on [LeetCode](https://leetcode.com/u/Adarsh_Chaurasiya/) and [Code Studio](https://www.naukri.com/code360/profile/86ff0df7-7617-466e-9b57-5a09cb30c265).

## How my projects work

Each animation follows one request through a system. **[Open the interactive version](https://adarshchauarsiya.github.io/AdarshChauarsiya/simulator/)** to choose what the caller says, break a provider, or send an illegal chess move.

### 1. Agentic AI voice agent

<a href="https://adarshchauarsiya.github.io/AdarshChauarsiya/simulator/#voicebot"><img src="assets/voicebot.svg" width="880" alt="Animation: a customer agrees to a time by phone, the agent checks consent, books the slot and confirms aloud."/></a>

An agent that phones customers and books their release slot. Speech becomes text, a LangGraph agent works out what the person wants, and the reply is spoken back over Exotel.

- **The rule that matters:** the agent books only after the customer agrees to a time.
- **After the call:** results reach our systems through signed webhooks. Idempotency keys stop a repeated webhook from being processed twice.
- **Also built:** real-time bulk ingestion for the renewal bot, replacing polling, with an hourly retry job.

`Python` `FastAPI` `LangGraph` `Exotel` `PostgreSQL`

### 2. Tool-using chatbot

<a href="https://adarshchauarsiya.github.io/AdarshChauarsiya/simulator/#chatbot"><img src="assets/chatbot.svg" width="880" alt="Animation: one spoken question needs two tools. The model calls loan lookup, then weather, then answers."/></a>

You ask by voice, and the model decides which of five tools it needs: weather, loan lookup, arXiv, Wikipedia or web search. Each result goes back to the model, so one question can use several tools before it answers. I wrote the weather and loan wrappers myself.

`Python` `LangGraph` `Groq` `Sarvam` `Streamlit`

<!-- Add the repo link here only after its API keys are revoked and removed from Git history:
[Code](https://github.com/AdarshChauarsiya/Agentic_Chatbot) -->

### 3. Document service orchestration

<a href="https://adarshchauarsiya.github.io/AdarshChauarsiya/simulator/#esign"><img src="assets/esign.svg" width="880" alt="Animation: Provider A times out, the circuit breaker opens, Provider B takes over, then a trial request succeeds and A returns as primary."/></a>

Internal teams call one API to get a document signed. Behind it sit several lenders and more than one signing provider.

- **Failover:** a circuit breaker watches the provider. When failures spike, traffic moves to the backup, and it returns once a trial request succeeds.
- **Shared state:** the breaker's state lives in Redis, so every server agrees on it. Feature flags control routing.
- **Now building:** a new service that generates documents as well as signing them, and signing by several people in sequence.

`Node.js` `Opossum` `Redis` `Flagsmith` `MongoDB` `Kafka` `PostgreSQL` `AWS`

### 4. BookNest, a MERN reading tracker

<a href="https://adarshchauarsiya.github.io/AdarshChauarsiya/simulator/#booknest"><img src="assets/booknest.svg" width="880" alt="Animation: a book is added to a shelf, then a double click sends it again and the database refuses the duplicate."/></a>

Search a catalogue, build a shelf and track what you are reading. It is a React rebuild of my earlier [Book-Store](https://github.com/AdarshChauarsiya/Book-Store). Passwords are hashed, logins use an httpOnly cookie, and a unique database index stops duplicates even when two requests arrive together.

`MongoDB` `Express` `React` `Node.js` · [Code](https://github.com/AdarshChauarsiya/booknest-mern)

### 5. TenMoves, live chess on the MERN stack

<a href="https://adarshchauarsiya.github.io/AdarshChauarsiya/simulator/#tenmoves"><img src="assets/tenmoves.svg" width="880" alt="Animation: White sends a bishop move, the server checks it is legal, saves it, and Black's board updates."/></a>

Start a game, share a six-letter code and play in the browser. The server checks every move, so a modified browser cannot cheat. Reload or lose your connection and you return to the same seat. Anyone else with the code can watch.

`MongoDB` `Express` `React` `Node.js` `Socket.IO` · [Code](https://github.com/AdarshChauarsiya/tenmoves-chess)

## Experience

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

## Tools I use

| | |
|---|---|
| **Languages** | JavaScript, Python, Java, C++, SQL |
| **Backend** | Node.js, Express, FastAPI, Socket.IO, Zeebe/Camunda, Kafka |
| **Frontend** | React, HTML, CSS |
| **AI** | LangGraph, LLM tool calling, speech to text, text to speech, LiveKit, scikit-learn |
| **Data** | MongoDB, PostgreSQL, MySQL, Redis |
| **Documents** | Chromium, Ghostscript, Apache PDFBox, Strapi |
| **Infrastructure** | AWS (EKS, S3), Docker, Jenkins, Grafana, Liquibase, Opossum, Flagsmith |

## More projects

- **[Movie Recommendation System](https://movie-recommendation-system-1-9e2r.onrender.com/)** suggests Bollywood and Hollywood films by text similarity. [How I built it](https://medium.com/@adarshkumarchaurasiya/movie-recommendation-system-bollywood-and-hollywood-using-python-streamlit-and-count-vectorizer-31877398c72c)
- **[OTP Fraud Prevention](https://github.com/AdarshChauarsiya/Otp-Based-Fraud)** approves a payment only when the person paying is within 200 m of the cardholder.
- **[Chess portfolio](https://adarshchauarsiya.github.io/Portfolio_1/)** plays through a Ruy Lopez as you scroll. Plain HTML, CSS and JavaScript.

---

<div align="center">

Your move: [email me](mailto:adarshkumarchaurasiya@gmail.com) or [say hello on LinkedIn](https://www.linkedin.com/in/adarshchaurasiya/).

</div>
