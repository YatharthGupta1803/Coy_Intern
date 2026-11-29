# Coy_Intern

A mobile-first Next.js prototype for **Coy**, built with React, Next.js App Router, Tailwind CSS, and JSON file persistence.

## Getting Started

1. Clone the repository and enter the project folder:
   ```bash
   git clone https://github.com/YatharthGupta1803/Coy_Intern.git
   cd Coy_Intern
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Open `http://localhost:3000` in your browser (or `http://localhost:3000/styleguide` for the component library).

---

## Problems I Identified

### 1. The SMS can easily be overlooked
A text saying someone likes you may be ignored or mistaken for spam. If the recipient doesn't trust it, they may never open Coy.

### 2. Pranks can cause emotional harm
Someone from my college or workplace who dislikes me could add me as a crush. Knowing a lot about me, they could build an emotional connection while staying anonymous, then ghost me and leave me hurt.

### 3. Unwanted people can repeatedly reach me
If my number is leaked, strangers could add me. A toxic ex could also keep adding me and sending notes.

---

## Suggested Core Features

### Feature 1: Trusted Invites and Recipient Controls
*Addresses problems 1 and 3*

- Keep the first SMS neutral, point it to Coy's official website, and offer WhatsApp updates after the person opts in.
- Let people choose who can add them, such as anyone or only verified members of their college or workplace.
- Limit how many crushes a person can add, and how many new invites and notes someone can receive each month.
- Allow people to block a sender without learning their identity, or opt out of Coy entirely.

**Why it's required:** People need to trust the invitation before they respond, and they need control over who can reach them.

### Feature 2: Time-Limited Crushes
*Addresses problem 2, and limits how long unwanted contact in problem 3 can last*

- Anonymous conversations last 7 days, with one 7-day extension if both agree.
- Before time runs out, the sender can choose to reveal their identity and confess, or let the crush expire.
- If there's no match or voluntary reveal, the chat closes without revealing anyone, and the sender can't add that person again.

**Why it's required:** It stops one anonymous conversation from running for months, which limits the emotional investment a prankster can build. It can't prevent pranks entirely.
