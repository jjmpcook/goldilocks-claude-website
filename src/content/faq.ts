export const FAQ_GROUPS = ["booking", "rooms"] as const;

export type FaqGroup = (typeof FAQ_GROUPS)[number];
export type FaqPageKey = "plan" | "hotel" | "journal";

export type FaqEntry = {
  id: string;
  group: FaqGroup;
  q: string;
  a: string;
  pages?: FaqPageKey[];
};

export const FAQ_GROUP_HEADINGS: Record<FaqGroup, string> = {
  booking: "Booking with me",
  rooms: "Hotel rooms for families of five or more",
};

export const faqEntries: FaqEntry[] = [
  {
    id: "book-online-myself",
    group: "booking",
    q: "Why book with a travel advisor instead of a booking site?",
    a: "By collaborating with me on your trip, you divert the commission the big booking sites would earn to my small business. You also gain a real person who takes the time to understand how your family travels, researches and confirms the details that matter, and remains your point of contact before, during and after the trip. For most hotel bookings, the hotel pays the advisor commission, so this support does not add a separate fee to your stay.",
    pages: ["plan"],
  },
  {
    id: "hotel-booking-fee",
    group: "booking",
    q: "Is there a fee to book a hotel through Goldilocks List?",
    a: "No. You can book supported inventory directly in the Client Portal, or use the portal's ‘contact your advisor to book’ action for another property. Hotel booking assistance does not add a separate advisor fee.",
    pages: ["plan", "hotel"],
  },
  {
    id: "complimentary-hotel-help",
    group: "booking",
    q: "What does complimentary hotel-selection help include?",
    a: "For personalized help, use ‘contact your advisor to book’ in the Client Portal and send the hotel and travel details. Portal requests are sent one hotel at a time. I can help narrow a focused shortlist in one destination, compare suitable room configurations and available refundable rates, and handle the reservation. More extensive itinerary, transportation or multi-city planning is available through custom trip planning, for which a planning fee applies.",
    pages: ["plan", "hotel"],
  },
  {
    id: "rate-found-elsewhere",
    group: "booking",
    q: "What if I find a lower rate somewhere else?",
    a: "Send it to me before booking. Rates that look alike can differ in room category, occupancy, bedding, cancellation terms and what is included. I can compare the details and determine whether I can arrange the same option for you.",
    pages: ["plan", "hotel"],
  },
  {
    id: "how-reservations-are-made",
    group: "booking",
    q: "How are reservations made?",
    a: "Through secure links. When it's time to book, I send you a secure link to confirm each reservation and enter your credit card details directly, so your payment information is never shared by email.",
    pages: ["plan"],
  },
  {
    id: "what-trips-do-you-plan",
    group: "booking",
    q: "What kinds of trips and destinations do you plan?",
    a: "I plan travel for couples and families of every size, from a single hotel stay or weekend getaway to a milestone vacation, multigenerational journey or multi-city itinerary. The directory highlights the cities I have researched so far, but my planning services are not limited to those pages.",
    pages: ["plan"],
  },
  {
    id: "book-vs-plan",
    group: "booking",
    q: "What's the difference between having you book a hotel and having you plan the whole trip?",
    a: "Complimentary hotel booking covers selecting and reserving the right hotel in one destination. Start in the Client Portal to book supported inventory or send a hotel request to me. Paid custom trip planning goes beyond the hotel and can include itinerary design, transportation, multi-city logistics and broader trip coordination.",
    pages: ["plan"],
  },
  {
    id: "hotel-not-on-list",
    group: "booking",
    q: "Can you book a hotel that isn't on the list?",
    a: "Yes. Goldilocks List is a curated hotel-research resource, not a limit on what I can book. I can book a hotel on the list, a hotel you found elsewhere or help you choose one as part of planning the entire trip.",
    pages: ["plan"],
  },
  {
    id: "connecting-vs-adjoining",
    group: "rooms",
    q: "What do connecting, adjoining and family rooms mean?",
    a: "Connecting rooms are joined by a private inside door. Adjoining rooms are next to each other but may not have an interior door. A family room has no standard definition: it might be one larger room with extra beds, a room with a sofa bed or two connected rooms. Confirm the interior door, bed list, maximum occupancy and number of bathrooms rather than relying on the room name.",
    pages: ["hotel", "journal"],
  },
  {
    id: "connecting-guaranteed",
    group: "rooms",
    q: "Are connecting rooms guaranteed when you book?",
    a: "Often not. Many hotels treat connecting rooms as a request rather than a guarantee, even when you book two rooms at once. Ask the hotel, or your travel advisor, to confirm in writing that the connection is guaranteed for your dates.",
    pages: ["hotel", "journal"],
  },
  {
    id: "family-of-five-one-room",
    group: "rooms",
    q: "Can a family of five stay in one room, and do children count toward occupancy?",
    a: "Sometimes. Many hotels cap a standard room at four guests, and babies and children often count toward the maximum occupancy. A family of five may need a suite, a family room explicitly approved for five or more occupants, or two connecting rooms. Always check the rule for each guest's age and the exact room category being sold.",
    pages: ["hotel", "journal"],
  },
  {
    id: "connecting-vs-suite",
    group: "rooms",
    q: "Are two connecting rooms better than a suite for a family of five?",
    a: "Often, yes. Two connecting rooms usually give you two bathrooms, real beds instead of a sofa bed, and a door between parents and kids. A suite gives you a living room but often only one bathroom and a sofa bed for the fifth person.",
    pages: ["hotel", "journal"],
  },
  {
    id: "how-hotels-verified",
    group: "rooms",
    q: "How are hotels and room configurations researched?",
    a: "I review available information from the hotel and identify room configurations relevant to families of five or more, including occupancy, bed types, bathrooms and connecting-room details. A researched listing does not mean I have personally stayed at or inspected the property; a personal visit is stated only when it happened. Current details are reconfirmed for the exact room and dates before booking.",
    pages: ["hotel", "journal"],
  },
  {
    id: "price-levels",
    group: "rooms",
    q: "What do the $ signs on each hotel mean?",
    a: "They're a guide to what a family of five or more will pay per night, based on the most affordable family setup we list at that hotel (one room or suite, or connecting rooms together), at a refundable rate before tax. $ is under $1,000 a night, $$ is $1,000–2,000, $$$ is $2,000–3,500, $$$$ is $3,500–6,000, and $$$$$ is over $6,000. Rates change with dates and availability, so I confirm the exact price for your stay before you book. If you have a budget in mind, tell me what you'd like to spend and I'll find the best family setup within it.",
    pages: ["hotel"],
  },
];

export function getFaqById(id: string) {
  return faqEntries.find((entry) => entry.id === id);
}

export function getFaqsForPage(page: FaqPageKey) {
  return faqEntries.filter((entry) => entry.pages?.includes(page));
}

export function getFaqsForGroup(group: FaqGroup) {
  return faqEntries.filter((entry) => entry.group === group);
}

export function getAnsweredFaqs(entries: FaqEntry[]) {
  return entries.filter((entry) => entry.a.trim().length > 0);
}

export function getVisibleFaqs(entries: FaqEntry[]) {
  return getAnsweredFaqs(entries);
}
