import type { FaqEntry } from "@/content/faq";

export const londonSeo = {
  title: "London Hotels for Families of 5: Rooms & Suites | Goldilocks List",
  description:
    "Find London hotels for families of five or more. Compare connecting rooms, family suites, beds and bathrooms, with help confirming your room before booking.",
};

export const londonFaqs: FaqEntry[] = [
  {
    id: "london-family-of-five",
    group: "rooms",
    q: "Can a family of five stay in one hotel room in London?",
    a: "Sometimes, if the exact room category allows all five guests. A family room or suite may work, but check the maximum occupancy, children's age limits and whether the fifth bed is a sofa bed or rollaway. Include every child's age when checking availability. See more [hotel occupancy advice](/faq#family-of-five-one-room).",
  },
  {
    id: "london-connecting-rooms",
    group: "rooms",
    q: "How do I book connecting hotel rooms in London?",
    a: "Choose room categories joined by an interior door, then ask whether that connection is guaranteed for your dates or only requested. Interconnecting is another term you may see. Adjoining alone does not confirm an inside door. Read the [connecting vs. adjoining rooms guide](/journal/connecting-rooms-explained) before booking.",
  },
  {
    id: "london-suite-or-connecting",
    group: "rooms",
    q: "Should I choose a family suite or connecting rooms in London?",
    a: "Compare the actual layout. A suite can offer a shared living area, while two connecting rooms may give you a second bathroom and separate bedtimes. Neither label guarantees five sleeping spaces or two enclosed bedrooms. Check the bed list, bathroom count and floor plan for the exact category, then compare the total rate for your whole family in the [Client Portal](/portal).",
  },
];
