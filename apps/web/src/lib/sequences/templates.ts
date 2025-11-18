export interface SequenceStep {
  step_number: number;
  subject: string;
  body: string;
  delay_hours?: number;
}

export interface SequenceTemplate {
  name: string;
  template_type: "cold" | "followup" | "nurture";
  description: string;
  steps: SequenceStep[];
}

export const SEQUENCE_TEMPLATES: Record<string, SequenceTemplate> = {
  cold_outreach: {
    name: "Cold Outreach",
    template_type: "cold",
    description: "Initial contact with new leads",
    steps: [
      {
        step_number: 1,
        subject: "Quick question about {company_name}",
        body: `Hi {contact_name},

I've been following {company_name} and am impressed with your work in the event space.

I thought of you because we've helped similar companies streamline their [service area] process, which typically saves them 5-10 hours per week.

Would you be open to a quick 15-min call to explore if there's a fit?

Best regards`,
        delay_hours: 0,
      },
    ],
  },

  followup: {
    name: "Follow-up Sequence",
    template_type: "followup",
    description: "Multi-step follow-up after initial contact",
    steps: [
      {
        step_number: 1,
        subject: "Let's connect about {company_name}",
        body: `Hi {contact_name},

I wanted to reach out regarding your event operations at {company_name}.

We've been working with similar companies to improve their efficiency, and I thought it might be worth a conversation.

Free for a quick call this week?

Best,`,
        delay_hours: 0,
      },
      {
        step_number: 2,
        subject: "Re: Let's connect about {company_name}",
        body: `Hi {contact_name},

Didn't hear back on my last email - wanted to make sure it didn't get lost in the noise.

I'm still interested in exploring a potential fit. No pressure either way.

Let me know if you'd like to chat.

Best,`,
        delay_hours: 72,
      },
      {
        step_number: 3,
        subject: "One more thing about {company_name}",
        body: `Hi {contact_name},

Last attempt to reach you. I've found that event companies like {company_name} typically save significant time with our approach.

If you're not interested, no worries - just let me know and I won't follow up again.

Best,`,
        delay_hours: 168,
      },
    ],
  },

  nurture: {
    name: "Nurture Campaign",
    template_type: "nurture",
    description: "Long-term nurture for warm leads",
    steps: [
      {
        step_number: 1,
        subject: "Resource: How {company_name} can save time",
        body: `Hi {contact_name},

I came across a case study that might interest you - another event company like {company_name} saved 12 hours per week using our system.

Attached is the full breakdown. Let me know if you'd like to discuss further.

Best regards`,
        delay_hours: 0,
      },
      {
        step_number: 2,
        subject: "Industry insights for event companies",
        body: `Hi {contact_name},

Thought you might find this interesting - we just published a guide on how companies like {company_name} are adapting to changes in the industry.

Let me know your thoughts.

Best,`,
        delay_hours: 240,
      },
      {
        step_number: 3,
        subject: "Demo: See it in action",
        body: `Hi {contact_name},

Since you've been interested in exploring options for {company_name}, I wanted to offer a personalized demo.

It takes just 15 minutes and you'll see exactly how we can help.

Available next week?

Best regards`,
        delay_hours: 480,
      },
    ],
  },
};

export function getTemplate(templateType: string): SequenceTemplate | null {
  const key = Object.keys(SEQUENCE_TEMPLATES).find(
    (k) => SEQUENCE_TEMPLATES[k].template_type === templateType
  );
  return key ? SEQUENCE_TEMPLATES[key] : null;
}

export function substituteVariables(
  text: string,
  variables: Record<string, string>
): string {
  let result = text;
  for (const [key, value] of Object.entries(variables)) {
    result = result.replace(new RegExp(`{${key}}`, "g"), value);
  }
  return result;
}

export function validateSequenceSteps(
  steps: SequenceStep[]
): { valid: boolean; errors: string[] } {
  const errors: string[] = [];

  if (!Array.isArray(steps) || steps.length === 0) {
    errors.push("At least one step is required");
    return { valid: false, errors };
  }

  steps.forEach((step, index) => {
    if (!step.subject || step.subject.trim().length === 0) {
      errors.push(`Step ${index + 1}: Subject is required`);
    }
    if (!step.body || step.body.trim().length === 0) {
      errors.push(`Step ${index + 1}: Body is required`);
    }
    if (step.delay_hours !== undefined && step.delay_hours < 0) {
      errors.push(`Step ${index + 1}: Delay cannot be negative`);
    }
  });

  return { valid: errors.length === 0, errors };
}

