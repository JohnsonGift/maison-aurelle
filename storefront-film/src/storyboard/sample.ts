/**
 * Storyboard data for the style-approval sample. Copy lives here, not in scenes,
 * so caption revisions never touch animation code.
 */
export const sample = {
  fps: 30,
  scenes: {
    opening: {from: 0, duration: 225},
    lead: {from: 205, duration: 245},
  },
  copy: {
    opening: 'Everything on your Storefront is worth *sharing.*',
    cards: ['Products', 'Articles', 'Buyers'],
    title: 'Storefront, *connected.*',
    titleSub: 'Send products, articles and leads wherever you work.',
    nodes: {site: 'Your website', crm: 'Your CRM', flow: 'Workflows', ai: 'AI tools'},
    leadLine1: 'A buyer enquires on your listing…',
    leadLine2: '…and the lead lands in your CRM, *automatically.*',
    leadChip: 'Buyer enquiry',
    crmTitle: 'Your CRM',
    crmDone: 'Lead added',
    formFields: ['Name', 'Company', 'Message'],
    formButton: 'Send enquiry',
  },
};
export const SAMPLE_DURATION = sample.scenes.lead.from + sample.scenes.lead.duration; // 450f = 15s
