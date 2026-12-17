# AI Tools and Best Practices — Development Record

The project brief asks the learner to use AI for at least three tasks and record the prompts and how the output was checked. Use this page as a template: replace or supplement the examples with the exact prompts and tools you personally used. Do not claim a tool was used if it was not.

## Example tasks and prompts

### 1. Project structure and code generation
**Example prompt:** “Suggest a clean MERN folder structure for a medicine reminder app with separate client and server folders, authentication, medicine CRUD routes and Mongoose models.”

**How to verify:** Compare the folder structure with the project requirements. Start both applications and check imports, routes and scripts. Review each generated file rather than accepting code blindly.

### 2. Debugging authentication
**Example prompt:** “My Express login route returns 401 for a registered user. Help me debug bcrypt password comparison and JWT creation. Explain the likely causes and propose a minimal fix.”

**How to verify:** Test a correct password and an incorrect password. Confirm the password field is excluded from normal user queries and that the token is required by protected endpoints. Never paste real passwords or secret keys into an AI prompt.

### 3. Reminder status logic
**Example prompt:** “Review this JavaScript reminder-status function. It must return Taken, Missed, Upcoming or Due Now based on a scheduled date/time and the current time. Identify date-boundary and timezone edge cases.”

**How to verify:** Test a past date, a future date, a time earlier today, a time later today, and a record already marked Taken. Confirm the UI labels match the expected results.

### 4. UI and responsive design (optional)
**Example prompt:** “Review this medicine dashboard layout for accessibility and mobile responsiveness. Suggest improvements without changing the required features.”

**How to verify:** Use keyboard navigation, inspect labels and contrast, and test narrow and wide browser sizes.

## Learner's actual AI usage log
| Date | Tool | Exact prompt/task | What I changed | How I verified it |
|---|---|---|---|---|
| Add date | Add tool | Paste exact prompt | Describe edits | Describe test and result |
| Add date | Add tool | Paste exact prompt | Describe edits | Describe test and result |
| Add date | Add tool | Paste exact prompt | Describe edits | Describe test and result |

## Good practices
- Treat AI output as a draft, not as guaranteed-correct code.
- Run the app and test each feature after applying a suggestion.
- Check authorization and data ownership on the server, not only in React.
- Do not expose `.env` values, API keys, passwords or private user data.
- Keep a record of the real prompts, edits and test evidence for the project report.
