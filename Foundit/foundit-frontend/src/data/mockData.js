// Demo data used until the backend is ready.
// Every field here is what the frontend expects the API to send back.

export const CATEGORIES = [
  { id: "electronics", name: "Electronics", icon: "headphones" },
  { id: "cards", name: "Cards and IDs", icon: "idCard" },
  { id: "bags", name: "Bags", icon: "backpack" },
  { id: "keys", name: "Keys", icon: "key" },
  { id: "bottles", name: "Bottles", icon: "bottle" },
  { id: "study", name: "Study tools", icon: "calculator" },
  { id: "other", name: "Other", icon: "umbrella" },
];

export const LOCATIONS = [
  "Main Library, 2nd floor",
  "Central Cafeteria",
  "Sports Hall",
  "Lecture Hall 2",
  "Lecture Hall 5",
  "Building B, Class 1",
  "Building C, Lab 3",
  "Parking, Gate 2",
  "Main gate",
];

// tint = pastel card background, tone = icon color
export const ITEMS = [
  {
    id: "IT-2041", title: "AirPods Pro case", type: "found", category: "electronics", icon: "headphones",
    tint: "#ECEEFE", tone: "#4A5BE0", location: "Main Library, 2nd floor",
    date: "2026-11-24T10:40", dateLabel: "Today, 10:40 AM",
    description: "White charging case with a small scratch on the lid. Found on a desk near the window in the quiet study area. The earbuds are inside.",
    reporterId: "u-nour", status: "open",
    question: "What sticker is on the back of the case?", answer: "A small yellow star sticker",
  },
  {
    id: "IT-2040", title: "Student ID card", type: "lost", category: "cards", icon: "idCard",
    tint: "#FDF0E1", tone: "#C77A22", location: "Central Cafeteria",
    date: "2026-11-23T14:35", dateLabel: "Yesterday, 2:35 PM", private: true,
    description: "University ID card in a black holder. Lost around lunch time.",
    reporterId: "u-hana", status: "open",
  },
  {
    id: "IT-2038", title: "AirPods Pro case", type: "lost", category: "electronics", icon: "headphones",
    tint: "#ECEEFE", tone: "#4A5BE0", location: "Main Library, 2nd floor",
    date: "2026-11-23T14:00", dateLabel: "Nov 23, 2:00 PM",
    description: "White charging case in a clear cover. I think I left it on a desk near the window in the quiet study area.",
    reporterId: "u-mariam", status: "matched",
  },
  {
    id: "IT-2035", title: "Blue water bottle", type: "found", category: "bottles", icon: "bottle",
    tint: "#E3F3FA", tone: "#2B8DB8", location: "Sports Hall",
    date: "2026-11-21T18:00", dateLabel: "Nov 21, 6:00 PM",
    description: "Metal water bottle, light blue with a white lid. Left on the benches after practice.",
    reporterId: "u-ali", status: "open",
    question: "What is written on the bottom of the bottle?", answer: "Initials Y.K.",
  },
  {
    id: "IT-2033", title: "Dell laptop charger", type: "found", category: "electronics", icon: "plug",
    tint: "#E8F5EE", tone: "#1F9461", location: "Building C, Lab 3",
    date: "2026-11-20T13:10", dateLabel: "Nov 20, 1:10 PM",
    description: "65W Dell charger with a round tip. Still plugged in under desk 12.",
    reporterId: "u-ali", status: "open",
    question: "What colour is the tape on the cable?", answer: "Red tape near the plug",
  },
  {
    id: "IT-2031", title: "Black backpack", type: "found", category: "bags", icon: "backpack",
    tint: "#EEEBF8", tone: "#6B57C9", location: "Lecture Hall 2",
    date: "2026-11-19T09:20", dateLabel: "Nov 19, 9:20 AM",
    description: "Black backpack with a laptop sleeve. Found under the back row of seats.",
    reporterId: "u-youssef", status: "open",
    question: "What is in the front pocket?", answer: "A blue notebook and earphones",
  },
  {
    id: "IT-2030", title: "Car keys, red keychain", type: "lost", category: "keys", icon: "key",
    tint: "#FCECEB", tone: "#C8433E", location: "Parking, Gate 2",
    date: "2026-11-19T16:45", dateLabel: "Nov 19, 4:45 PM",
    description: "Toyota key with a red leather keychain.",
    reporterId: "u-salma", status: "open",
  },
  {
    id: "IT-2028", title: "Navy umbrella", type: "found", category: "other", icon: "umbrella",
    tint: "#E7EDF5", tone: "#46699B", location: "Main gate",
    date: "2026-11-18T08:05", dateLabel: "Nov 18, 8:05 AM",
    description: "Folding navy umbrella with a wooden handle.",
    reporterId: "u-ali", status: "open",
    question: "What brand is printed on the strap?", answer: "Totes",
  },
  {
    id: "IT-2026", title: "Casio fx-991ES calculator", type: "lost", category: "study", icon: "calculator",
    tint: "#EFEFF4", tone: "#5A6075", location: "Lecture Hall 5",
    date: "2026-11-17T11:10", dateLabel: "Nov 17, 11:10 AM",
    description: "Grey Casio calculator with my name scratched on the back cover.",
    reporterId: "u-youssef", status: "open",
  },
  {
    id: "IT-2022", title: "Wireless mouse", type: "found", category: "electronics", icon: "mouse",
    tint: "#ECEEFE", tone: "#4A5BE0", location: "Building B, Class 1",
    date: "2026-11-13T21:30", dateLabel: "Nov 13, 9:30 PM",
    description: "Small grey Logitech mouse, no USB receiver.",
    reporterId: "u-nour", status: "open",
    question: "What is stuck under the mouse?", answer: "A small cat sticker",
  },
  {
    id: "IT-2017", title: "Student ID card", type: "lost", category: "cards", icon: "idCard",
    tint: "#FDF0E1", tone: "#C77A22", location: "Lecture Hall 5",
    date: "2026-11-19T12:00", dateLabel: "Nov 19, 12:00 PM", private: true,
    description: "My student ID, lost between lectures.",
    reporterId: "u-mariam", status: "returned",
  },
  {
    id: "IT-2012", title: "Green water bottle", type: "found", category: "bottles", icon: "bottle",
    tint: "#E8F5EE", tone: "#1F9461", location: "Sports Hall",
    date: "2026-11-21T17:00", dateLabel: "Nov 21, 5:00 PM",
    description: "Green plastic bottle with a gym sticker.",
    reporterId: "u-mariam", status: "returned",
  },
  {
    id: "IT-2009", title: "Black notebook", type: "found", category: "study", icon: "notebook",
    tint: "#EFEFF4", tone: "#5A6075", location: "Main Library, 2nd floor",
    date: "2026-11-12T15:00", dateLabel: "Nov 12, 3:00 PM",
    description: "A5 black notebook with lecture notes.",
    reporterId: "u-mariam", status: "returned",
  },
];

export const USERS = {
  "u-mariam": { id: "u-mariam", name: "Mariam Saleh", short: "Mariam S.", initials: "MS", email: "mariam.s@university.edu", major: "Computer Science", year: "2nd year", role: "student", returned: 2 },
  "u-nour": { id: "u-nour", name: "Nour Ahmed", short: "Nour A.", initials: "NA", email: "nour.a@university.edu", major: "Pharmacy", year: "2nd year", role: "student", returned: 3 },
  "u-youssef": { id: "u-youssef", name: "Youssef Hany", short: "Youssef H.", initials: "YH", email: "youssef.h@university.edu", major: "Engineering", year: "3rd year", role: "student", returned: 1 },
  "u-ali": { id: "u-ali", name: "Ali Mahmoud", short: "Ali M.", initials: "AM", email: "ali.m@university.edu", major: "Business", year: "1st year", role: "student", returned: 4 },
  "u-hana": { id: "u-hana", name: "Hana Mostafa", short: "Hana M.", initials: "HM", email: "hana.m@university.edu", major: "Medicine", year: "4th year", role: "student", returned: 0 },
  "u-salma": { id: "u-salma", name: "Salma Rady", short: "Salma R.", initials: "SR", email: "salma.r@university.edu", major: "Law", year: "2nd year", role: "student", returned: 1 },
  "u-omar": { id: "u-omar", name: "Omar Khaled", short: "Omar K.", initials: "OK", email: "omar.k@university.edu", major: "Engineering", year: "1st year", role: "student", returned: 0 },
  "u-admin": { id: "u-admin", name: "Amal Diab", short: "Amal D.", initials: "AD", email: "admin@university.edu", major: "Student Affairs", year: "", role: "admin" },
};

// status: pending → approved → returned (or rejected)
export const CLAIMS = [
  {
    id: "CL-1082", itemId: "IT-2041", userId: "u-mariam", status: "pending",
    answer: "A small yellow star sticker",
    extra: "The right earbud has a slightly worn tip. My name is engraved inside the lid: “Mariam”.",
    proof: true, submitted: "Submitted 25 min ago", date: "2026-11-23",
  },
  {
    id: "CL-1084", itemId: "IT-2031", userId: "u-omar", status: "pending",
    answer: "A blue notebook and my earphones", extra: "", proof: false,
    submitted: "Submitted 1 h ago", date: "2026-11-24",
  },
  {
    id: "CL-1079", itemId: "IT-2033", userId: "u-youssef", status: "approved",
    answer: "Red tape near the plug", extra: "", proof: true,
    submitted: "Approved today, 9:40 AM", date: "2026-11-24", shelf: "Shelf B-12",
  },
  {
    id: "CL-1076", itemId: "IT-2028", userId: "u-salma", status: "approved",
    answer: "Totes", extra: "", proof: false,
    submitted: "Approved yesterday, 3:15 PM", date: "2026-11-23", shelf: "Shelf A-04",
  },
];

export const NOTIFICATIONS = [
  { id: "n1", userId: "u-mariam", kind: "claim", title: "Your claim is being reviewed", text: "Your answers have been sent to Student Affairs. We’ll be in touch soon.", time: "10 minutes ago", group: "Today", unread: true, link: "/account?tab=claims" },
  { id: "n2", userId: "u-mariam", kind: "match", title: "A possible match for your AirPods", text: "An AirPods Pro case was found at the Main Library, 2nd floor.", time: "25 minutes ago", group: "Today", unread: true, link: "/items/IT-2041" },
  { id: "n3", userId: "u-mariam", kind: "report", title: "Your lost report is live", text: "AirPods Pro case is now visible to all students.", time: "1 hour ago", group: "Today", unread: true, link: "/items/IT-2038" },
  { id: "n4", userId: "u-mariam", kind: "returned", title: "Your water bottle is back with its owner", text: "Thanks for helping another student. This report is now marked as returned.", time: "Yesterday, 3:20 PM", group: "Earlier", unread: false, link: "/account" },
  { id: "n5", userId: "u-mariam", kind: "welcome", title: "Welcome to FoundIt", text: "A little kindness goes a long way. Start by browsing items or posting a report.", time: "Nov 19, 2026", group: "Earlier", unread: false, link: "/browse" },
];

export const ADMIN_STATS = {
  totalReports: 248, newThisWeek: 18, returnedThisSemester: 128, satisfaction: 94,
  places: [
    { name: "Library", count: 38 },
    { name: "Cafeteria", count: 26 },
    { name: "Lecture halls", count: 21 },
    { name: "Sports Hall", count: 15 },
  ],
};
