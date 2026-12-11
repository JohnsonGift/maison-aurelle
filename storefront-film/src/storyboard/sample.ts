/**
 * Storyboard data for the style-approval sample (15 s @ 30 fps).
 * All copy and scene timings live here so caption revisions never touch animation code.
 */
export const sample = {
  fps: 30,
  scenes: {
    opening: {from: 0, duration: 104},
    title: {from: 90, duration: 130},
    lead: {from: 205, duration: 245},
  },
  copy: {
    openingLead: 'Your Storefront is full of',
    openingWords: ['products.', 'articles.', 'buyers.'],
    openingCursors: ['Buyer', 'Buyer', 'Buyer'],
    titleKicker: 'Storefront',
    title: 'Connected',
    titleSub: 'Send products, articles and leads wherever you work.',
    leadLine1: 'A buyer asks for a quote…',
    leadLine2: '…and it lands in your CRM, *automatically.*',
    buyerCursor: 'Buyer',
    teamCursor: 'Sales team',
    formLabels: ['Name', 'Company', 'Message'] as [string, string, string],
    formValues: ['Sam Taylor', 'Coastline Builders'] as [string, string],
    formMessage: 'Can you quote 40 units for our Brisbane site?',
    formButton: 'Send enquiry',
    listingButton: 'Request a quote',
    leadChip: 'Quote request · Sam Taylor',
    crmTitle: 'Your CRM',
    crmRow: 'Sam Taylor',
    crmDone: 'Lead added',
  },
};
export const SAMPLE_DURATION = sample.scenes.lead.from + sample.scenes.lead.duration; // 450f = 15 s
