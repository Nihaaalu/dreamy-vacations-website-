export interface ItinerarySummaryItem {
  time: string;
  title: string;
}

export interface ItinerarySummaryDay {
  dayHeading: string;
  items: ItinerarySummaryItem[];
}

export const COORG_2_DAY_PDF_FILENAME = '2-Day-Coorg-Itinerary-Dreamy-Vacations.pdf';

export const COORG_2_DAY_SUMMARY: ItinerarySummaryDay[] = [
  {
    dayHeading: 'DAY 1 – Eastern Coorg',
    items: [
      { time: '8:30 AM', title: 'Dubare Elephant Camp (optional morning session)' },
      { time: '11:00 AM', title: 'Namdroling Monastery (Golden Temple)' },
      { time: '12:45 PM', title: 'Tibetan lunch in Bylakuppe' },
      { time: '2:15 PM', title: 'Cauvery Nisargadhama' },
      { time: '4:00 PM', title: 'Chiklihole Dam (till 5 PM) or Harangi Dam (5:15–7:30 PM)' },
    ],
  },
  {
    dayHeading: 'DAY 2 – Madikeri & Western Highlands',
    items: [
      { time: '6:30 AM – 10:30 AM', title: 'Mandalpatti Peak 4x4 Jeep Drive' },
      { time: '11:15 AM – 12:45 PM', title: 'Abbey Falls' },
      { time: '1:00 PM – 3:30 PM', title: 'Kodava Lunch and Madikeri Fort' },
      { time: '3:30 PM – 4:50 PM', title: 'Coffee break, local shopping or Raja’s Tomb' },
      { time: '5:00 PM – 5:30 PM', title: 'Omkareshwara Temple (subject to locally confirmed opening hours)' },
      { time: '5:35 PM – 6:30 PM', title: 'Raja’s Seat sunset visit' },
      { time: '6:30 PM', title: 'Depart Madikeri for Kushalnagar (~45–55 mins drive)' },
      { time: '7:15 PM – 7:30 PM', title: 'Expected arrival in Kushalnagar' },
    ],
  },
];
