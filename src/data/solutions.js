import { img } from './site';

/* ============================================================
   Solutions / Services
   Descriptions are capability-level (no fabricated metrics).
   ============================================================ */

export const solutions = [
  {
    slug: 'residential-solar',
    icon: 'Home',
    title: 'Residential Solar',
    tagline: 'Reliable power for everyday living',
    summary:
      'Complete home solar systems designed around how your household actually uses energy — so the lights, appliances and devices you depend on keep running.',
    description:
      'We design and coordinate residential solar systems tailored to your home, usage pattern and budget. From a single installation to a full home backup, every system is sized around your real load rather than a one-size-fits-all kit.',
    includes: [
      'Home energy assessment and load review',
      'System sizing for your appliances and runtime',
      'Solar panels, hybrid inverter and battery selection',
      'Installation supervision and commissioning',
      'Usage guidance and after-sales support',
    ],
    image: img(
      'Modern Nigerian home exterior at golden hour with discreet rooftop solar panels, premium architectural photography, warm natural light',
      'landscape_4_3'
    ),
  },
  {
    slug: 'commercial-solar',
    icon: 'Building2',
    title: 'Commercial & Institutional Solar',
    tagline: 'Keep business running without interruption',
    summary:
      'Solar and hybrid power for offices, shops, clinics, schools and light industry — reducing dependence on unreliable grid and costly fuel.',
    description:
      'For businesses, downtime is expensive. We scope commercial and light-industrial solar systems that protect operations, control running costs and scale as you grow. Our focus is on practical, financeable designs with a clear return.',
    includes: [
      'Site survey and consumption profiling',
      'Hybrid / grid-tied / backup system design',
      'Scalable architecture for future expansion',
      'Project coordination and staged rollout',
      'Performance review and maintenance planning',
    ],
    image: img(
      'Commercial office building in Africa with large solar array on roof, clean modern architecture, blue sky, professional photography',
      'landscape_4_3'
    ),
  },
  {
    slug: 'energy-consultation',
    icon: 'ClipboardCheck',
    title: 'Energy Consultation & System Sizing',
    tagline: 'The right system, properly calculated',
    summary:
      'Independent energy advice and accurate system sizing so you invest in the right capacity — never over-specified, never under-powered.',
    description:
      'Buying solar without proper sizing is the fastest way to waste money. Our consultation service turns your appliances, usage hours and site conditions into a clear, transparent specification you can trust.',
    includes: [
      'Load audit and energy usage analysis',
      'Appliance-by-appliance sizing (watts × hours)',
      'Battery autonomy and backup-duration planning',
      'Inverter and array matching',
      'Clear specification document and options',
    ],
    image: img(
      'Energy consultant reviewing solar system sizing documents and a tablet with an engineer in a bright modern office, professional',
      'landscape_4_3'
    ),
  },
  {
    slug: 'equipment-supply',
    icon: 'PackageCheck',
    title: 'Solar Equipment Supply & Distribution',
    tagline: 'Genuine components, supplied with confidence',
    summary:
      'Supply and distribution of solar panels, hybrid inverters, lithium batteries, streetlights and accessories — genuine, warranty-backed and correctly specified.',
    description:
      'We supply quality solar components to homes, businesses, installers and resellers. Every product is selected for reliability and matched to your system so the parts work together as designed.',
    includes: [
      'Solar panels (various wattages and formats)',
      'Hybrid and off-grid inverters',
      'Lithium (LiFePO4) battery storage',
      'Solar streetlights and accessories',
      'Bulk supply and distribution support',
    ],
    image: img(
      'Warehouse of solar panels, inverters and lithium batteries neatly stacked, clean industrial supply depot, professional photography',
      'landscape_4_3'
    ),
  },
  {
    slug: 'installations',
    icon: 'Wrench',
    title: 'Installations & Project Coordination',
    tagline: 'From plan to safely delivered power',
    summary:
      'End-to-end coordination of installations — from mounting and wiring to commissioning — managed to a consistent standard.',
    description:
      'We coordinate and supervise installations to ensure safe workmanship, correct mounting, tidy wiring and proper commissioning. Whether residential or commercial, the project is managed to a clear plan and handed over ready to use.',
    includes: [
      'Pre-installation site readiness check',
      'Mounting, wiring and safety compliance',
      'Commissioning and system testing',
      'Handover walkthrough and documentation',
      'Optional post-installation review',
    ],
    image: img(
      'Solar technicians installing photovoltaic panels on a rooftop, safety gear, teamwork, bright daylight, documentary photography',
      'landscape_4_3'
    ),
  },
  {
    slug: 'after-sales',
    icon: 'LifeBuoy',
    title: 'After-Sales & Maintenance Support',
    tagline: 'Support that continues after handover',
    summary:
      'Ongoing support, troubleshooting guidance and maintenance planning to keep your system performing over the long term.',
    description:
      'A solar system is a long-term investment. Our after-sales support helps you understand your system, troubleshoot common issues and plan routine maintenance so it keeps delivering.',
    includes: [
      'System usage and optimisation guidance',
      'Remote troubleshooting consultation',
      'Maintenance and inspection scheduling',
      'Warranty and replacement support',
      'Upgrade advice as your needs change',
    ],
    image: img(
      'Technician inspecting an inverter and battery bank on a wall, tablet in hand, clean modern installation, professional',
      'landscape_4_3'
    ),
  },
  {
    slug: 'streetlighting',
    icon: 'Lightbulb',
    title: 'Solar Streetlighting',
    tagline: 'Clean light for roads, estates and communities',
    summary:
      'Solar-powered streetlighting for estates, roads, compounds and public spaces — dependable illumination with no grid or cabling required.',
    description:
      'Solar streetlights deliver reliable, autonomous lighting for estates, access roads, compounds and community projects. We help specify the right pole, panel and battery combination for the environment and lighting requirement.',
    includes: [
      'Site and lighting-coverage assessment',
      'Integrated and split-type solar streetlights',
      'Pole, panel and battery specification',
      'Community and estate deployments',
      'Installation coordination and support',
    ],
    image: img(
      'Modern solar streetlights lining a clean paved road at dusk in a residential estate, warm sky, premium photography',
      'landscape_4_3'
    ),
  },
];

export const getSolution = (slug) => solutions.find((s) => s.slug === slug);
