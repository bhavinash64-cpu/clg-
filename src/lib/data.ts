import type { Complaint, Fee, GatePass, MealSlot, Notice, Txn } from '@/types';

export const STUDENT = {
  name: 'Bhavinash',
  full: 'Bhavinash Reddy',
  initials: 'BR',
  roll: '22CS1047',
  room: '205',
  block: 'A',
  floor: '2nd Floor',
  year: '2nd Year',
  course: 'B.Tech · Computer Science',
  phone: '+91 98765 43210',
  email: 'bhavinash@campus.edu',
  guardian: 'Ramesh Reddy · +91 98450 11223',
  since: 'Aug 2023',
} as const;

export const FEES: Fee[] = [
  { id: 'f1', label: 'Hostel Rent', amount: 4000, status: 'paid', icon: 'home', tone: 'brand', period: '1 – 31 Jul 2025' },
  { id: 'f2', label: 'Mess Charges', amount: 2800, status: 'paid', icon: 'food', tone: 'amber', period: '1 – 31 Jul 2025' },
  { id: 'f3', label: 'Electricity', amount: 600, status: 'due', icon: 'zap', tone: 'warn', period: '1 – 31 Jul 2025' },
  { id: 'f4', label: 'Maintenance', amount: 500, status: 'due', icon: 'wrench', tone: 'plum', period: '1 – 31 Jul 2025' },
  { id: 'f5', label: 'Laundry & Other', amount: 600, status: 'due', icon: 'shirt', tone: 'teal', period: '1 – 31 Jul 2025' },
];

export const TXNS: Txn[] = [
  { id: 't1', title: 'Hostel Fees · June', ref: 'TXN1234567890', amount: 5000, date: '05 Jun 2025', time: '09:15 AM', method: 'UPI · HDFC', status: 'success' },
  { id: 't2', title: 'Mess Advance', ref: 'TXN1234567881', amount: 2000, date: '01 Jun 2025', time: '08:40 AM', method: 'UPI · HDFC', status: 'success' },
  { id: 't3', title: 'Laundry Charges', ref: 'TXN1234567870', amount: 350, date: '28 May 2025', time: '03:20 PM', method: 'Card · •••• 4412', status: 'success' },
  { id: 't4', title: 'Hostel Fees · May', ref: 'TXN1234567802', amount: 5000, date: '04 May 2025', time: '10:02 AM', method: 'Net Banking', status: 'success' },
  { id: 't5', title: 'Security Deposit', ref: 'TXN1234500012', amount: 10000, date: '12 Aug 2023', time: '11:45 AM', method: 'Net Banking', status: 'success' },
];

export const COMPLAINTS: Complaint[] = [
  {
    id: 'c1',
    title: 'Ceiling fan making noise',
    detail: 'The fan rattles loudly at speed 3 and above. Hard to sleep at night.',
    category: 'Electrical',
    location: 'Room 205 · Block A',
    raised: '28 Jun 2025',
    status: 'progress',
    priority: 'medium',
    icon: 'zap',
    tone: 'warn',
    timeline: [
      { label: 'Complaint raised', at: '28 Jun · 08:12 PM', done: true },
      { label: 'Assigned to electrician', at: '29 Jun · 09:30 AM', done: true },
      { label: 'Technician visit scheduled', at: '30 Jun · 11:00 AM', done: false },
      { label: 'Resolved', at: 'Pending', done: false },
    ],
  },
  {
    id: 'c2',
    title: 'Low water pressure in bathroom',
    detail: 'Second-floor bathrooms have very weak flow between 7 and 9 AM.',
    category: 'Plumbing',
    location: 'Block A · 2nd Floor',
    raised: '25 Jun 2025',
    status: 'resolved',
    priority: 'high',
    icon: 'droplet',
    tone: 'sky',
    timeline: [
      { label: 'Complaint raised', at: '25 Jun · 07:40 AM', done: true },
      { label: 'Plumber assigned', at: '25 Jun · 12:10 PM', done: true },
      { label: 'Booster pump serviced', at: '26 Jun · 04:20 PM', done: true },
      { label: 'Resolved', at: '26 Jun · 06:00 PM', done: true },
    ],
  },
  {
    id: 'c3',
    title: 'Wi-Fi drops in the evening',
    detail: 'Connection keeps dropping between 8 PM and 11 PM in the A-block corridor.',
    category: 'Internet',
    location: 'Block A · Corridor',
    raised: '22 Jun 2025',
    status: 'open',
    priority: 'low',
    icon: 'wifi',
    tone: 'plum',
    timeline: [
      { label: 'Complaint raised', at: '22 Jun · 09:05 PM', done: true },
      { label: 'Awaiting network team', at: 'Pending', done: false },
      { label: 'Resolved', at: 'Pending', done: false },
    ],
  },
];

export const PASSES: GatePass[] = [
  {
    id: 'p1',
    type: 'Home Visit',
    reason: 'Family function at home over the weekend.',
    place: 'Hyderabad',
    from: '05 Jul, 06:00 PM',
    to: '07 Jul, 08:00 PM',
    status: 'approved',
    note: 'Approved by Warden · Show QR at gate',
    icon: 'home',
    tone: 'good',
    code: 'HX-4821-05',
  },
  {
    id: 'p2',
    type: 'Local Outing',
    reason: 'Buying stationery and lab supplies.',
    place: 'Forum Mall',
    from: '02 Jul, 04:00 PM',
    to: '02 Jul, 09:00 PM',
    status: 'pending',
    note: 'Waiting for warden approval',
    icon: 'bus',
    tone: 'warn',
    code: 'HX-4820-02',
  },
  {
    id: 'p3',
    type: 'Medical',
    reason: 'Dental appointment at the city clinic.',
    place: 'Apollo Clinic',
    from: '18 Jun, 10:00 AM',
    to: '18 Jun, 02:00 PM',
    status: 'approved',
    note: 'Completed · Returned 01:40 PM',
    icon: 'shield',
    tone: 'brand',
    code: 'HX-4712-18',
  },
];

export const NOTICES: Notice[] = [
  { id: 'n1', title: 'Mess closed on 2nd July (evening)', body: 'Dinner service is suspended for annual kitchen deep-cleaning. Packed meals will be distributed at the common room from 7:30 PM.', emoji: '📢', badge: 'New', at: 'Today · 11:30 AM', read: false },
  { id: 'n2', title: 'Room inspection on 5th July, 10 AM', body: 'Wardens will inspect all rooms in Block A. Please keep your room tidy and be present with your ID card.', emoji: '🏠', badge: 'Urgent', at: 'Yesterday · 4:45 PM', read: false },
  { id: 'n3', title: 'Movie night this Saturday', body: 'Block A common room, 7:00 PM onwards. Free popcorn for the first 50 students. Register at the front desk.', emoji: '🎬', badge: 'Event', at: '2 days ago', read: true },
  { id: 'n4', title: 'New safety guidelines posted', body: 'Updated fire-safety and emergency-exit guidelines are now on the notice board and in the app under Help.', emoji: '🛡️', badge: 'Info', at: '3 days ago', read: true },
  { id: 'n5', title: 'Water supply shutdown tomorrow', body: 'Blocks A & B will have no water between 10 AM and 12 PM for tank cleaning. Please store water in advance.', emoji: '💧', badge: 'Urgent', at: '4 days ago', read: true },
];

export const MEALS: MealSlot[] = [
  { id: 'm1', name: 'Breakfast', window: '7:30 – 9:30 AM', emoji: '🥣', items: ['Idli · Sambar', 'Coconut Chutney', 'Boiled Eggs', 'Filter Coffee / Tea'], rating: 4.4 },
  { id: 'm2', name: 'Lunch', window: '12:30 – 2:30 PM', emoji: '🍛', items: ['Steamed Rice', 'Dal Tadka', 'Aloo Gobi', 'Curd · Pickle', 'Chapati'], rating: 4.1 },
  { id: 'm3', name: 'Snacks', window: '5:00 – 6:00 PM', emoji: '☕', items: ['Veg Puff', 'Masala Chai', 'Banana'], rating: 3.9 },
  { id: 'm4', name: 'Dinner', window: '7:30 – 9:30 PM', emoji: '🍽️', items: ['Chapati', 'Paneer Butter Masala', 'Jeera Rice', 'Gulab Jamun'], rating: 4.6 },
];

export const WEEK_MENU = [
  { day: 'Mon', b: 'Idli · Sambar', l: 'Rajma · Rice', d: 'Roti · Paneer' },
  { day: 'Tue', b: 'Poha · Chai', l: 'Sambar · Rice', d: 'Fried Rice' },
  { day: 'Wed', b: 'Upma · Chutney', l: 'Chole · Rice', d: 'Roti · Dal Fry' },
  { day: 'Thu', b: 'Dosa · Chutney', l: 'Veg Pulao', d: 'Roti · Mix Veg' },
  { day: 'Fri', b: 'Paratha · Curd', l: 'Dal · Rice', d: 'Noodles · Manchurian' },
  { day: 'Sat', b: 'Puri · Bhaji', l: 'Biryani', d: 'Roti · Kadai Veg' },
  { day: 'Sun', b: 'Bread · Omelette', l: 'Special Thali', d: 'Pav Bhaji' },
];

/** 30-day attendance strip: 1 present, 0 absent, 2 leave. */
export const ATTENDANCE = [
  1, 1, 1, 0, 1, 1, 1, 1, 2, 1, 1, 1, 1, 0, 1, 1, 1, 1, 1, 2, 1, 1, 1, 1, 1, 0, 1, 1, 1, 1,
];

export const WARDENS = [
  { id: 'w1', name: 'Dr. Anitha Rao', role: 'Chief Warden', block: 'All Blocks', phone: '+91 98450 22110', hours: '9 AM – 6 PM', emoji: '👩‍🏫' },
  { id: 'w2', name: 'Mr. Suresh Kumar', role: 'Block A Warden', block: 'Block A', phone: '+91 98450 22111', hours: '24 × 7', emoji: '👨‍💼' },
  { id: 'w3', name: 'Ms. Priya Nair', role: 'Assistant Warden', block: 'Block A & B', phone: '+91 98450 22112', hours: '6 PM – 11 PM', emoji: '👩‍💼' },
  { id: 'w4', name: 'Security Desk', role: 'Main Gate', block: 'Campus', phone: '+91 98450 22100', hours: '24 × 7', emoji: '🛡️' },
];

export const BUS_ROUTES = [
  { id: 'b1', code: 'R1', name: 'Hostel → Main Campus', next: '08:10 AM', every: 'every 20 min', stops: 4, eta: 6 },
  { id: 'b2', code: 'R2', name: 'Hostel → City Centre', next: '09:00 AM', every: 'every 45 min', stops: 7, eta: 24 },
  { id: 'b3', code: 'R3', name: 'Hostel → Railway Station', next: '05:30 PM', every: '3 trips a day', stops: 9, eta: 0 },
  { id: 'b4', code: 'R4', name: 'Night Shuttle (Campus loop)', next: '10:15 PM', every: 'every 30 min', stops: 5, eta: 0 },
];

export const LAUNDRY = {
  quota: 12,
  used: 7,
  pickup: 'Tue & Fri · 8 AM',
  pending: [
    { id: 'l1', items: 6, given: '28 Jun', ready: '30 Jun', status: 'Ready for pickup' },
    { id: 'l2', items: 4, given: '01 Jul', ready: '03 Jul', status: 'In wash' },
  ],
};

export const STUDY_SLOTS = [
  { id: 's1', room: 'Study Hall A', seats: 40, free: 12, until: '11:00 PM', tone: 'good' as const },
  { id: 's2', room: 'Study Hall B', seats: 30, free: 3, until: '11:00 PM', tone: 'warn' as const },
  { id: 's3', room: 'Discussion Room 1', seats: 8, free: 0, until: '10:00 PM', tone: 'bad' as const },
  { id: 's4', room: 'Library Annexe', seats: 60, free: 27, until: '12:00 AM', tone: 'good' as const },
];

export const ROOMMATES = [
  { id: 'r1', name: 'Arjun Menon', year: '2nd Year', course: 'B.Tech ECE', initials: 'AM', tone: 'plum' as const },
  { id: 'r2', name: 'Karthik Iyer', year: '2nd Year', course: 'B.Tech CSE', initials: 'KI', tone: 'teal' as const },
];

export const ROOM_ASSETS = [
  { id: 'a1', label: 'Study Table', count: 3, ok: true },
  { id: 'a2', label: 'Bed & Mattress', count: 3, ok: true },
  { id: 'a3', label: 'Wardrobe', count: 3, ok: true },
  { id: 'a4', label: 'Ceiling Fan', count: 2, ok: false },
  { id: 'a5', label: 'Tube Light', count: 2, ok: true },
  { id: 'a6', label: 'Wi-Fi Point', count: 1, ok: true },
];

export const COMPLAINT_CATEGORIES = [
  { id: 'electrical', label: 'Electrical', icon: 'zap' as const, tone: 'warn' as const },
  { id: 'plumbing', label: 'Plumbing', icon: 'droplet' as const, tone: 'sky' as const },
  { id: 'cleaning', label: 'Cleaning', icon: 'broom' as const, tone: 'teal' as const },
  { id: 'internet', label: 'Internet', icon: 'wifi' as const, tone: 'plum' as const },
  { id: 'furniture', label: 'Furniture', icon: 'bed' as const, tone: 'amber' as const },
  { id: 'mess', label: 'Mess / Food', icon: 'food' as const, tone: 'bad' as const },
  { id: 'security', label: 'Security', icon: 'shield' as const, tone: 'brand' as const },
  { id: 'other', label: 'Other', icon: 'dots' as const, tone: 'slate' as const },
];

export const PASS_TYPES = [
  { id: 'home', label: 'Home Visit', icon: 'home' as const, tone: 'brand' as const, hint: 'Overnight · needs guardian OK' },
  { id: 'local', label: 'Local Outing', icon: 'bus' as const, tone: 'teal' as const, hint: 'Same-day return' },
  { id: 'medical', label: 'Medical', icon: 'shield' as const, tone: 'bad' as const, hint: 'Priority approval' },
  { id: 'academic', label: 'Academic', icon: 'book' as const, tone: 'plum' as const, hint: 'Workshop, exam, lab' },
];

export const PAY_METHODS = [
  { id: 'upi', label: 'UPI', sub: 'GPay · PhonePe · Paytm', emoji: '⚡', badge: 'Instant' },
  { id: 'card', label: 'Card', sub: 'Visa · Mastercard · RuPay', emoji: '💳', badge: '' },
  { id: 'net', label: 'Net Banking', sub: 'All major banks', emoji: '🏦', badge: '' },
  { id: 'wallet', label: 'Campus Wallet', sub: 'Balance ₹1,240', emoji: '👛', badge: 'Low' },
];

export function rupees(n: number): string {
  return '₹' + n.toLocaleString('en-IN');
}
