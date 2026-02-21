#!/usr/bin/env python3
"""Generate the Vibe Coding Checklist PDF."""

from reportlab.lib.pagesizes import letter
from reportlab.lib.colors import HexColor
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.units import inch
from reportlab.platypus import (
    SimpleDocTemplate, Paragraph, Spacer, PageBreak,
    Table, TableStyle, KeepTogether
)
from reportlab.lib.enums import TA_LEFT, TA_CENTER

# Colors
LIME = HexColor('#84CC16')
DARK_BG = HexColor('#0D1117')
GRAY_TEXT = HexColor('#8B949E')
WHITE_TEXT = HexColor('#E6EDF3')
DARK_CARD = HexColor('#161B22')
BORDER = HexColor('#30363D')

OUTPUT = 'public/vibe-coding-checklist.pdf'

def build():
    doc = SimpleDocTemplate(
        OUTPUT,
        pagesize=letter,
        topMargin=0.6*inch,
        bottomMargin=0.6*inch,
        leftMargin=0.75*inch,
        rightMargin=0.75*inch,
    )

    styles = {
        'title': ParagraphStyle('Title', fontName='Helvetica-Bold', fontSize=28, leading=34, textColor=LIME, alignment=TA_CENTER),
        'subtitle': ParagraphStyle('Subtitle', fontName='Helvetica', fontSize=13, leading=18, textColor=GRAY_TEXT, alignment=TA_CENTER),
        'phase': ParagraphStyle('Phase', fontName='Helvetica-Bold', fontSize=18, leading=24, textColor=LIME, spaceBefore=12),
        'h3': ParagraphStyle('H3', fontName='Helvetica-Bold', fontSize=13, leading=18, textColor=WHITE_TEXT, spaceBefore=10, spaceAfter=4),
        'body': ParagraphStyle('Body', fontName='Helvetica', fontSize=10.5, leading=15, textColor=WHITE_TEXT),
        'bullet': ParagraphStyle('Bullet', fontName='Helvetica', fontSize=10.5, leading=15, textColor=WHITE_TEXT, leftIndent=18, bulletIndent=6),
        'sub_bullet': ParagraphStyle('SubBullet', fontName='Helvetica', fontSize=10, leading=14, textColor=GRAY_TEXT, leftIndent=36, bulletIndent=24),
        'template': ParagraphStyle('Template', fontName='Courier', fontSize=9.5, leading=14, textColor=LIME, leftIndent=18, backColor=DARK_CARD),
        'footer': ParagraphStyle('Footer', fontName='Helvetica', fontSize=9, leading=12, textColor=GRAY_TEXT, alignment=TA_CENTER),
    }

    elements = []
    S = lambda pts: Spacer(1, pts)
    B = lambda text: Paragraph(f'\u2022 {text}', styles['bullet'])
    SB = lambda text: Paragraph(f'  - {text}', styles['sub_bullet'])

    # ── Title Page ──
    elements.append(S(80))
    elements.append(Paragraph('Vibe Coding Checklist', styles['title']))
    elements.append(S(12))
    elements.append(Paragraph('The non-obvious playbook for shipping your first AI-built product', styles['subtitle']))
    elements.append(S(8))
    elements.append(Paragraph('vibecodingstarterkit.io', styles['footer']))
    elements.append(S(40))
    elements.append(Paragraph('What this is:', styles['h3']))
    elements.append(Paragraph(
        'This is not a generic "install Node.js" guide. This is the stuff we learned after helping dozens of non-technical founders ship real products with AI coding tools - the settings nobody mentions, the prompting patterns that actually work, and the launch-day mistakes that cost people weeks.',
        styles['body']
    ))
    elements.append(PageBreak())

    # ── Phase 1 ──
    elements.append(Paragraph('Phase 1: The Right Setup', styles['phase']))
    elements.append(S(6))
    elements.append(Paragraph('Most tutorials tell you to install Cursor and start coding. Here is what they skip.', styles['body']))
    elements.append(S(8))

    elements.append(Paragraph('Cursor Settings That Matter', styles['h3']))
    elements.append(B('Turn on <b>Composer</b> (not just Chat) - it can edit multiple files at once'))
    elements.append(B('Set your AI model to <b>Claude Sonnet</b> for everyday coding, switch to <b>Claude Opus</b> for complex architecture decisions'))
    elements.append(B('Enable <b>"Always show suggested edits"</b> so you can review before accepting'))
    elements.append(B('Turn off <b>"Auto-accept"</b> until you are comfortable reading diffs'))
    elements.append(B('Set up <b>.cursor/rules/</b> with <b>.mdc</b> rule files for your stack and conventions'))
    elements.append(S(8))

    elements.append(Paragraph('Cursor Rules (.cursor/rules/*.mdc)', styles['h3']))
    elements.append(B('Rules live in <b>.cursor/rules/</b> as <b>.mdc</b> files (the old single .cursorrules file is deprecated)'))
    elements.append(B('Four rule types: <b>Always</b> (loads every chat), <b>Auto Attached</b> (loads when matching file globs), <b>Agent Requested</b> (AI pulls when needed), <b>Manual</b>'))
    elements.append(B('The Vibe Coding Starter Kit comes with <b>pre-configured rules</b> - you don\'t need to write your own from scratch'))
    elements.append(B('Example: a rule with glob <b>*.tsx</b> auto-attaches React/TypeScript conventions whenever you edit a component'))
    elements.append(S(4))
    elements.append(Paragraph(
        '# Example .cursor/rules/react.mdc frontmatter:<br/>'
        '---<br/>'
        'description: React component conventions<br/>'
        'globs: "**/*.tsx"<br/>'
        'alwaysApply: false<br/>'
        '---<br/>'
        'Use server components by default. Only add "use client" when needed.<br/>'
        'Keep components small - under 100 lines. Extract early.',
        styles['template']
    ))
    elements.append(S(8))

    elements.append(Paragraph('Your First Prompt Session', styles['h3']))
    elements.append(B('Start with a single prompt describing your <b>entire app</b> at a high level'))
    elements.append(B('Do NOT start building features immediately - first establish the project structure'))
    elements.append(B('Ask the AI to create your folder structure, layout, and navigation before any features'))
    elements.append(B('Spend 20 minutes on this foundation prompt - it saves 20 hours later'))

    elements.append(PageBreak())

    # ── Phase 2 ──
    elements.append(Paragraph('Phase 2: The Prompt Framework', styles['phase']))
    elements.append(S(6))
    elements.append(Paragraph('"Be specific" is useless advice. Here is an actual framework you can use every time.', styles['body']))
    elements.append(S(8))

    elements.append(Paragraph('The CRISP Framework', styles['h3']))
    elements.append(B('<b>C - Context:</b> What exists right now? What file are you in? What is already built?'))
    elements.append(B('<b>R - Role:</b> "You are a senior full-stack developer building a SaaS product"'))
    elements.append(B('<b>I - Intent:</b> What are you trying to accomplish? Be specific about the end result.'))
    elements.append(B('<b>S - Scope:</b> What should it touch and what should it NOT touch?'))
    elements.append(B('<b>P - Proof:</b> How will you know it worked? "The button should redirect to /dashboard"'))
    elements.append(S(8))

    elements.append(Paragraph('Before and After Example', styles['h3']))
    elements.append(Paragraph('Bad prompt:', styles['body']))
    elements.append(Paragraph('"Add a login page"', styles['template']))
    elements.append(S(6))
    elements.append(Paragraph('Good prompt (using CRISP):', styles['body']))
    elements.append(Paragraph(
        'Context: I have a Next.js 14 app with Tailwind. No auth is set up yet.<br/>'
        'Role: Senior full-stack dev.<br/>'
        'Intent: Create email/password login with NextAuth.js and a credentials provider.<br/>'
        'Scope: Create /login page, auth API route, and session provider. Do NOT modify existing pages.<br/>'
        'Proof: After logging in, user should redirect to /dashboard and see their email displayed.',
        styles['template']
    ))
    elements.append(S(8))

    elements.append(Paragraph('Prompt Anti-Patterns', styles['h3']))
    elements.append(B('Never say "make it better" - always say what specifically to improve'))
    elements.append(B('Never paste an entire error log without context - summarize what you were doing'))
    elements.append(B('Never ask for multiple unrelated features in one prompt - one thing at a time'))
    elements.append(B('Never say "fix this" without saying what "working" looks like'))

    elements.append(PageBreak())

    # ── Phase 3 ──
    elements.append(Paragraph('Phase 3: Architecture Decisions You Will Regret', styles['phase']))
    elements.append(S(6))
    elements.append(Paragraph('AI will happily build you a mess if you let it. These guardrails save you from a rewrite.', styles['body']))
    elements.append(S(8))

    elements.append(Paragraph('The 3-Page Rule', styles['h3']))
    elements.append(B('Start with a maximum of 3 pages: Landing, Dashboard, and one core feature'))
    elements.append(B('Resist the urge to build Settings, Profile, Admin, etc. on day one'))
    elements.append(B('Each new page adds complexity to routing, navigation, auth guards, and testing'))
    elements.append(B('Ship the 3-page version first, validate it works, then expand'))
    elements.append(S(8))

    elements.append(Paragraph('When to Say "No" to AI Suggestions', styles['h3']))
    elements.append(B('<b>"Let me add a custom hook for that"</b> - Not until you use the same logic 3+ times'))
    elements.append(B('<b>"We should add a context provider"</b> - Only if prop drilling goes deeper than 3 levels'))
    elements.append(B('<b>"Let me create a component library"</b> - Use shadcn/ui or similar instead of custom'))
    elements.append(B('<b>"We need a state management solution"</b> - useState and useContext are enough for an MVP'))
    elements.append(B('<b>"Let me add error boundaries everywhere"</b> - One at the root is fine for now'))
    elements.append(S(8))

    elements.append(Paragraph('The Component Explosion Problem', styles['h3']))
    elements.append(B('AI loves creating new files. You will have 50 components before you know it.'))
    elements.append(B('Rule: If a component is used once, it does not need its own file yet'))
    elements.append(B('Keep your components/ folder under 15 files until post-launch'))
    elements.append(B('Flat is better than nested - avoid components/ui/buttons/primary/index.tsx'))

    elements.append(PageBreak())

    # ── Phase 4 ──
    elements.append(Paragraph('Phase 4: Launch Day Playbook', styles['phase']))
    elements.append(S(6))
    elements.append(Paragraph('The actual pre-launch checklist that people forget (and then scramble to fix at midnight).', styles['body']))
    elements.append(S(8))

    elements.append(Paragraph('DNS and Domain (Do This 48 Hours Early)', styles['h3']))
    elements.append(B('Point your domain to your hosting provider (Vercel, Netlify, etc.)'))
    elements.append(B('DNS propagation takes 24-48 hours - do not wait until launch day'))
    elements.append(B('Test with <b>dnschecker.org</b> to verify propagation globally'))
    elements.append(B('Set up both www and non-www redirects'))
    elements.append(B('Enable HTTPS/SSL - most hosts do this automatically'))
    elements.append(S(8))

    elements.append(Paragraph('Payments (Stripe Specifically)', styles['h3']))
    elements.append(B('Switch from Stripe <b>test mode to live mode</b> - this is a separate API key'))
    elements.append(B('Update BOTH publishable key AND secret key in your environment variables'))
    elements.append(B('Re-create your products/prices in live mode (they do not copy over)'))
    elements.append(B('Test a real $1 charge to yourself to verify the full flow'))
    elements.append(B('Set up the Stripe webhook endpoint for your production URL'))
    elements.append(S(8))

    elements.append(Paragraph('SEO and Social Sharing', styles['h3']))
    elements.append(B('Add title, description, and og:image meta tags to every page'))
    elements.append(B('Test social preview cards at <b>opengraph.xyz</b>'))
    elements.append(B('Create a proper favicon (use <b>realfavicongenerator.net</b>)'))
    elements.append(B('Submit your sitemap to Google Search Console'))
    elements.append(B('Add robots.txt - make sure you are not accidentally blocking crawlers'))
    elements.append(S(8))

    elements.append(Paragraph('Monitoring and Analytics', styles['h3']))
    elements.append(B('Set up <b>Vercel Analytics</b> or <b>Plausible</b> (avoid Google Analytics for MVP)'))
    elements.append(B('Add <b>Sentry</b> or similar error tracking - you need to know when things break'))
    elements.append(B('Set up uptime monitoring (<b>Betterstack</b> free tier works great)'))
    elements.append(B('Test that analytics fires on page load and key actions'))

    elements.append(PageBreak())

    # ── Phase 5 ──
    elements.append(Paragraph('Phase 5: Post-Launch First 48 Hours', styles['phase']))
    elements.append(S(6))
    elements.append(Paragraph('You shipped. Now what? The first 48 hours determine if your launch has momentum or dies quietly.', styles['body']))
    elements.append(S(8))

    elements.append(Paragraph('Hour 0-2: Monitor Everything', styles['h3']))
    elements.append(B('Watch your error tracking dashboard - first-hour bugs are critical'))
    elements.append(B('Monitor server logs for 500 errors or slow responses'))
    elements.append(B('Check that signup/payment flows work from a fresh incognito browser'))
    elements.append(B('Test on mobile - this is where 60% of your traffic will come from'))
    elements.append(S(8))

    elements.append(Paragraph('Hour 2-12: Get Your First 10 Users', styles['h3']))
    elements.append(B('Post on <b>X/Twitter</b> with a build-in-public angle (people love founder stories)'))
    elements.append(B('Share on <b>Hacker News</b> "Show HN" - write a genuine, non-promotional post'))
    elements.append(B('Post in relevant <b>Reddit</b> communities (not as an ad - share what you learned)'))
    elements.append(B('Share in <b>Indie Hackers</b>, <b>Product Hunt</b> discussions, and relevant Discord servers'))
    elements.append(B('Send a personal message to 10 people who would genuinely benefit from your product'))
    elements.append(S(8))

    elements.append(Paragraph('Hour 12-48: Learn and Iterate', styles['h3']))
    elements.append(B('Reply to every single comment and piece of feedback within 2 hours'))
    elements.append(B('Look for patterns: What do people get confused by? Where do they drop off?'))
    elements.append(B('Fix the #1 friction point immediately - speed matters more than perfection'))
    elements.append(B('Write down the 3 most common questions - these become your FAQ or onboarding improvements'))
    elements.append(B('Do NOT add new features yet - fix what is broken and improve what exists'))
    elements.append(S(8))

    elements.append(Paragraph('What "Success" Looks Like at 48 Hours', styles['h3']))
    elements.append(B('10+ real signups (not friends and family)'))
    elements.append(B('At least 1 piece of unsolicited feedback'))
    elements.append(B('Zero critical bugs in production'))
    elements.append(B('You know exactly what to build next (based on real user behavior, not guesses)'))

    elements.append(S(30))
    elements.append(Paragraph('Built with vibecodingstarterkit.io', styles['footer']))

    def draw_dark_bg(canvas, doc):
        canvas.saveState()
        canvas.setFillColor(DARK_BG)
        canvas.rect(0, 0, letter[0], letter[1], fill=True, stroke=False)
        canvas.restoreState()

    doc.build(elements, onFirstPage=draw_dark_bg, onLaterPages=draw_dark_bg)
    print(f'PDF generated: {OUTPUT}')

if __name__ == '__main__':
    build()
