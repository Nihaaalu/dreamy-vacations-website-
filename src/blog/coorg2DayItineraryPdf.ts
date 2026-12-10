export interface ItinerarySummaryItem {
  time: string;
  title: string;
}

export interface ItinerarySummaryDay {
  dayHeading: string;
  items: ItinerarySummaryItem[];
}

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

interface PdfScheduleStop {
  time: string;
  place: string;
  meta: string;
}

const PDF_DAY_1_STOPS: PdfScheduleStop[] = [
  {
    time: '8:30 AM',
    place: 'Dubare Elephant Camp (Optional Morning Session)',
    meta: '~14 km from Kushalnagar (~20-25 mins) | Morning: Approx. 9:00-11:00 AM (Evening: Approx. 4:00-5:30 PM) | Suggested visit: ~1.5-2.5 hrs | Entry: Approx. Rs. 170 (Weekdays) / Rs. 275 (Weekends) - confirm locally',
  },
  {
    time: '11:00 AM',
    place: 'Namdroling Monastery (Golden Temple)',
    meta: '~18 km from Dubare / ~6 km from Kushalnagar (~12-15 mins) | Open: Approx. 7:00 AM - 7:00 PM | Entry: Free',
  },
  {
    time: '12:45 PM',
    place: 'Tibetan Lunch in Bylakuppe',
    meta: 'Camp 1 & Namdroling approach lanes (The Tibet Kitchen, Kongpo Kitchen, Peace Restaurant) | Suggested time incl. monastery: ~2.5 hrs',
  },
  {
    time: '2:15 PM',
    place: 'Cauvery Nisargadhama Bamboo Island',
    meta: '~9 km from Bylakuppe / ~4 km from Kushalnagar (~8-10 mins) | Approx. 9:00 AM - 5:00 PM | Suggested visit: 1-1.5 hrs | Entry: Approx. Rs. 60 (Weekdays) / Rs. 80 (Weekends) - confirm locally',
  },
  {
    time: '4:00 PM',
    place: 'Chiklihole Dam (4:00-5:00 PM) OR Harangi Dam (5:15-7:30 PM)',
    meta: 'Chiklihole: ~14-16 km from Kushalnagar (Approx. 9:00 AM - 5:00 PM, Free) OR Harangi Dam & Tree Park: ~9 km (Approx. 9:00 AM - 7:30 PM, Approx. Rs. 30, Fountain: approx. 7:00-7:30 PM - confirm locally)',
  },
];

const PDF_DAY_2_STOPS: PdfScheduleStop[] = [
  {
    time: '6:30 AM',
    place: 'Mandalpatti Peak 4x4 Jeep Drive (6:30-10:30 AM)',
    meta: '~30 km Kushalnagar to Madikeri (~45-55 mins via NH 275) + ~18-20 km to forest checkpost | Licensed 4x4 jeep fare + forest ticket on-site | ~2.5-3.5 hrs incl. climb',
  },
  {
    time: '11:15 AM',
    place: 'Abbey Falls (11:15 AM-12:45 PM)',
    meta: '~8 km from Madikeri (~20 mins) | Approx. 9:00 AM - 5:00 PM | Confirm entry fee locally | ~150-200 paved steps | Suggested visit: 45-75 mins',
  },
  {
    time: '1:00 PM',
    place: 'Kodava Lunch & Madikeri Fort (1:00-3:30 PM)',
    meta: 'Central Madikeri (within ~2 km radius) | Traditional Kodava meal (~1:00-2:15 PM) & 17th-century Fort complex (~2:15-3:30 PM; museum closed Mon/holidays)',
  },
  {
    time: '3:30 PM',
    place: "Coffee Break, Local Shopping or Raja's Tomb (3:30-4:50 PM)",
    meta: "Central Madikeri | Filter coffee, local spice/coffee shopping, or Raja's Tomb (Gaddige, ~1.5 km) during Omkareshwara Temple's midday closure",
  },
  {
    time: '5:00 PM',
    place: 'Omkareshwara Temple (5:00-5:30 PM)',
    meta: 'Central Madikeri (~1 km from Fort) | Approx. 6:30 AM-12:00 PM & 5:00-8:00 PM (subject to locally confirmed opening hours) | Free entry | Modest attire',
  },
  {
    time: '5:35 PM',
    place: "Raja's Seat Visit (5:35-6:30 PM) & Depart Madikeri (6:30 PM)",
    meta: "~1 km from temple | Raja's Seat (approx. 5:30 AM - 7:30 PM; confirm fee locally) | 6:30 PM: Depart Madikeri (~30 km / 45-55 mins via NH 275) | 7:15 PM - 7:30 PM: Expected arrival in Kushalnagar",
  },
];

const PDF_ROUTE_STEPS = [
  {
    num: '01',
    title: 'Explore Eastern Coorg First (Day 1)',
    body: 'Arriving from Bengaluru (~225 km) or Mysuru (~85 km), begin around Kushalnagar and Bylakuppe on wide, level roads. Grouping Dubare, Golden Temple, Nisargadhama, and Harangi or Chiklihole keeps drives short (10-25 min) with no hill traffic on arrival day.',
  },
  {
    num: '02',
    title: 'Head West to Madikeri Early (Day 2)',
    body: 'Leave Kushalnagar around 6:30 AM along NH 275 (~30 km to Madikeri). Starting early brings clearer morning valley views at Mandalpatti and keeps you ahead of weekend town traffic.',
  },
  {
    num: '03',
    title: 'Keep a Single Base Near Kushalnagar',
    body: 'Avoid changing hotels mid-weekend - checking out and repacking easily uses up three hours of daylight. One Kushalnagar base gives easy arrival, luggage-free Day 2 touring, and a smooth eastbound exit.',
  },
  {
    num: '04',
    title: 'Choosing Transport Between Stops',
    body: 'Self-drive cars work smoothly across Day 1 and park at the Mandalpatti base on Day 2. Private local cabs simplify Madikeri hill parking. KSRTC bus travellers at Kushalnagar can use local autos for Bylakuppe, Nisargadhama, and Harangi, plus a day cab for Dubare and Day 2.',
  },
];

const PDF_PRACTICAL_TIPS = [
  {
    heading: "Dubare's Morning Session",
    body: 'Reach the riverbank by 8:30 AM to cross before boat queues build for the approx. 9:00-11:00 AM elephant session. Arriving later (10:30-11:30 AM)? Visit Golden Temple & Nisargadhama first and catch the approx. 4:00-5:30 PM evening session instead. Heavy June-August rain can suspend river ferries.',
  },
  {
    heading: "Mandalpatti's Local 4x4 Jeep Rule",
    body: 'Personal hatchbacks and sedans cannot safely negotiate the rocky final hillside track. Park at the base checkpost and hire a registered local 4x4 jeep. Because the ride is bumpy, families with infants, expectant mothers, or elders with back discomfort should skip Mandalpatti and start Day 2 at 8:30 AM at Omkareshwara Temple & Madikeri Fort.',
  },
  {
    heading: 'Walking at Abbey Falls',
    body: 'From the parking area, follow roughly 200 paved downward steps with handrails through coffee, cardamom, and pepper plantations to the viewing footbridge facing the 70-ft waterfall. Wear shoes with good grip (steps get slick in mist/rain). Swimming is prohibited for safety.',
  },
  {
    heading: 'Omkareshwara Temple & Return Journey',
    body: "After Kodava lunch and Madikeri Fort (1:00-3:30 PM), pause for a coffee break, local shopping, or Raja's Tomb (3:30-4:50 PM) during the temple's midday closure. Visit Omkareshwara Temple from 5:00-5:30 PM (subject to locally confirmed opening hours), visit Raja's Seat from 5:35 PM-6:30 PM, and depart Madikeri at 6:30 PM (~30 km / 45-55 mins east via NH 275) with expected arrival in Kushalnagar at 7:15 PM-7:30 PM.",
  },
];

export const COORG_2_DAY_PDF_FILENAME = '2-Day-Coorg-Itinerary-Dreamy-Vacations.pdf';

/**
 * Generates an exact 3-page A4 PDF for the 2-Day Coorg Itinerary.
 * Uses locally checked and reference-based data from the guide alongside Dreamy Vacations brand colours.
 */
export async function buildCoorg2DayItineraryPdf() {
  const { jsPDF } = await import('jspdf');

  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'pt',
    format: 'a4',
    compress: true,
  });

  const W = doc.internal.pageSize.getWidth(); // 595.28 pt
  const H = doc.internal.pageSize.getHeight(); // 841.89 pt
  const M = 38; // Left/Right margin
  const CW = W - M * 2;

  // Brand palette
  const C_BLACK: [number, number, number] = [17, 17, 17]; // #111111
  const C_CHARCOAL: [number, number, number] = [28, 25, 22]; // #1C1916
  const C_BEIGE: [number, number, number] = [226, 215, 197]; // #E2D7C5
  const C_CREAM: [number, number, number] = [247, 245, 238]; // #F7F5EE
  const C_CARD: [number, number, number] = [252, 251, 247]; // #FCFBF7
  const C_BROWN: [number, number, number] = [107, 91, 75]; // #6B5B4B
  const C_GREEN: [number, number, number] = [26, 60, 43]; // #1A3C2B
  const C_GREEN_SOFT: [number, number, number] = [238, 242, 236]; // #EEF2EC
  const C_BORDER: [number, number, number] = [211, 221, 208]; // #D3DDD0
  const C_TEXT: [number, number, number] = [30, 35, 31]; // #1E231F
  const C_MUTED: [number, number, number] = [90, 101, 93]; // #5A655D

  const drawLightFooter = (pageNum: number) => {
    doc.setDrawColor(...C_BORDER);
    doc.setLineWidth(0.7);
    doc.line(M, H - 38, W - M, H - 38);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(...C_MUTED);
    doc.text('Dreamy Vacations, Kushalnagar  |  ', M, H - 22);
    const prefixW = doc.getTextWidth('Dreamy Vacations, Kushalnagar  |  ');
    doc.setTextColor(...C_GREEN);
    doc.textWithLink('dreamyvacations.in/travel-guide/coorg-trip-plan-2-days', M + prefixW, H - 22, {
      url: 'https://www.dreamyvacations.in/travel-guide/coorg-trip-plan-2-days',
    });

    doc.setTextColor(...C_MUTED);
    doc.text(`Page ${pageNum} of 3`, W - M, H - 22, { align: 'right' });
  };

  // =========================================================================
  // PAGE 1 — QUICK ITINERARY
  // =========================================================================
  doc.setFillColor(...C_CREAM);
  doc.rect(0, 0, W, H, 'F');

  // Top Header Band
  doc.setFillColor(...C_BLACK);
  doc.rect(0, 0, W, 94, 'F');
  doc.setFillColor(...C_BROWN);
  doc.rect(0, 94, W, 3, 'F');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(...C_BEIGE);
  doc.text('DREAMY VACATIONS  •  COORG TRAVEL GUIDE', M, 31);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(20);
  doc.setTextColor(255, 255, 255);
  doc.text('2-Day Coorg Itinerary: Quick Schedule', M, 56);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(...C_BEIGE);
  doc.text('Day 1: Eastern Coorg (Kushalnagar & Bylakuppe)   |   Day 2: Madikeri & Western Highlands', M, 76);

  let y = 114;

  const drawDaySection = (
    badge: string,
    title: string,
    subtitle: string,
    stops: PdfScheduleStop[]
  ) => {
    // Calculate dynamic card height based on wrapped meta lines
    const timeColW = 66;
    const textColX = M + 14 + timeColW + 10;
    const textMaxW = CW - 14 - timeColW - 24;

    const measured = stops.map((s) => {
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(10);
      const placeLines = doc.splitTextToSize(s.place, textMaxW) as string[];
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8.2);
      const metaLines = doc.splitTextToSize(s.meta, textMaxW) as string[];
      const rowH = Math.max(30, placeLines.length * 12 + metaLines.length * 10.5 + 10);
      return { ...s, placeLines, metaLines, rowH };
    });

    const headerH = 38;
    const bodyPad = 10;
    const totalRowsH = measured.reduce((acc, item) => acc + item.rowH, 0);
    const cardH = headerH + bodyPad * 2 + totalRowsH;

    // Outer card
    doc.setFillColor(...C_CARD);
    doc.setDrawColor(...C_BORDER);
    doc.setLineWidth(0.8);
    doc.roundedRect(M, y, CW, cardH, 6, 6, 'FD');

    // Card header strip
    doc.setFillColor(...C_GREEN_SOFT);
    doc.roundedRect(M + 0.5, y + 0.5, CW - 1, headerH, 5.5, 5.5, 'F');
    doc.setFillColor(...C_GREEN_SOFT);
    doc.rect(M + 0.5, y + headerH - 6, CW - 1, 6, 'F');
    doc.setDrawColor(...C_BORDER);
    doc.line(M, y + headerH, M + CW, y + headerH);

    // Day badge pill
    doc.setFillColor(...C_GREEN);
    doc.roundedRect(M + 12, y + 10, 48, 18, 3, 3, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    doc.setTextColor(255, 255, 255);
    doc.text(badge, M + 36, y + 22, { align: 'center' });

    // Section title & subtitle
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11.5);
    doc.setTextColor(...C_TEXT);
    doc.text(title, M + 68, y + 19);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(...C_MUTED);
    doc.text(subtitle, M + 68, y + 31);

    let rowY = y + headerH + bodyPad;

    measured.forEach((item, idx) => {
      if (idx > 0) {
        doc.setDrawColor(232, 237, 230);
        doc.setLineWidth(0.5);
        doc.line(M + 14, rowY - 3, M + CW - 14, rowY - 3);
      }

      // Time chip
      doc.setFillColor(...C_CREAM);
      doc.setDrawColor(...C_BORDER);
      doc.setLineWidth(0.5);
      doc.roundedRect(M + 14, rowY + 1, timeColW, 17, 3, 3, 'FD');
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8.2);
      doc.setTextColor(...C_GREEN);
      doc.text(item.time, M + 14 + timeColW / 2, rowY + 12.2, { align: 'center' });

      // Place title
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(10);
      doc.setTextColor(...C_TEXT);
      doc.text(item.placeLines, textColX, rowY + 11);

      // Meta details
      const metaStartY = rowY + 11 + item.placeLines.length * 11.5;
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8.2);
      doc.setTextColor(...C_MUTED);
      doc.text(item.metaLines, textColX, metaStartY);

      rowY += item.rowH;
    });

    y += cardH + 14;
  };

  drawDaySection(
    'DAY 1',
    'Eastern Coorg (Kushalnagar & Bylakuppe)',
    'Smooth plateau roads  •  All stops 10-25 minutes apart from Kushalnagar',
    PDF_DAY_1_STOPS
  );

  drawDaySection(
    'DAY 2',
    'Madikeri & Western Highlands',
    'Early 6:30 AM start  •  Hill viewpoints, waterfall walk & sunset garden',
    PDF_DAY_2_STOPS
  );

  // Disclaimer note at bottom of Page 1
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.2);
  const noteText =
    'Visiting hours, seasonal sessions, entry fees, and local availability (including Dubare river crossings and Mandalpatti 4x4 jeeps) can change without notice. Listed timings and fees are approximate—please confirm locally before visiting.';
  const noteLines = doc.splitTextToSize(noteText, CW - 24) as string[];
  const noteBoxH = 26 + noteLines.length * 10.8 + 8;

  doc.setFillColor(236, 231, 221);
  doc.setDrawColor(...C_BROWN);
  doc.setLineWidth(0.6);
  doc.roundedRect(M, y, CW, noteBoxH, 5, 5, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(...C_BLACK);
  doc.text('Important Travel Note:', M + 12, y + 15);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.2);
  doc.setTextColor(...C_TEXT);
  doc.text(noteLines, M + 12, y + 27);

  drawLightFooter(1);

  // =========================================================================
  // PAGE 2 — HOW TO FOLLOW THIS ITINERARY
  // =========================================================================
  doc.addPage();
  doc.setFillColor(...C_CREAM);
  doc.rect(0, 0, W, H, 'F');

  // Top Header Band
  doc.setFillColor(...C_BLACK);
  doc.rect(0, 0, W, 86, 'F');
  doc.setFillColor(...C_BROWN);
  doc.rect(0, 86, W, 3, 'F');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(...C_BEIGE);
  doc.text('STEP-BY-STEP ROUTE & PRACTICAL TIPS', M, 28);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(19);
  doc.setTextColor(255, 255, 255);
  doc.text('How to Follow This 2-Day Coorg Itinerary', M, 53);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.2);
  doc.setTextColor(...C_BEIGE);
  doc.text('Simple route order, transport options, and on-ground tips for a smooth weekend', M, 71);

  let y2 = 108;

  // Section 1: Route Order & Travel Steps
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11.5);
  doc.setTextColor(...C_GREEN);
  doc.text('1. Route Order & Travelling Between Destinations', M, y2);
  y2 += 12;

  const stepGap = 10;
  const colW = (CW - stepGap) / 2;

  // Render 4 steps in a 2x2 grid
  for (let row = 0; row < 2; row++) {
    const leftStep = PDF_ROUTE_STEPS[row * 2];
    const rightStep = PDF_ROUTE_STEPS[row * 2 + 1];

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    const leftLines = doc.splitTextToSize(leftStep.body, colW - 24) as string[];
    const rightLines = doc.splitTextToSize(rightStep.body, colW - 24) as string[];
    const boxH = Math.max(leftLines.length, rightLines.length) * 11.2 + 42;

    [leftStep, rightStep].forEach((step, colIdx) => {
      const bx = M + colIdx * (colW + stepGap);
      const bodyLines = colIdx === 0 ? leftLines : rightLines;

      doc.setFillColor(...C_CARD);
      doc.setDrawColor(...C_BORDER);
      doc.setLineWidth(0.7);
      doc.roundedRect(bx, y2, colW, boxH, 5, 5, 'FD');

      // Step number badge
      doc.setFillColor(...C_GREEN);
      doc.roundedRect(bx + 12, y2 + 10, 22, 16, 3, 3, 'F');
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8);
      doc.setTextColor(255, 255, 255);
      doc.text(step.num, bx + 23, y2 + 21, { align: 'center' });

      // Step title
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9.5);
      doc.setTextColor(...C_TEXT);
      doc.text(step.title, bx + 40, y2 + 21);

      // Step body
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8.5);
      doc.setTextColor(...C_MUTED);
      doc.text(bodyLines, bx + 12, y2 + 38);
    });

    y2 += boxH + 10;
  }

  y2 += 8;

  // Section 2: Practical Tips for Key Stops
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11.5);
  doc.setTextColor(...C_GREEN);
  doc.text('2. Practical Tips for Key Stops & Return Planning', M, y2);
  y2 += 12;

  PDF_PRACTICAL_TIPS.forEach((tip) => {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.8);
    const lines = doc.splitTextToSize(tip.body, CW - 30) as string[];
    const cardH = lines.length * 11.8 + 30;

    doc.setFillColor(...C_CARD);
    doc.setDrawColor(...C_BORDER);
    doc.setLineWidth(0.7);
    doc.roundedRect(M, y2, CW, cardH, 5, 5, 'FD');

    // Left accent bar
    doc.setFillColor(...C_BROWN);
    doc.rect(M + 0.5, y2 + 6, 3.5, cardH - 12, 'F');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(...C_TEXT);
    doc.text(tip.heading, M + 15, y2 + 17);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.8);
    doc.setTextColor(...C_MUTED);
    doc.text(lines, M + 15, y2 + 31);

    y2 += cardH + 9;
  });

  // Compact Seasonal & Family Pacing Box (dynamically measured so lines never overlap)
  y2 += 2;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.2);
  const seasonalNotes = [
    '• Oct - Feb: Ideal for the full route. Mar - May: Keep 12:30-3:30 PM shaded (Bylakuppe lunch, Nisargadhama bamboo trails, or resort pool).',
    '• Jun - Sep (Monsoon): Heavy rain can suspend Mandalpatti jeeps and Dubare ferries; Abbey Falls and Harangi Dam are at full flow.',
    '• Toddlers & Seniors: Limit each day to 3 level, paved stops (Golden Temple, Nisargadhama, Harangi Dam, Raja\'s Seat) and skip Mandalpatti\'s rough 4x4 track.',
  ];
  const wrappedSeasonNotes = seasonalNotes.map(
    (line) => doc.splitTextToSize(line, CW - 28) as string[]
  );
  const totalSeasonLines = wrappedSeasonNotes.reduce((sum, arr) => sum + arr.length, 0);
  const seasonBoxH = 26 + totalSeasonLines * 10.6 + (wrappedSeasonNotes.length - 1) * 3.5 + 8;

  doc.setFillColor(...C_GREEN_SOFT);
  doc.setDrawColor(...C_BORDER);
  doc.setLineWidth(0.7);
  doc.roundedRect(M, y2, CW, seasonBoxH, 5, 5, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(...C_GREEN);
  doc.text('Seasonal & Family Pacing Notes', M + 14, y2 + 17);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.2);
  doc.setTextColor(...C_TEXT);
  let sy = y2 + 30;
  wrappedSeasonNotes.forEach((lines) => {
    doc.text(lines, M + 14, sy);
    sy += lines.length * 10.6 + 3.5;
  });

  drawLightFooter(2);

  // =========================================================================
  // PAGE 3 — DREAMY VACATIONS PROMOTION (BLACK, WARM BEIGE & BROWN BRANDING)
  // =========================================================================
  doc.addPage();

  // Full Rich Black Canvas
  doc.setFillColor(...C_BLACK);
  doc.rect(0, 0, W, H, 'F');

  // Subtle decorative framing border in warm brown
  doc.setDrawColor(...C_BROWN);
  doc.setLineWidth(1.1);
  doc.rect(24, 24, W - 48, H - 48);

  // Inner fine border in muted beige
  doc.setDrawColor(62, 53, 44);
  doc.setLineWidth(0.5);
  doc.rect(30, 30, W - 60, H - 60);

  let y3 = 76;

  // Brand Eyebrow
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(...C_BEIGE);
  doc.text('YOUR SINGLE ACCOMMODATION BASE IN EASTERN COORG', W / 2, y3, { align: 'center' });

  y3 += 32;

  // Brand Title
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(28);
  doc.setTextColor(255, 255, 255);
  doc.text('DREAMY VACATIONS', W / 2, y3, { align: 'center' });

  y3 += 18;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10.5);
  doc.setTextColor(...C_BEIGE);
  doc.text('Chikkathur Village, Kushalnagar, Coorg, Karnataka', W / 2, y3, { align: 'center' });

  // Signature warm brown divider
  y3 += 18;
  doc.setDrawColor(...C_BROWN);
  doc.setLineWidth(1.5);
  doc.line(W / 2 - 58, y3, W / 2 + 58, y3);

  y3 += 34;

  // Headline & Positioning Copy
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(16.5);
  doc.setTextColor(...C_BEIGE);
  doc.text('Stay Once. Explore Both Days Effortlessly.', W / 2, y3, { align: 'center' });

  y3 += 20;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10.2);
  doc.setTextColor(214, 206, 194);
  const introPromo =
    'Set in peaceful Chikkathur Village near Kushalnagar — roughly 6 km from Namdroling Monastery (Golden Temple) and 30 km along NH 275 from Madikeri — Dreamy Vacations gives you one comfortable accommodation base for your entire 2-day Coorg itinerary. Drop your luggage once, enjoy 10-25 minute drives across eastern Coorg on Day 1, explore Madikeri fresh on Day 2, and skip mid-trip hotel hopping.';
  const introPromoLines = doc.splitTextToSize(introPromo, CW - 36) as string[];
  doc.text(introPromoLines, W / 2, y3, { align: 'center', maxWidth: CW - 36 });

  y3 += introPromoLines.length * 14.5 + 24;

  // Highlight Section Header
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(...C_BEIGE);
  doc.text('RESORT HIGHLIGHTS & EXPERIENCES', W / 2, y3, { align: 'center' });
  y3 += 16;

  // 3 Highlight Feature Cards (Swimming Pool, Rain Dance, Campfire)
  const fGap = 12;
  const fCardW = (CW - 16 - fGap * 2) / 3;
  const fCardH = 126;
  const fStartX = M + 8;

  const features = [
    {
      tag: 'UNWIND',
      title: 'Swimming Pool',
      desc: 'Refresh after afternoon sightseeing or relax poolside in calm village surroundings.',
    },
    {
      tag: 'CELEBRATE',
      title: 'Rain Dance',
      desc: 'Dedicated rain dance area ideal for families, couples, and friend groups unwinding together.',
    },
    {
      tag: 'EVENINGS',
      title: 'Campfire',
      desc: 'Gather around a warm outdoor campfire after dinner under cool Coorg night skies (weather permitting).',
    },
  ];

  features.forEach((feat, i) => {
    const fx = fStartX + i * (fCardW + fGap);
    doc.setFillColor(...C_CHARCOAL);
    doc.setDrawColor(...C_BROWN);
    doc.setLineWidth(0.9);
    doc.roundedRect(fx, y3, fCardW, fCardH, 6, 6, 'FD');

    // Warm beige accent bar at top of card
    doc.setFillColor(...C_BEIGE);
    doc.rect(fx + 14, y3 + 14, 24, 2.2, 'F');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.5);
    doc.setTextColor(...C_BROWN);
    doc.text(feat.tag, fx + 14, y3 + 30);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(12);
    doc.setTextColor(...C_BEIGE);
    doc.text(feat.title, fx + 14, y3 + 48);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.7);
    doc.setTextColor(204, 195, 182);
    const fLines = doc.splitTextToSize(feat.desc, fCardW - 28) as string[];
    doc.text(fLines, fx + 14, y3 + 66);
  });

  y3 += fCardH + 22;

  // Additional Stay Conveniences Strip
  const stripH = 54;
  doc.setFillColor(24, 22, 19);
  doc.setDrawColor(82, 69, 57);
  doc.setLineWidth(0.7);
  doc.roundedRect(M + 8, y3, CW - 16, stripH, 5, 5, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.8);
  doc.setTextColor(...C_BEIGE);
  doc.text('ACCOMMODATION & ON-SITE CONVENIENCES', W / 2, y3 + 19, { align: 'center' });

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(206, 198, 186);
  doc.text(
    'Couple Rooms  •  Multi-Bed Family & Group Rooms  •  Indoor Games  •  Free Wi-Fi  •  On-Site Parking',
    W / 2,
    y3 + 38,
    { align: 'center' }
  );

  y3 += stripH + 28;

  // Premium Warm Beige Booking & Enquiry Call-to-Action Card
  const ctaH = 196;
  doc.setFillColor(...C_BEIGE);
  doc.setDrawColor(...C_BROWN);
  doc.setLineWidth(1.2);
  doc.roundedRect(M + 8, y3, CW - 16, ctaH, 8, 8, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(...C_BROWN);
  doc.text('DIRECT BOOKING & STAY ENQUIRY', W / 2, y3 + 26, { align: 'center' });

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(17);
  doc.setTextColor(...C_BLACK);
  doc.text('Ready to Plan Your 2-Day Coorg Stay?', W / 2, y3 + 48, { align: 'center' });

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(48, 40, 33);
  doc.text(
    'Check room availability for couples, families, or group trips directly with our Kushalnagar team.',
    W / 2,
    y3 + 66,
    { align: 'center' }
  );

  // Contact Info Row (Clickable Website + Phone/WhatsApp, dynamically spaced)
  const infoY = y3 + 92;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.8);
  const webLabel = 'Website: ';
  const webText = 'https://www.dreamyvacations.in/';
  const phoneLabel = 'Phone / WhatsApp: ';
  const phoneText = '+91 99029 60484';
  const colGap = 24;
  const totalContactW =
    doc.getTextWidth(webLabel) +
    doc.getTextWidth(webText) +
    colGap +
    doc.getTextWidth(phoneLabel) +
    doc.getTextWidth(phoneText);
  let cx = (W - totalContactW) / 2;

  doc.setTextColor(...C_BLACK);
  doc.text(webLabel, cx, infoY);
  cx += doc.getTextWidth(webLabel);
  doc.setTextColor(74, 52, 34);
  doc.textWithLink(webText, cx, infoY, {
    url: 'https://www.dreamyvacations.in/',
  });
  cx += doc.getTextWidth(webText) + colGap;

  doc.setTextColor(...C_BLACK);
  doc.text(phoneLabel, cx, infoY);
  cx += doc.getTextWidth(phoneLabel);
  doc.setTextColor(74, 52, 34);
  doc.textWithLink(phoneText, cx, infoY, {
    url: 'https://wa.me/919902960484?text=Hello%20Dreamy%20Vacations%2C%20I%20would%20like%20to%20enquire%20about%20a%202-day%20Coorg%20stay.',
  });

  // Two Clickable Action Buttons inside CTA Card
  const btnY = y3 + 116;
  const btnH = 38;
  const btnW = 216;
  const btnGap = 16;
  const totalBtnsW = btnW * 2 + btnGap;
  const btn1X = (W - totalBtnsW) / 2;
  const btn2X = btn1X + btnW + btnGap;

  // Primary Black Button: Book / Enquire Online
  doc.setFillColor(...C_BLACK);
  doc.roundedRect(btn1X, btnY, btnW, btnH, 5, 5, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(...C_BEIGE);
  doc.text('Book / Enquire Online', btn1X + btnW / 2, btnY + 22.5, { align: 'center' });
  doc.link(btn1X, btnY, btnW, btnH, {
    url: 'https://www.dreamyvacations.in/booking',
  });

  // Secondary Brown Button: WhatsApp Enquiry
  doc.setFillColor(...C_BROWN);
  doc.roundedRect(btn2X, btnY, btnW, btnH, 5, 5, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(255, 255, 255);
  doc.text('WhatsApp: +91 99029 60484', btn2X + btnW / 2, btnY + 22.5, { align: 'center' });
  doc.link(btn2X, btnY, btnW, btnH, {
    url: 'https://wa.me/919902960484?text=Hello%20Dreamy%20Vacations%2C%20I%20would%20like%20to%20enquire%20about%20a%202-day%20Coorg%20stay.',
  });

  // Address sub-line inside CTA Card
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.2);
  doc.setTextColor(74, 62, 50);
  doc.text(
    'Dreamy Vacations  •  Harangi Reservoir Road, Chikkathur Village, Kushalnagar, Karnataka 571232, India.',
    W / 2,
    y3 + 177,
    { align: 'center' }
  );

  // Page 3 Footer
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(148, 136, 121);
  doc.text('Dreamy Vacations  •  Chikkathur Village, Kushalnagar, Coorg', M + 8, H - 42);
  doc.text('Page 3 of 3', W - M - 8, H - 42, { align: 'right' });

  // PDF document metadata
  doc.setProperties({
    title: '2-Day Coorg Itinerary - Dreamy Vacations, Kushalnagar',
    subject: '2-Day Coorg Trip Plan: Eastern Coorg & Madikeri Highlights',
    author: 'Dreamy Vacations, Kushalnagar, Coorg',
    creator: 'Dreamy Vacations',
  });

  return doc;
}

/**
 * Triggers a direct PDF file download reliably on both desktop and mobile browsers.
 */
export async function downloadCoorg2DayItineraryPdf(): Promise<void> {
  const doc = await buildCoorg2DayItineraryPdf();
  const blob = doc.output('blob');
  const url = URL.createObjectURL(blob);

  try {
    const link = document.createElement('a');
    link.href = url;
    link.download = COORG_2_DAY_PDF_FILENAME;
    link.rel = 'noopener';
    link.style.display = 'none';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  } catch {
    doc.save(COORG_2_DAY_PDF_FILENAME);
  } finally {
    // Allow mobile browsers enough time to initiate the blob download before revoking
    window.setTimeout(() => {
      URL.revokeObjectURL(url);
    }, 15000);
  }
}
