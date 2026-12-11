/**
 * Storyboard data for the style-approval sample (15 s @ 30 fps).
 * All copy and scene timings live here so caption revisions never touch animation code.
 */
export const sample = {
  fps: 30,
  scenes: {
    opening: {from: 0, duration: 140},
    title: {from: 126, duration: 128},
    lead: {from: 240, duration: 210},
  },
  copy: {
    // Client storyboard: "Make your Storefront work with the tools you already use."
    openingLead: 'Make your Storefront work with',
    openingWords: ['your *website.*', 'your *CRM.*', 'the tools you *already use.*'],
    titleKicker: 'Storefront',
    title: 'Integrations',
    titleSub: 'Your Storefront can do more.',
    leadCaption: 'New leads? Straight to your *CRM.*',
    leadCaptionBreak: 2, // pause after "New leads?" until the lead takes off
    buyerCursor: 'Buyer',
    teamCursor: 'Sales team',
    formLabels: ['Name', 'Company', 'Message'] as [string, string, string],
    formValues: ['Sam Taylor', 'Coastline Builders'] as [string, string],
    formMessage: 'Quote for 40 units, please.',
    formButton: 'Send enquiry',
    listingButton: 'Request a quote',
    leadChip: 'Quote request · Sam Taylor',
    crmTitle: 'Your CRM',
    stages: ['Incoming', 'Contacted', 'Quoted', 'Won'],
    crmRow: 'Sam Taylor',
    crmDone: 'Lead added',
  },
};
export const SAMPLE_DURATION = sample.scenes.lead.from + sample.scenes.lead.duration; // 450f = 15 s
