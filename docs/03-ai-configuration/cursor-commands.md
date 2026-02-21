# Cursor Slash Commands

Your project includes custom slash commands that make working with Cursor AI easier and more reliable.

## Using Slash Commands

1. Open Cursor Chat (Cmd+L or Ctrl+L)
2. Type `/` to see available commands
3. Select a command from the palette or type its full name (e.g., `/bootstrap`)
4. Follow the prompts

> **⚠️ Important:** Don't copy-paste commands. Type `/` first, then select from the palette or type the command name. Copy-pasting might not trigger the command properly in Cursor.

## AI Compliance Commands

These commands help ensure the AI follows your project's rules:

| Command          | When to Use                                                  |
| ---------------- | ------------------------------------------------------------ |
| `/bootstrap`     | First time opening the project - AI reads all docs and rules |
| `/start-session` | Beginning of each coding session                             |
| `/check-rules`   | If AI seems to be ignoring project standards                 |
| `/preflight`     | Before starting a complex task                               |

### `/bootstrap`

Use this command when you first open the project or when starting fresh. It forces the AI to:

- Read all documentation files
- Scan all rule files in `.cursor/rules/`
- List available UI components
- Confirm understanding of the project

**When to use:** First conversation with the AI in a new project.

### `/start-session`

Quick way to start a coding session with rule confirmation. The AI will:

- Confirm it has read the rules
- List available UI components
- Remind you of the top 3 coding rules

**When to use:** At the beginning of each coding session.

### `/check-rules`

If you notice the AI is ignoring project standards or making mistakes, use this to reset its understanding. The AI will:

- Re-read all rule files
- Summarize the most important rules
- List any rules it may have been ignoring
- Confirm it will follow all rules going forward

**When to use:** Mid-conversation if AI behavior seems off.

### `/preflight`

Run through a compliance checklist before starting a complex task. The AI will verify:

- Documentation has been read
- Existing components are known
- Requirements are clear
- Code standards will be followed

**When to use:** Before starting complex features or major changes.

## Planning Commands

### `/project-plan`

**Recommended first step!** Creates a comprehensive project plan by asking simple, beginner-friendly questions about your project vision, features, pages, user flows, and implementation approach.

The AI will:

- Read your existing project configuration (colors, fonts, integrations already set in the wizard)
- Ask simple questions one at a time (no technical jargon)
- Create a detailed `PROJECT-PLAN.md` document in Cursor's Plan mode format
- Generate actionable todos that guide step-by-step implementation

**When to use:** Right after generating your project, before you start building features. This plan becomes the roadmap for all future development.

**Example questions you'll be asked:**

- "What is this website or app going to do?"
- "Who will use it?"
- "What are the main features?"
- "What additional pages do you need?"
- "How will people use your site?"

The generated plan includes:

- Project vision and goals
- Feature list with priorities
- Page structure
- User flows
- Data requirements
- Implementation phases
- Actionable todos for building

## Interactive Commands

These commands guide you through common tasks with structured questions:

| Command         | Purpose                                       |
| --------------- | --------------------------------------------- |
| `/add-form`     | Create a form with proper validation          |
| `/add-page`     | Create a new page with SEO and responsiveness |
| `/new-feature`  | Plan and build a new feature                  |
| `/fix-bug`      | Debug issues systematically                   |
| `/connect-api`  | Integrate with external APIs                  |
| `/improve-ui`   | Enhance existing components                   |
| `/refactor`     | Clean up code safely                          |
| `/explain-code` | Understand unfamiliar code                    |
| `/deploy-prep`  | Prepare for deployment                        |

### `/add-form`

Creates a form with guided questions about:

- Purpose of the form
- Required fields
- Validation rules
- Submission handling
- Success messages

The AI will use existing form components, Zod validation, and proper error handling.

### `/add-page`

Creates a new page with questions about:

- URL path
- Page purpose
- Content to display
- User actions
- Data requirements

The AI will ensure mobile-first design, SEO metadata, and proper state handling.

### `/new-feature`

Plans a new feature by asking about:

- Feature description
- User flow
- Edge cases
- Business rules
- Data needs

The AI will check for reusable components, identify impacts, and create an implementation plan before coding.

### `/fix-bug`

Systematically debugs issues by gathering:

- Error messages
- Problem location
- Expected vs actual behavior
- Steps to reproduce

The AI will explain the issue in plain English, propose fixes, and apply them safely.

### `/connect-api`

Helps integrate external APIs by asking about:

- API service
- Documentation
- Data to fetch/send
- Usage location
- Authentication needs

The AI will provide environment variable setup, explain steps, and create the integration with error handling.

### `/improve-ui`

Enhances UI components by asking about:

- Target component/page
- Current issues
- Desired outcome
- Constraints

The AI will review the implementation, suggest improvements using your design system, and ask for approval before making changes.

### `/refactor`

Cleans up code by asking about:

- File to refactor
- Issues to address
- Scope of changes

The AI will identify improvements, explain them, and ask for approval before refactoring.

### `/explain-code`

Explains code in plain English by asking:

- Which code is confusing
- Specific parts to clarify

The AI will explain what the code does, why it's written that way, and how it connects to other parts of the app.

### `/deploy-prep`

Runs a deployment checklist covering:

- Environment variables
- Build tests
- Type checking
- Security review
- Database migrations

The AI will identify any blockers and list manual tasks needed.

## Tips for Best Results

1. **Create your project plan first with `/project-plan`** - This creates a comprehensive roadmap that guides all future development
2. **Start each session with `/start-session`** - Reminds the AI of project rules and available components
3. **Use `/preflight` before complex tasks** - Ensures proper planning and compliance
4. **If AI ignores rules, use `/check-rules`** - Resets the AI's understanding of project standards
5. **Start fresh conversations** - Long conversations can cause rule drift; start new for new features
6. **Use `@rules` explicitly** - Type `@rules` at conversation start to explicitly include all rules
7. **Reference specific rules** - Use `@core-005-security` if AI ignores a specific rule
8. **The "Repeat After Me" technique** - Make AI repeat important rules back to you if it keeps making mistakes

## Advanced Techniques

### Using `@codebase`

For full project context, use:

```
@codebase Tell me about the architecture of this project and what rules I should follow.
```

This uses Cursor's codebase indexing to search the entire project.

### Using `@rules`

Explicitly include all rules in context:

```
@rules Now help me build a new feature
```

### Using `@docs`

Add external documentation:

1. Type `@Docs` in chat
2. Select "Add new doc"
3. Add URLs for shadcn/ui, API docs, etc.

Then reference with `@Docs shadcn` in conversations.

### Force Codebase Reindexing

If the AI seems to miss files:

1. Open Cursor Settings (Cmd+, or Ctrl+,)
2. Go to **Features** > **Codebase Indexing**
3. Click **Resync Index**

## Troubleshooting

**AI keeps ignoring rules:**

- Use `/check-rules` to reset understanding
- Start a fresh conversation
- Use `@rules` explicitly at conversation start

**AI doesn't know about components:**

- Use `/start-session` to refresh component knowledge
- Reference components explicitly: "use the Button component from @/components/ui/button"

**AI makes the same mistake repeatedly:**

- Use the "Repeat After Me" technique
- Reference the specific rule: `@core-005-security`
- Start a completely new conversation

**Commands don't appear:**

- Make sure you're in the project root
- Commands are in `.cursor/commands/` directory
- Restart Cursor if needed

