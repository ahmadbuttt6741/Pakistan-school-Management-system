import fs from "fs";
import path from "path";

// Simple JSON-based database
const dataDir = path.join(process.cwd(), "data");
const dbPath = path.join(dataDir, "database.json");

export interface Database {
  users: any[];
  classes: any[];
  students: any[];
  teachers: any[];
  subjects: any[];
  attendance: any[];
  fees: any[];
  exams: any[];
  examResults: any[];
  announcements: any[];
  apiKeys: any[];
  settings: any[];
}

const defaultDb: Database = {
  users: [],
  classes: [],
  students: [],
  teachers: [],
  subjects: [],
  attendance: [],
  fees: [],
  exams: [],
  examResults: [],
  announcements: [],
  apiKeys: [],
  settings: [],
};

// Ensure data directory exists
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

// Load database
export function loadDb(): Database {
  try {
    if (fs.existsSync(dbPath)) {
      const data = fs.readFileSync(dbPath, "utf-8");
      return JSON.parse(data);
    }
  } catch (e) {
    console.error("Error loading database:", e);
  }
  return { ...defaultDb };
}

// Save database
export function saveDb(data: Database): void {
  fs.writeFileSync(dbPath, JSON.stringify(data, null, 2));
}

// Get next ID for a table
export function getNextId(items: any[]): number {
  if (items.length === 0) return 1;
  return Math.max(...items.map(item => item.id || 0)) + 1;
}
