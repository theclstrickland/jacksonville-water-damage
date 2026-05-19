/**
 * SITE CONFIG — Jacksonville Water Damage Restoration
 * Emergency restoration niche — highest lead value in home services.
 * Targeting coastal Onslow County, NC (Camp Lejeune area).
 */

export const site = {
  // ── Brand ──────────────────────────────────────────────
  name: 'Jacksonville Water Restoration',
  domain: 'jacksonvillewaterrestoration.com',
  url: 'https://jacksonvillewaterrestoration.com',
  phone: '(910) 555-0214',
  phoneTel: '+19105550214',
  tagline: '24/7 Emergency Water Damage Restoration',
  description:
    '24/7 emergency water damage restoration in Jacksonville, NC. Fast water extraction, structural drying, mold prevention, and full property restoration. Serving Onslow County and the Camp Lejeune area. Insurance claims accepted.',

  // ── Location ───────────────────────────────────────────
  city: 'Jacksonville',
  state: 'NC',
  stateFullName: 'North Carolina',
  county: 'Onslow',
  region: 'Coastal North Carolina',
  zip: '28540',
  geo: { lat: 34.7541, lng: -77.4302 },

  // ── Hours ──────────────────────────────────────────────
  hours: '24/7 Emergency Service',
  hoursNote: 'We respond within 60 minutes, day or night.',
  hoursSchema: [
    { days: 'Mo,Tu,We,Th,Fr,Sa,Su', opens: '00:00', closes: '23:59' },
  ],

  // ── Services ───────────────────────────────────────────
  services: [
    {
      name: 'Water Damage Restoration',
      slug: 'water-damage-restoration',
      icon: '💧',
      short: 'Complete water damage restoration from emergency extraction to full property rebuild. We handle burst pipes, appliance leaks, roof leaks, and flooding.',
      description: `Water damage strikes without warning. A burst pipe at 2 AM, a failed water heater, an overflowing washing machine, or a roof leak during a coastal storm can cause thousands of dollars in damage within hours. Fast response is critical — the longer water sits, the worse the damage gets.

Our Jacksonville water damage restoration team responds within 60 minutes, 24 hours a day, 7 days a week. We arrive with industrial-grade water extraction equipment, commercial dehumidifiers, and air movers to begin removing water and drying your property immediately.

The restoration process includes emergency water extraction, moisture mapping with thermal imaging and hygrometers, structural drying of walls, floors, and ceilings, removal of unsalvageable materials, antimicrobial treatment to prevent mold growth, and complete restoration of affected areas.

We work directly with your insurance company, handling the claims process and documentation so you can focus on getting back to normal. Most homeowner insurance policies cover water damage from sudden events like burst pipes and appliance failures.`,
      keywords: ['water damage restoration Jacksonville NC', 'water damage repair Jacksonville', 'water restoration near me', 'water damage company Jacksonville NC'],
    },
    {
      name: 'Flood Damage Cleanup',
      slug: 'flood-damage-cleanup',
      icon: '🌊',
      short: 'Emergency flood cleanup for storm surge, flash flooding, and rising water. Fast response across coastal Onslow County.',
      description: `Living on the North Carolina coast means flood risk is a reality. Hurricane season, tropical storms, nor\'easters, and heavy rainfall can all cause devastating flooding in Jacksonville and surrounding communities. Camp Lejeune and the coastal areas of Onslow County are particularly vulnerable.

Flood damage requires specialized cleanup because floodwater is classified as Category 3 "black water" — it contains sewage, chemicals, debris, and dangerous bacteria. Standard cleaning is not sufficient. Professional flood damage cleanup requires industrial water extraction, contaminated material removal, professional-grade sanitization and disinfection, structural drying with commercial equipment, and mold prevention treatment.

Our flood cleanup team is experienced with both residential and commercial flood damage. We\'ve helped Jacksonville homeowners and businesses recover from hurricanes, tropical storms, and flash flooding events. We understand the urgency and work around the clock until your property is safe and dry.

If you have separate flood insurance through the National Flood Insurance Program (NFIP), we work directly with your flood insurance adjuster to document damage and process your claim.`,
      keywords: ['flood damage cleanup Jacksonville NC', 'flood restoration Jacksonville', 'storm damage cleanup Onslow County', 'hurricane damage restoration Jacksonville NC'],
    },
    {
      name: 'Water Extraction & Drying',
      slug: 'water-extraction',
      icon: '🔄',
      short: 'Fast water removal using truck-mounted extractors and industrial drying equipment. We dry your property to pre-loss moisture levels.',
      description: `The first 24-48 hours after water damage are critical. Every hour that water sits in your home, the damage gets worse. Wood swells, drywall absorbs moisture, carpet padding becomes a breeding ground for mold, and structural integrity can be compromised.

Our water extraction process uses truck-mounted extraction units that remove hundreds of gallons per hour — far faster than portable equipment. Once standing water is removed, we deploy a strategic combination of commercial dehumidifiers and high-velocity air movers to dry the structure to pre-loss moisture levels.

We use thermal imaging cameras and pin-type moisture meters to create a complete moisture map of your property. This ensures no hidden moisture pockets are missed — the number one cause of post-restoration mold growth. We monitor and document moisture readings daily until your property reaches target dryness levels.

Our drying equipment runs 24/7 until the job is complete. We monitor progress remotely and adjust equipment placement as needed to ensure the fastest, most thorough dry-out possible.`,
      keywords: ['water extraction Jacksonville NC', 'water removal service', 'emergency water extraction Onslow County', 'structural drying Jacksonville NC'],
    },
    {
      name: 'Mold Remediation',
      slug: 'mold-remediation',
      icon: '🦠',
      short: 'Professional mold removal and remediation following water damage. Certified technicians eliminate mold and prevent regrowth.',
      description: `Mold can begin growing within 24-48 hours of water damage. In Jacksonville\'s humid coastal climate, the risk is even higher. If water damage is not properly dried and treated, mold will spread through walls, ceilings, and HVAC systems, creating health hazards and causing further property damage.

Our mold remediation process begins with a thorough inspection and testing to identify the type and extent of mold growth. We then establish containment barriers to prevent mold spores from spreading to unaffected areas during removal.

The remediation process includes HEPA air filtration to capture airborne mold spores, removal of mold-contaminated materials (drywall, insulation, carpet), antimicrobial treatment of structural surfaces, thorough drying to eliminate the moisture source, and post-remediation testing to verify complete removal.

We follow all EPA and IICRC guidelines for mold remediation. Our technicians are trained and certified in safe mold removal procedures. We also work with your insurance company to document the mold damage and remediation process.`,
      keywords: ['mold remediation Jacksonville NC', 'mold removal Jacksonville', 'mold cleanup Onslow County', 'mold damage restoration Jacksonville NC'],
    },
    {
      name: 'Sewage Cleanup',
      slug: 'sewage-cleanup',
      icon: '⚠️',
      short: 'Hazardous sewage backup cleanup with full sanitization. We handle Category 3 black water emergencies safely and thoroughly.',
      description: `Sewage backups are among the most dangerous water damage events. Raw sewage contains bacteria, viruses, parasites, and other pathogens that pose serious health risks. Never attempt to clean up sewage yourself — professional handling is essential.

Common causes of sewage backup in Jacksonville include clogged sewer lines, tree root intrusion, municipal sewer system overflows during heavy rain, and septic system failures. Homes near Camp Lejeune and in older Jacksonville neighborhoods are particularly susceptible.

Our sewage cleanup process follows strict safety protocols. We wear full PPE, establish containment, extract all contaminated water and waste, remove all porous materials that contacted sewage (carpet, padding, drywall, insulation), apply hospital-grade disinfectants and antimicrobial treatments, dry the structure completely, and perform air quality testing.

Sewage damage is almost always covered by homeowner insurance as a sudden and accidental event. We document everything and work directly with your adjuster.`,
      keywords: ['sewage cleanup Jacksonville NC', 'sewage backup cleanup', 'black water cleanup Onslow County', 'sewage damage restoration Jacksonville NC'],
    },
    {
      name: 'Storm Damage Restoration',
      slug: 'storm-damage-restoration',
      icon: '⛈️',
      short: 'Hurricane, tropical storm, and severe weather damage restoration. Emergency board-up, tarping, water removal, and full property restoration.',
      description: `Jacksonville and Onslow County sit directly in the path of Atlantic hurricanes and tropical storms. When severe weather strikes, property damage from wind, rain, storm surge, and flooding can be catastrophic. Fast, professional restoration is critical to saving your home and preventing secondary damage like mold.

Our storm damage restoration services include emergency board-up and tarping to secure your property, roof damage mitigation to prevent further water intrusion, complete water extraction and structural drying, wind damage repair and reconstruction, debris removal and cleanup, and insurance claims assistance and documentation.

We maintain a large inventory of emergency equipment and can deploy multiple crews simultaneously during major storm events. Our team has extensive experience with hurricane aftermath restoration throughout coastal North Carolina, including recovery efforts after Hurricane Florence and other major storms.

When a storm is approaching, call us in advance to get on our priority response list. We dispatch crews based on the order calls are received, and being on the list first means faster service when the storm passes.`,
      keywords: ['storm damage restoration Jacksonville NC', 'hurricane damage repair Jacksonville', 'storm cleanup Onslow County', 'wind damage restoration Jacksonville NC'],
    },
  ],

  // ── Locations ──────────────────────────────────────────
  locations: [
    {
      name: 'Jacksonville',
      slug: 'jacksonville',
      county: 'Onslow',
      description: 'Jacksonville is the largest city in Onslow County and home to Camp Lejeune Marine Corps Base. The city\'s coastal location and proximity to military housing creates consistent demand for water damage restoration services. Our team provides 24/7 emergency response throughout Jacksonville, from the base housing areas to downtown and surrounding neighborhoods.',
      keywords: ['water damage restoration Jacksonville NC', 'water damage repair Jacksonville', 'flood cleanup Jacksonville NC'],
      zip: '28540',
    },
    {
      name: 'Camp Lejeune',
      slug: 'camp-lejeune',
      county: 'Onslow',
      description: 'Camp Lejeune Marine Corps Base and the surrounding military housing communities frequently experience water damage from aging infrastructure, storms, and flooding. We provide fast water damage restoration services to on-base and off-base military housing throughout the Camp Lejeune and Camp Johnson areas. We understand the unique needs of military families and work efficiently to minimize disruption.',
      keywords: ['water damage Camp Lejeune', 'water restoration Camp Lejeune NC', 'military housing water damage'],
      zip: '28547',
    },
    {
      name: 'Sneads Ferry',
      slug: 'sneads-ferry',
      county: 'Onslow',
      description: 'Sneads Ferry\'s coastal location along the New River and Intracoastal Waterway makes it particularly vulnerable to flooding and storm surge damage. We provide emergency water damage restoration to Sneads Ferry homeowners and businesses, including flood cleanup, storm damage repair, and mold remediation.',
      keywords: ['water damage Sneads Ferry NC', 'flood cleanup Sneads Ferry', 'water restoration Sneads Ferry'],
      zip: '28460',
    },
    {
      name: 'Richlands',
      slug: 'richlands',
      county: 'Onslow',
      description: 'Richlands is a growing community in northern Onslow County. We serve Richlands homeowners with 24/7 emergency water damage restoration, including burst pipe repair, flood cleanup, and mold prevention. Our team responds quickly to minimize damage and protect your property.',
      keywords: ['water damage Richlands NC', 'water restoration Richlands', 'flood cleanup Richlands NC'],
      zip: '28574',
    },
    {
      name: 'Swansboro',
      slug: 'swansboro',
      county: 'Onslow',
      description: 'Swansboro\'s historic waterfront charm comes with real flood risk. Located at the mouth of the White Oak River, Swansboro properties are susceptible to storm surge, tidal flooding, and hurricane damage. We provide emergency water damage restoration and flood cleanup throughout Swansboro and the surrounding coastal communities.',
      keywords: ['water damage Swansboro NC', 'flood cleanup Swansboro', 'storm damage restoration Swansboro'],
      zip: '28584',
    },
    {
      name: 'Hubert',
      slug: 'hubert',
      county: 'Onslow',
      description: 'Hubert and the surrounding areas of southeastern Onslow County are served by our 24/7 emergency water damage restoration team. Whether you\'re dealing with a burst pipe, appliance leak, or storm damage, we respond fast to extract water, dry your property, and prevent mold growth.',
      keywords: ['water damage Hubert NC', 'water restoration Hubert', 'emergency water damage Onslow County'],
      zip: '28539',
    },
    {
      name: 'Holly Ridge',
      slug: 'holly-ridge',
      county: 'Onslow',
      description: 'Holly Ridge and the Topsail area experience frequent coastal flooding and storm damage. We provide emergency water damage restoration, flood cleanup, and mold remediation services to Holly Ridge homeowners and businesses. Fast response times and direct insurance billing make the process as smooth as possible.',
      keywords: ['water damage Holly Ridge NC', 'flood cleanup Holly Ridge', 'water restoration Holly Ridge'],
      zip: '28445',
    },
    {
      name: 'Hampstead',
      slug: 'hampstead',
      county: 'Pender',
      description: 'Hampstead sits between Jacksonville and Wilmington in Pender County, along the coastal corridor that\'s vulnerable to hurricanes and flooding. We extend our 24/7 emergency water damage restoration services to Hampstead, providing fast water extraction, structural drying, and complete property restoration.',
      keywords: ['water damage Hampstead NC', 'water restoration Hampstead', 'flood cleanup Hampstead NC'],
      zip: '28443',
    },
  ],

  // ── FAQs ───────────────────────────────────────────────
  faqs: [
    {
      question: 'How fast can you respond to a water damage emergency in Jacksonville?',
      answer: 'We respond within 60 minutes to water damage emergencies throughout Jacksonville and Onslow County, 24 hours a day, 7 days a week. Fast response is critical to minimizing damage and preventing mold growth.',
    },
    {
      question: 'Does insurance cover water damage restoration?',
      answer: 'Most homeowner insurance policies cover water damage from sudden and accidental events like burst pipes, appliance failures, and roof leaks. We work directly with your insurance company, handle all documentation and claims paperwork, and bill your insurance directly in most cases.',
    },
    {
      question: 'How much does water damage restoration cost in Jacksonville, NC?',
      answer: 'The cost depends on the extent of damage, the type of water (clean, gray, or black), and the size of the affected area. Most residential water damage restoration ranges from $1,500 to $7,000. Insurance covers most claims. We provide free assessments and detailed estimates before any work begins.',
    },
    {
      question: 'How long does water damage restoration take?',
      answer: 'The drying process typically takes 3 to 5 days depending on the extent of damage and materials affected. Complete restoration including any necessary repairs or reconstruction can take 1 to 3 weeks for moderate damage. We monitor moisture levels daily and keep you updated throughout the process.',
    },
    {
      question: 'Can you help with mold after water damage?',
      answer: 'Yes, mold remediation is one of our core services. Mold can begin growing within 24-48 hours of water damage, especially in Jacksonville\'s humid coastal climate. We provide complete mold testing, removal, and prevention as part of our water damage restoration process.',
    },
    {
      question: 'Do you handle hurricane and storm damage?',
      answer: 'Yes, storm and hurricane damage restoration is a major part of our service. We provide emergency board-up, tarping, water extraction, structural drying, debris removal, and full property restoration. Call us before a storm hits to get on our priority response list.',
    },
    {
      question: 'What should I do while waiting for water damage restoration?',
      answer: 'If it\'s safe to do so: turn off the water source if possible, turn off electricity in affected areas, move valuables and furniture out of standing water, take photos and video for insurance documentation, and do not enter rooms with standing water near electrical outlets. Then call us immediately.',
    },
    {
      question: 'Do you serve military families near Camp Lejeune?',
      answer: 'Yes, we serve many military families in the Camp Lejeune and Camp Johnson areas. We understand the unique challenges of military housing and provide fast, efficient restoration to minimize disruption. We work with both private insurance and military housing programs.',
    },
  ],
};
