import { getCollection } from 'astro:content';

// One source of truth for tenant status: the larger suites in spaces.json.
// A service linked to suites is only "Confirmed" when every linked suite is leased,
// so the Shops page, the home page and the Lease page can never disagree.

export type ShownStatus = 'confirmed' | 'partly-confirmed' | 'planned' | 'proposed' | 'open';

export const STATUS_LABEL: Record<ShownStatus, string> = {
  confirmed: 'Confirmed',
  'partly-confirmed': 'Partly confirmed',
  planned: 'Planned',
  proposed: 'Proposed',
  open: 'Open now',
};

const SPACE_STATUS: Record<string, string> = {
  leased: 'leased',
  'in-discussion': 'in discussion',
  available: 'space available',
};

export async function getServicesWithStatus() {
  const [services, spaces] = await Promise.all([getCollection('services'), getCollection('spaces')]);
  const byId = new Map(spaces.map((s) => [s.id, s.data]));
  return services
    .sort((a, b) => a.data.order - b.data.order)
    .map((s) => {
      const linked = s.data.spaces.map((id) => {
        const space = byId.get(id);
        if (!space) throw new Error(`services.json: "${s.id}" links to unknown space "${id}"`);
        return space;
      });
      let status: ShownStatus = s.data.status;
      if (linked.length) {
        const leased = linked.filter((x) => x.status === 'leased').length;
        if (leased === linked.length) status = 'confirmed';
        else if (leased > 0) status = 'partly-confirmed';
        else if (status === 'confirmed') status = 'planned';
      }
      const notes = linked.length > 1 ? linked.map((x) => `${x.name}: ${SPACE_STATUS[x.status]}`) : [];
      return { ...s, status, label: STATUS_LABEL[status], notes };
    });
}
