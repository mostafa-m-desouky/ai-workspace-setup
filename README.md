# AI Workspace Setup & Prompt Engineering Task Log

Foundational workspace for the Frontend AI track, featuring workspace conventions and Prompt Engineering iteration logs.

---

## 🚀 Task Overview

This project demonstrates the practical application of **Prompt Engineering techniques** to build an interactive HTML and JavaScript Product Filter application.

* **Project Goal:** Building a lightweight web page with JavaScript to filter products by category in real-time.
* **Tech Stack:** HTML5, Modern ES6 JavaScript, Node.js (LTS), Cursor IDE.

---

## 🧪 Prompt Iteration Log (The 6 Iterations)

### Version 0 (Naive Prompt)
* **Technique:** None (Naive one-liner)
* **Prompt:** `Write HTML and JavaScript code to filter products.`
* **Output:** Basic HTML snippet with 3 hardcoded `<div>` tags and a simple JS `filter()` function. No UI inputs, no dynamic DOM rendering, and no CSS styling.
* **Analysis Note:** Too basic. It lacked UI input controls like dropdown select menus and required manual code changes in JS to test different categories.

### Version 1 (Iteration 1)
* **Technique:** Role Assignment
* **Prompt:** `You are a Senior Frontend Developer specializing in vanilla JavaScript and HTML5. Write a clean, modular HTML and JavaScript solution to filter products dynamically.`
* **Output:** A clean HTML structure with a `<select>` dropdown menu, a product container, and organized ES6 JavaScript code.
* **Analysis Note:** Assigning the Senior Frontend Developer role instantly improved code organization, variable naming, and ES6 standard practices.

### Version 2 (Iteration 2)
* **Technique:** Context & Motivation
* **Prompt:** `You are a Senior Frontend Developer. Write HTML and JS to filter products dynamically. Context: This code will be used as a lightweight component in a high-traffic dashboard. It must handle empty results gracefully.`
* **Output:** Added an explicit "No products found" UI state and optimized DOM manipulation logic.
* **Analysis Note:** Adding performance context pushed the AI to cover edge cases like empty search results automatically.

### Version 3 (Iteration 3)
* **Technique:** Few-shot Examples
* **Prompt:** `You are a Senior Frontend Developer. Write HTML and JS to filter products. Context: Light dashboard component. Example Data Structure: [{ id: 1, name: 'Laptop', category: 'Electronics', price: 999 }]`
* **Output:** The JS output matched the exact JSON schema provided, formatting product titles and currency correctly.
* **Analysis Note:** Data examples removed ambiguity—the AI stopped guessing field names and created exact template literals matching the specified JSON format.

### Version 4 (Iteration 4)
* **Technique:** Output Structure
* **Prompt:** `You are a Senior Frontend Developer. Write HTML and JS to filter products. Required Output Structure: 1. Clean HTML code block. 2. JS inside script tag. 3. 3-bullet point summary.`
* **Output:** Strictly structured response containing the requested 3 sections without conversational filler text.
* **Analysis Note:** Specifying output structure made the response direct, organized, and easy to copy.

### Version 5 (Iteration 5)
* **Technique:** Step Decomposition
* **Prompt:** `You are a Senior Frontend Developer. Write HTML and JS to filter products. Think step-by-step: Step 1: Define mock dataset. Step 2: Build dropdown UI. Step 3: Implement change event listeners. Step 4: Write filter & render logic. Step 5: Handle reset/all categories.`
* **Output:** A complete, single-file HTML/JS page with category reset options, empty state handling, and clean code comments.
* **Analysis Note:** Step-by-step guidance guaranteed no key features or reset states were missed in the code output.

---

## 📊 Cross-Model Comparison (Claude vs ChatGPT)

| Criteria | Claude (3.5 Sonnet / Opus) | ChatGPT (GPT-4o) |
| :--- | :--- | :--- |
| **Tone & Style** | Direct, concise, and strictly adheres to prompt guidelines. | Friendly and descriptive, often adds setup commentary. |
| **Code Quality** | Clean modular JS using modern `addEventListener` and standard DOM methods. | Functional code, but initially generated inline `onchange=""` attributes. |
| **Structure Adherence** | Followed steps 1 to 5 precisely without skipping any step. | Grouped step 3 & 4 together and added extra unrequested styling classes. |

---

## 🛠️ Reusable Final Template

```text
You are an expert [ROLE / JOB TITLE].

Context:
[INSERT CONTEXT AND WHY THIS MATTERS]

Task:
[INSERT TASK DESCRIPTION]

Example Input/Output Data:
[INSERT DATA STRUCTURE OR EXAMPLES]

Please process the request step-by-step:
1. Define dataset structure
2. Build UI elements
3. Implement core logic & edge cases

Output Format Requirements:
- [INSERT FORMAT RULE 1]
- [INSERT FORMAT RULE 2]