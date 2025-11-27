export const THEORY_TIMINGS = {
  1: "08:00 AM - 08:50 AM",
  2: "09:00 AM - 09:50 AM",
  3: "10:00 AM - 10:50 AM",
  4: "11:00 AM - 11:50 AM",
  5: "12:00 PM - 12:50 PM",
  6: "01:00 PM - 01:50 PM",
  7: "02:00 PM - 02:50 PM",
  8: "03:00 PM - 03:50 PM",
  9: "04:00 PM - 04:50 PM",
  10: "05:00 PM - 05:50 PM",
  11: "06:00 PM - 06:50 PM",
  12: "07:01 PM - 07:50 PM"
};

export const LAB_TIMINGS = {
  1: "08:00 AM - 08:50 AM",
  2: "08:51 AM - 09:40 AM",
  3: "09:51 AM - 10:40 AM",
  4: "10:41 AM - 11:30 AM",
  5: "11:40 AM - 12:30 PM",
  6: "12:31 PM - 01:20 PM",
  7: "02:00 PM - 02:50 PM",
  8: "02:51 PM - 03:40 PM",
  9: "03:51 PM - 04:40 PM",
  10: "04:41 PM - 05:30 PM",
  11: "05:40 PM - 06:30 PM",
  12: "06:31 PM - 07:20 PM"
};

// Map slots to an ARRAY of occurrences (e.g., A1 happens Mon & Wed)
export const SLOT_MAP = {};

const defineSlots = (day, slots) => {
  slots.forEach((slotGroup, index) => {
    const timeIndex = index + 1; 
    const slotKeys = slotGroup.split('/'); 
    slotKeys.forEach(key => {
      if (!key) return;
      if (!SLOT_MAP[key]) SLOT_MAP[key] = []; // Initialize array if new
      SLOT_MAP[key].push({ day, timeIndex }); // Push occurrence
    });
  });
};

// --- GRID DEFINITIONS (Based on provided matrix) ---

// MONDAY
defineSlots("Monday", [
  "A1/L1", "F1/L2", "D1/L3", "TB1/L4", "TG1/L5", 
  "L6", 
  "A2/L31", "F2/L32", "D2/L33", "TB2/L34", "TG2/L35", 
  "L36/V3"
]);

// TUESDAY
defineSlots("Tuesday", [
  "B1/L7", "G1/L8", "E1/L9", "TC1/L10", "TAA1/L11", 
  "L12", 
  "B2/L37", "G2/L38", "E2/L39", "TC2/L40", "TAA2/L41", 
  "L42/V4"
]);

// WEDNESDAY
defineSlots("Wednesday", [
  "C1/L13", "A1/L14", "F1/L15", "V1/L16", "V2/L17", 
  "L18", 
  "C2/L43", "A2/L44", "F2/L45", "TD2/L46", "TBB2/L47", 
  "L48/V5"
]);

// THURSDAY
defineSlots("Thursday", [
  "D1/L19", "B1/L20", "G1/L21", "TE1/L22", "TCC1/L23", 
  "L24", 
  "D2/L49", "B2/L50", "G2/L51", "TE2/L52", "TCC2/L53", 
  "L54/V6"
]);

// FRIDAY
defineSlots("Friday", [
  "E1/L25", "C1/L26", "TA1/L27", "TF1/L28", "TD1/L29", 
  "L30", 
  "E2/L55", "C2/L56", "TA2/L57", "TF2/L58", "TDD2/L59", 
  "L60/V7"
]);
