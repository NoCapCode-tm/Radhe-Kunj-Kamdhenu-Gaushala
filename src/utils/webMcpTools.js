import { SITE_CONFIG } from '../data/seoConfig.js';
import { PROGRAM_DETAILS, SEVA_CAMPAIGNS, TRANSPARENCY_DATA } from '../data/siteContent.js';

/**
 * Registers read-only imperative WebMCP tools on document.modelContext (W3C CG draft)
 * so agentic browsers can retrieve verified Section 8 trust, program, and emergency details
 * safely without scraping or DOM fragility.
 */
export function registerSanctuaryWebMcpTools() {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return () => {};
  }

  const mc = document.modelContext ?? navigator.modelContext;
  if (!mc || typeof mc.registerTool !== 'function') {
    return () => {};
  }

  const controller = new AbortController();

  const tools = [
    {
      name: 'get_gaushala_trust_info',
      title: 'Get Section 8 Legal & Trust Details',
      description:
        'Returns verified legal registration details (CIN U85500RJ2024NPL096593), Board of Directors, 80G/CSR status, and donation receipt policies for Radhe Kunj Kamdhenu Gaushala.',
      inputSchema: {
        type: 'object',
        properties: {},
      },
      annotations: { readOnlyHint: true },
      async execute() {
        return {
          content: [
            {
              type: 'text',
              text: JSON.stringify({
                organizationName: SITE_CONFIG.brandName,
                cin: SITE_CONFIG.cin,
                incorporationDate: SITE_CONFIG.incorporationDisplay,
                entityType: `${SITE_CONFIG.entityType} (${SITE_CONFIG.actReference})`,
                registeredOffice: SITE_CONFIG.addressLine,
                directors: SITE_CONFIG.directors,
                certifications: TRANSPARENCY_DATA.certifications.map((c) => ({
                  title: c.title,
                  status: c.status,
                })),
                donationUsage: TRANSPARENCY_DATA.donationUsage,
              }),
            },
          ],
        };
      },
    },
    {
      name: 'list_seva_programs',
      title: 'List Cow Welfare & Seva Programs',
      description:
        'Lists rescue, shelter, veterinary care, adoption, emergency response programs, and active seva campaigns at Radhe Kunj Kamdhenu Gaushala.',
      inputSchema: {
        type: 'object',
        properties: {},
      },
      annotations: { readOnlyHint: true },
      async execute() {
        return {
          content: [
            {
              type: 'text',
              text: JSON.stringify({
                programs: PROGRAM_DETAILS.map((p) => ({
                  id: p.id,
                  title: p.title,
                  subtitle: p.subtitle,
                  url: `${SITE_CONFIG.domain}/programs#${p.id}`,
                })),
                campaigns: SEVA_CAMPAIGNS.map((c) => ({
                  id: c.id,
                  title: c.title,
                  suggestedAmount: c.suggestedAmount,
                  url: `${SITE_CONFIG.domain}${c.to}`,
                })),
              }),
            },
          ],
        };
      },
    },
    {
      name: 'get_emergency_contact',
      title: 'Get 24/7 Cow Rescue Helpline & Visit Hours',
      description:
        'Returns the 24/7 emergency cow rescue telephone number, official email address, Nathdwara sanctuary address, and daily visiting hours.',
      inputSchema: {
        type: 'object',
        properties: {},
      },
      annotations: { readOnlyHint: true },
      async execute() {
        return {
          content: [
            {
              type: 'text',
              text: JSON.stringify({
                phone: SITE_CONFIG.phoneDisplay,
                email: SITE_CONFIG.email,
                address: SITE_CONFIG.addressLine,
                emergencyHours: SITE_CONFIG.emergencyHours,
                visitingHours: `${SITE_CONFIG.visitingHoursMorning} & ${SITE_CONFIG.visitingHoursEvening}`,
              }),
            },
          ],
        };
      },
    },
  ];

  Promise.allSettled(
    tools.map((tool) => mc.registerTool(tool, { signal: controller.signal }))
  ).catch(() => {});

  return () => {
    controller.abort();
  };
}
