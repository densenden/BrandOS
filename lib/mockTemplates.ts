/**
 * Mock Templates for Template Studio
 *
 * Provides mock template data for the Template Studio app.
 * Each template has a category, content, and usage tracking.
 */

export type TemplateCategory = "email" | "social" | "presentation" | "document";

export interface Template {
  id: string;
  name: string;
  description: string;
  content: string;
  category: TemplateCategory;
  usageCount: number;
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Category labels for display
 */
export const categoryLabels: Record<TemplateCategory, string> = {
  email: "Email",
  social: "Social",
  presentation: "Presentation",
  document: "Document",
};

/**
 * Category descriptions
 */
export const categoryDescriptions: Record<TemplateCategory, string> = {
  email: "Email templates for client communication, newsletters, and outreach",
  social: "Social media post templates for various platforms",
  presentation: "Slide deck and presentation templates",
  document: "Document templates for proposals, reports, and briefs",
};

/**
 * Mock templates array
 */
export const mockTemplates: Template[] = [
  // Email Templates
  {
    id: "email-welcome",
    name: "Welcome Email",
    description: "Onboarding email for new clients or team members",
    category: "email",
    usageCount: 45,
    createdAt: new Date("2025-12-17"),
    updatedAt: new Date("2026-01-05"),
    content: `# Welcome to Studio Sen

Dear [Name],

Welcome to the Studio Sen family! We're thrilled to have you join us on this journey.

## What's Next?

Here's what you can expect in the coming days:

1. **Onboarding Call** - We'll schedule a brief call to understand your needs
2. **Access Setup** - You'll receive credentials for our Brand OS platform
3. **Resource Kit** - A curated set of brand guidelines and assets

## Our Commitment

At Studio Sen, we believe in:
- **Authenticity** - Being genuine in every interaction
- **Innovation** - Pushing boundaries while respecting heritage
- **Community** - Building lasting relationships

If you have any questions, don't hesitate to reach out.

Warmly,
The Studio Sen Team`,
  },
  {
    id: "email-project-update",
    name: "Project Update",
    description: "Regular project status update for stakeholders",
    category: "email",
    usageCount: 32,
    createdAt: new Date("2025-12-19"),
    updatedAt: new Date("2026-01-10"),
    content: `# Project Update: [Project Name]

Hi [Name],

Here's your weekly update on [Project Name].

## Progress Summary

**Completed this week:**
- [Task 1]
- [Task 2]
- [Task 3]

**In progress:**
- [Current task with estimated completion]

## Key Metrics

| Metric | Status |
|--------|--------|
| Timeline | On Track |
| Budget | Within scope |
| Quality | Meets standards |

## Next Steps

- [Upcoming milestone]
- [Scheduled review]

Let us know if you have questions or need clarification on any items.

Best,
[Your Name]`,
  },
  {
    id: "email-feedback-request",
    name: "Feedback Request",
    description: "Template for requesting feedback from clients or partners",
    category: "email",
    usageCount: 18,
    createdAt: new Date("2025-12-20"),
    updatedAt: new Date("2026-01-03"),
    content: `# We'd Love Your Feedback

Hi [Name],

Thank you for your recent collaboration with Studio Sen. Your experience matters to us, and we'd appreciate a few minutes of your time.

## Quick Feedback

We'd love to hear your thoughts on:

1. **Communication** - How well did we keep you informed?
2. **Quality** - Did the deliverables meet your expectations?
3. **Experience** - How was your overall experience working with us?

## Share Your Thoughts

[Feedback Link or Reply Instructions]

Your insights help us continuously improve and serve you better.

Thank you for your time,
The Studio Sen Team`,
  },

  // Social Templates
  {
    id: "social-product-launch",
    name: "Product Launch Announcement",
    description: "Social media post for new product or feature launches",
    category: "social",
    usageCount: 28,
    createdAt: new Date("2025-12-22"),
    updatedAt: new Date("2026-01-12"),
    content: `**Introducing [Product Name]**

We've been working on something special, and it's finally here.

[Product Name] is designed to [key benefit]. Whether you're [use case 1] or [use case 2], this is for you.

Key features:
- [Feature 1]
- [Feature 2]
- [Feature 3]

Available now. Link in bio.

#StudioSen #Innovation #[RelevantHashtag]`,
  },
  {
    id: "social-thought-leadership",
    name: "Thought Leadership Post",
    description: "Insightful post sharing industry expertise",
    category: "social",
    usageCount: 22,
    createdAt: new Date("2025-12-25"),
    updatedAt: new Date("2025-12-30"),
    content: `Here's what we've learned about [Topic]:

[Key insight or observation]

The common approach is to [conventional wisdom]. But we've found that [alternative perspective].

Three things that actually work:

1. [Actionable insight 1]
2. [Actionable insight 2]
3. [Actionable insight 3]

What's your experience with this? Share your thoughts below.

#BrandStrategy #Leadership #StudioSen`,
  },
  {
    id: "social-behind-scenes",
    name: "Behind the Scenes",
    description: "Authentic peek into the team or process",
    category: "social",
    usageCount: 35,
    createdAt: new Date("2025-12-24"),
    updatedAt: new Date("2026-01-18"),
    content: `A glimpse into how we work at Studio Sen:

[Photo/Video context]

This is [team member/process] working on [project/task].

What you don't see:
- [Interesting behind-the-scenes detail]
- [Human element]
- [Learning or challenge]

Every project is a team effort, and we love what we do.

#TeamStudioSen #BehindTheScenes #WorkCulture`,
  },

  // Presentation Templates
  {
    id: "pres-brand-overview",
    name: "Brand Overview Deck",
    description: "Introduction to brand identity and guidelines",
    category: "presentation",
    usageCount: 15,
    createdAt: new Date("2025-12-17"),
    updatedAt: new Date("2025-12-27"),
    content: `# Brand Overview

## Slide 1: Title
**[Brand Name]**
Brand Guidelines & Identity Overview

---

## Slide 2: Our Story
- Founded: [Year]
- Mission: [Mission statement]
- Vision: [Vision statement]

---

## Slide 3: Core Values
1. **Authenticity** - Being genuine in all communications
2. **Innovation** - Pushing boundaries while respecting heritage
3. **Sustainability** - Responsibility woven into everything
4. **Community** - Serving and strengthening our community

---

## Slide 4: Visual Identity
- Primary Colors: [Color codes]
- Typography: [Font families]
- Logo Usage: [Guidelines]

---

## Slide 5: Tone of Voice
- Clear and direct
- Confident but approachable
- Expert but not condescending

---

## Slide 6: Contact
[Contact information]`,
  },
  {
    id: "pres-project-proposal",
    name: "Project Proposal",
    description: "Proposal deck for new projects or initiatives",
    category: "presentation",
    usageCount: 24,
    createdAt: new Date("2025-12-18"),
    updatedAt: new Date("2026-01-05"),
    content: `# Project Proposal

## Slide 1: Title
**[Project Name]**
Proposal for [Client/Stakeholder]

---

## Slide 2: The Challenge
- Current situation: [Description]
- Pain points: [List]
- Impact: [Quantified if possible]

---

## Slide 3: Our Solution
**[Solution Name]**
[One-sentence description]

Key components:
- [Component 1]
- [Component 2]
- [Component 3]

---

## Slide 4: Approach
**Phase 1:** Discovery & Research
**Phase 2:** Strategy & Planning
**Phase 3:** Execution & Delivery
**Phase 4:** Review & Iteration

---

## Slide 5: Timeline & Investment
| Phase | Duration | Investment |
|-------|----------|------------|
| Phase 1 | [X] weeks | [Amount] |
| Phase 2 | [X] weeks | [Amount] |
| Phase 3 | [X] weeks | [Amount] |

---

## Slide 6: Next Steps
1. [Action item 1]
2. [Action item 2]
3. [Action item 3]`,
  },

  // Document Templates
  {
    id: "doc-creative-brief",
    name: "Creative Brief",
    description: "Brief template for creative projects",
    category: "document",
    usageCount: 42,
    createdAt: new Date("2025-12-17"),
    updatedAt: new Date("2026-01-10"),
    content: `# Creative Brief

## Project Overview
**Project Name:** [Name]
**Client:** [Client Name]
**Date:** [Date]
**Version:** [Version]

---

## Background
[Context about the client, their industry, and what led to this project]

---

## Objectives
**Primary Goal:** [Main objective]

**Secondary Goals:**
- [Goal 1]
- [Goal 2]
- [Goal 3]

---

## Target Audience
**Primary Audience:**
- Demographics: [Age, location, profession]
- Psychographics: [Values, interests, behaviors]
- Pain points: [What challenges do they face?]

---

## Key Message
**Core Message:** [Single most important takeaway]

**Supporting Points:**
1. [Point 1]
2. [Point 2]
3. [Point 3]

---

## Tone & Voice
[How should this communication feel? Reference brand tone guidelines]

---

## Deliverables
| Deliverable | Specifications | Due Date |
|-------------|----------------|----------|
| [Item 1] | [Specs] | [Date] |
| [Item 2] | [Specs] | [Date] |

---

## Success Metrics
- [Metric 1]
- [Metric 2]
- [Metric 3]`,
  },
  {
    id: "doc-meeting-notes",
    name: "Meeting Notes",
    description: "Structured template for capturing meeting discussions",
    category: "document",
    usageCount: 56,
    createdAt: new Date("2025-12-17"),
    updatedAt: new Date("2026-01-18"),
    content: `# Meeting Notes

**Date:** [Date]
**Time:** [Start] - [End]
**Location:** [Location/Video Call]

## Attendees
- [Name 1] - [Role]
- [Name 2] - [Role]
- [Name 3] - [Role]

---

## Agenda
1. [Topic 1]
2. [Topic 2]
3. [Topic 3]

---

## Discussion Summary

### [Topic 1]
[Key points discussed]

**Decision:** [If any decision was made]

### [Topic 2]
[Key points discussed]

**Decision:** [If any decision was made]

---

## Action Items
| Action | Owner | Due Date |
|--------|-------|----------|
| [Task 1] | [Name] | [Date] |
| [Task 2] | [Name] | [Date] |

---

## Next Meeting
**Date:** [Date]
**Agenda Preview:** [Topics to cover]`,
  },
  {
    id: "doc-case-study",
    name: "Case Study",
    description: "Template for showcasing project success stories",
    category: "document",
    usageCount: 19,
    createdAt: new Date("2025-12-21"),
    updatedAt: new Date("2026-01-12"),
    content: `# Case Study: [Project Name]

## Client Overview
**Client:** [Client Name]
**Industry:** [Industry]
**Project Duration:** [Timeline]

---

## The Challenge
[Describe the problem or opportunity the client faced. Be specific about pain points and their impact.]

---

## Our Approach
[Explain the strategy and methodology used to address the challenge.]

**Key Steps:**
1. [Step 1]
2. [Step 2]
3. [Step 3]

---

## The Solution
[Detail the specific solutions implemented. Include any innovative approaches or unique elements.]

---

## Results

### Quantitative Outcomes
- [Metric 1]: [Result with percentage/number]
- [Metric 2]: [Result with percentage/number]
- [Metric 3]: [Result with percentage/number]

### Qualitative Outcomes
- [Outcome 1]
- [Outcome 2]

---

## Client Testimonial
> "[Quote from the client about their experience and the results]"
>
> — [Name], [Title], [Company]

---

## Key Takeaways
- [Learning 1]
- [Learning 2]
- [Learning 3]`,
  },
];

/**
 * Get templates filtered by category
 */
export function getTemplatesByCategory(category: TemplateCategory): Template[] {
  return mockTemplates.filter((t) => t.category === category);
}

/**
 * Get template by ID
 */
export function getTemplateById(id: string): Template | undefined {
  return mockTemplates.find((t) => t.id === id);
}

/**
 * Get all categories with template counts
 */
export function getCategoryCounts(): Record<TemplateCategory, number> {
  return {
    email: mockTemplates.filter((t) => t.category === "email").length,
    social: mockTemplates.filter((t) => t.category === "social").length,
    presentation: mockTemplates.filter((t) => t.category === "presentation").length,
    document: mockTemplates.filter((t) => t.category === "document").length,
  };
}

/**
 * Get most used templates
 */
export function getMostUsedTemplates(limit: number = 5): Template[] {
  return [...mockTemplates].sort((a, b) => b.usageCount - a.usageCount).slice(0, limit);
}
