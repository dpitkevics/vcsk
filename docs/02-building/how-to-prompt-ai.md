# How to Prompt AI Effectively

The AI in Cursor knows your project structure, components, and patterns. Here's how to get the best results.

## Good Prompts

**Specific and Clear:**
```
Create a user profile page that shows:
- User avatar, name, and email
- Subscription status with a badge
- Recent activity list (last 5 items)
- Button to edit profile
```

**With Context:**
```
Add a settings page similar to the dashboard page, 
but with sections for account, notifications, and billing.
Use the same layout pattern.
```

**Incremental:**
```
First, create a UserProfile component that displays 
user info. Then, add a form to edit the name and email.
```

## Bad Prompts (AI Will Ask Questions)

- ❌ "make a dashboard"
- ❌ "add a page"
- ❌ "create a form"
- ❌ "build a feature"

## What AI Knows Automatically

- Your UI Kit components (Button, Input, Card, etc.)
- Your brand colors and design tokens
- Your project structure and patterns
- Security requirements
- Architecture rules

## Example Conversation

**You:** "I need a pricing page"

**AI:** "I want to help you build this, but I need a bit more detail:
- What pricing tiers should be displayed?
- Should it include a comparison table?
- Do you want a CTA button for each tier?
- Should it connect to Stripe for checkout?"

**You:** "Three tiers: Starter ($9), Pro ($29), Enterprise (Custom). 
Each has a CTA button. Include feature comparison. 
Connect to Stripe checkout."

**AI:** [Generates complete pricing page with all requirements]

## Tips

1. **Be specific** - Include details about data, actions, states
2. **Reference existing code** - "Similar to the dashboard page"
3. **Break it down** - Complex features into smaller steps
4. **Let AI ask** - It's trained to clarify when needed

