import { SLOT_MAP, THEORY_TIMINGS, LAB_TIMINGS } from './constants.js';

export const parseTimetable = (text) => {
  try {
    const entries = [];
    const lines = text.split('\n').map(l => l.trim()).filter(l => l);
    
    let currentEntry = {};
    let captureNextLineAsSlot = false;

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];

      // Detect start of new entry
      // Heuristic: Line is digits only, and next line contains "General (Semester)"
      if (/^\d+$/.test(line) && lines[i+1]?.includes('General (Semester)')) {
          currentEntry = {}; 
      }

      // Extract Course Code & Name
      // Regex: Start with 3-4 caps, 3-4 digits, optional suffix, space, hyphen, space, rest is name
      const courseMatch = line.match(/^([A-Z]{3,4}\d{3,4}[A-Z0-9]*)\s+-\s+(.+)$/);
      if (courseMatch) {
          currentEntry.code = courseMatch[1];
          currentEntry.name = courseMatch[2];
      }

      // Extract Slot
      // Look for Registration ID starting with VL20...
      if (line.startsWith('VL20')) {
          captureNextLineAsSlot = true;
          continue;
      }

      if (captureNextLineAsSlot) {
          const slotClean = line.replace(/-$/, '').trim(); 
          
          if (currentEntry.code && slotClean) {
              const slots = slotClean.split('+');
              slots.forEach(s => {
                  entries.push({
                      code: currentEntry.code,
                      name: currentEntry.name,
                      slot: s.trim()
                  });
              });
          }
          captureNextLineAsSlot = false;
      }
    }

    return processSchedule(entries);
  } catch (err) {
    console.error(err);
    throw new Error("Could not parse text. Ensure you pasted the full table content.");
  }
};

const processSchedule = (entries) => {
  const schedule = {
      Monday: [], Tuesday: [], Wednesday: [], Thursday: [], Friday: []
  };

  entries.forEach(entry => {
      const occurrences = SLOT_MAP[entry.slot]; // Now returns an Array or undefined
      
      if (occurrences) {
          occurrences.forEach(occ => {
              const isLab = /^L\d+$/.test(entry.slot);
              const timeString = isLab 
                  ? LAB_TIMINGS[occ.timeIndex] 
                  : THEORY_TIMINGS[occ.timeIndex];

              if (schedule[occ.day]) {
                  schedule[occ.day].push({
                      ...entry,
                      timeIndex: occ.timeIndex,
                      time: timeString || "Unknown Time",
                      isLab
                  });
              }
          });
      }
  });

  // Sort by time within each day
  Object.keys(schedule).forEach(day => {
      schedule[day].sort((a, b) => a.timeIndex - b.timeIndex);
  });

  return schedule;
};
