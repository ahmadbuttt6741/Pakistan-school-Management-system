import fs from "fs";
import path from "path";

// Create data directory
const dataDir = path.join(process.cwd(), "data");
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

const dbPath = path.join(dataDir, "database.json");

console.log("🏫 Pakistan School Management System - Database Seeding");
console.log("=========================================================\n");

// Data arrays
const PAKISTANI_CITIES = ["Islamabad", "Lahore", "Karachi", "Peshawar", "Quetta", "Rawalpindi", "Faisalabad", "Multan", "Sialkot", "Gujranwala", "Hyderabad", "Abbottabad"];
const MALE_NAMES = ["Muhammad Ahmed", "Ali Hassan", "Usman Tariq", "Bilal Shahid", "Hamza Malik", "Zain Abbas", "Saad Iqbal", "Faisal Rehman", "Arslan Khan", "Waqas Ali", "Talha Mehmood", "Kamran Akmal", "Babar Azam", "Shaheen Afridi", "Rizwan Ahmed", "Fakhar Zaman", "Shadab Khan", "Haris Rauf", "Abdullah Shafique", "Mohammad Nawaz"];
const FEMALE_NAMES = ["Ayesha Siddiqui", "Fatima Zahra", "Maryam Nawaz", "Hira Khan", "Sana Javed", "Mehwish Hayat", "Aiman Khan", "Yumna Zaidi", "Sajal Ali", "Iqra Aziz", "Mahira Khan", "Saba Qamar", "Maya Ali", "Hania Aamir", "Zara Noor", "Kinza Hashmi", "Minal Khan", "Kubra Khan", "Syra Yousuf", "Ramsha Khan"];
const FATHER_NAMES = ["Muhammad Akbar", "Abdul Rashid", "Ghulam Mustafa", "Haji Abdul Karim", "Malik Riaz", "Chaudhry Aslam", "Sardar Iqbal", "Mian Shahbaz", "Khan Bahadur", "Syed Zahoor", "Muhammad Rafiq", "Abdul Hameed", "Sheikh Rashid", "Muhammad Ashraf", "Abdul Jabbar"];
const BLOOD_GROUPS = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];
const RELIGIONS = ["Islam", "Islam", "Islam", "Islam", "Islam", "Christianity", "Hinduism"];
const QUALIFICATIONS = ["M.Ed", "B.Ed", "M.A Education", "M.Sc", "M.Phil", "Ph.D", "M.A English", "M.A Urdu", "M.Sc Mathematics", "M.Sc Physics", "M.Sc Chemistry", "M.Sc Computer Science"];
const SPECIALIZATIONS = ["Mathematics", "English", "Urdu", "Islamiat", "Pakistan Studies", "Science", "Physics", "Chemistry", "Biology", "Computer Science"];
const CLASSES_DATA = [
  { name: "Class 1", section: "A" }, { name: "Class 1", section: "B" },
  { name: "Class 2", section: "A" }, { name: "Class 2", section: "B" },
  { name: "Class 3", section: "A" }, { name: "Class 3", section: "B" },
  { name: "Class 4", section: "A" }, { name: "Class 4", section: "B" },
  { name: "Class 5", section: "A" }, { name: "Class 5", section: "B" },
  { name: "Class 6", section: "A" }, { name: "Class 6", section: "B" },
  { name: "Class 7", section: "A" }, { name: "Class 7", section: "B" },
  { name: "Class 8", section: "A" }, { name: "Class 8", section: "B" },
  { name: "Class 9", section: "A" }, { name: "Class 9", section: "B" },
  { name: "Class 10", section: "A" }, { name: "Class 10", section: "B" },
];
const SUBJECTS_DATA = [
  { name: "Mathematics", urduName: "ریاضی", code: "MATH", totalMarks: 100, passingMarks: 33 },
  { name: "English", urduName: "انگریزی", code: "ENG", totalMarks: 100, passingMarks: 33 },
  { name: "Urdu", urduName: "اردو", code: "URD", totalMarks: 100, passingMarks: 33 },
  { name: "Islamiat", urduName: "اسلامیات", code: "ISL", totalMarks: 100, passingMarks: 33 },
  { name: "Pakistan Studies", urduName: "مطالعہ پاکستان", code: "PST", totalMarks: 100, passingMarks: 33 },
  { name: "General Science", urduName: "عام سائنس", code: "SCI", totalMarks: 100, passingMarks: 33 },
  { name: "Physics", urduName: "طبیعیات", code: "PHY", totalMarks: 100, passingMarks: 33 },
  { name: "Chemistry", urduName: "کیمیا", code: "CHM", totalMarks: 100, passingMarks: 33 },
  { name: "Biology", urduName: "حیاتیات", code: "BIO", totalMarks: 100, passingMarks: 33 },
  { name: "Computer Science", urduName: "کمپیوٹر سائنس", code: "CS", totalMarks: 100, passingMarks: 33 },
  { name: "Social Studies", urduName: "معاشرتی علوم", code: "SST", totalMarks: 100, passingMarks: 33 },
  { name: "Arabic", urduName: "عربی", code: "ARB", totalMarks: 100, passingMarks: 33 },
  { name: "Nazra Quran", urduName: "ناظرہ قرآن", code: "NQR", totalMarks: 50, passingMarks: 17 },
  { name: "Art & Drawing", urduName: "مصوری", code: "ART", totalMarks: 50, passingMarks: 17 },
];

function rand(min: number, max: number) { return Math.floor(Math.random() * (max - min + 1)) + min; }
function pick<T>(arr: T[]): T { return arr[Math.floor(Math.random() * arr.length)]; }
function genCNIC() { return `${rand(10000,99999)}-${rand(1000000,9999999)}-${rand(1,9)}`; }
function genPhone() { return `03${rand(0,4)}${rand(0,9)}-${rand(1000000,9999999)}`; }

// Initialize database
const db: any = {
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

// Create users
db.users = [
  { id: 1, username: "admin", password: "Admin@123", role: "admin", fullName: "System Administrator", isActive: true, createdAt: new Date().toISOString() },
  { id: 2, username: "teacher1", password: "Teacher@123", role: "teacher", fullName: "Muhammad Usman Khan", isActive: true, createdAt: new Date().toISOString() },
  { id: 3, username: "student1", password: "Student@123", role: "student", fullName: "Ahmed Ali Khan", isActive: true, createdAt: new Date().toISOString() },
  { id: 4, username: "parent1", password: "Parent@123", role: "parent", fullName: "Abdul Rashid Khan", isActive: true, createdAt: new Date().toISOString() },
];
console.log("✅ Created 4 users");

// Create classes
CLASSES_DATA.forEach((c, i) => {
  db.classes.push({
    id: i + 1,
    name: c.name,
    section: c.section,
    capacity: 50,
    teacherId: null,
    createdAt: new Date().toISOString(),
  });
});
console.log(`✅ Created ${CLASSES_DATA.length} classes`);

// Create teachers
const surnames = ["Khan", "Malik", "Shah", "Butt", "Chaudhry", "Rana", "Qureshi", "Syed", "Mughal", "Rajput"];
for (let i = 0; i < 30; i++) {
  const isMale = i < 15;
  const name = isMale ? pick(MALE_NAMES) : pick(FEMALE_NAMES);
  db.teachers.push({
    id: i + 1,
    employeeId: `EMP-${String(i + 1).padStart(4, "0")}`,
    fullName: name,
    fatherName: pick(FATHER_NAMES),
    gender: isMale ? "male" : "female",
    cnic: genCNIC(),
    phone: genPhone(),
    email: name.toLowerCase().replace(/ /g, ".") + "@school.edu.pk",
    city: pick(PAKISTANI_CITIES),
    qualification: pick(QUALIFICATIONS),
    specialization: pick(SPECIALIZATIONS),
    salary: rand(35000, 120000),
    joiningDate: `${rand(2015, 2024)}-${String(rand(1,12)).padStart(2,"0")}-${String(rand(1,28)).padStart(2,"0")}`,
    isActive: true,
    createdAt: new Date().toISOString(),
  });
}
// Assign teachers to classes
db.classes.forEach((c: any, i: number) => {
  c.teacherId = (i % 30) + 1;
});
console.log("✅ Created 30 teachers");

// Create subjects
SUBJECTS_DATA.forEach((s, i) => {
  db.subjects.push({
    id: i + 1,
    ...s,
    classId: rand(1, 20),
    teacherId: rand(1, 30),
    isActive: true,
  });
});
console.log(`✅ Created ${SUBJECTS_DATA.length} subjects`);

// Create 1000 students
console.log("\n📚 Creating 1000 students...");
for (let i = 0; i < 1000; i++) {
  const isMale = i % 2 === 0;
  const name = `${isMale ? pick(MALE_NAMES) : pick(FEMALE_NAMES)} ${pick(surnames)}`;
  const classIdx = (i % 20) + 1;
  const dobYear = rand(2008, 2018);
  
  db.students.push({
    id: i + 1,
    admissionNo: `ADM-${String(i + 1).padStart(5, "0")}`,
    rollNo: `${String(classIdx).padStart(2, "0")}-${String((i % 50) + 1).padStart(3, "0")}`,
    fullName: name,
    fatherName: pick(FATHER_NAMES),
    gender: isMale ? "male" : "female",
    dateOfBirth: `${dobYear}-${String(rand(1,12)).padStart(2,"0")}-${String(rand(1,28)).padStart(2,"0")}`,
    bformNo: genCNIC(),
    religion: pick(RELIGIONS),
    bloodGroup: pick(BLOOD_GROUPS),
    address: `House ${rand(1,999)}, Street ${rand(1,99)}, ${pick(PAKISTANI_CITIES)}`,
    city: pick(PAKISTANI_CITIES),
    phone: genPhone(),
    emergencyContact: genPhone(),
    classId: classIdx,
    admissionDate: `${rand(2020, 2025)}-${String(rand(1,4)).padStart(2,"0")}-${String(rand(1,28)).padStart(2,"0")}`,
    isActive: true,
    createdAt: new Date().toISOString(),
  });
  
  if ((i + 1) % 200 === 0) console.log(`   Created ${i + 1} students...`);
}
console.log("✅ Created 1000 students");

// Create attendance
console.log("\n📋 Creating attendance records...");
const statuses = ["present", "present", "present", "present", "absent", "late", "leave"];
let attendanceId = 1;
for (let d = 0; d < 7; d++) {
  const dt = new Date();
  dt.setDate(dt.getDate() - d);
  if (dt.getDay() === 0) continue;
  const dateStr = dt.toISOString().split("T")[0];
  
  // Random 200 students per day
  const shuffled = [...Array(1000).keys()].map(x => x + 1).sort(() => Math.random() - 0.5);
  const sampledStudents = shuffled.slice(0, 200);
  
  sampledStudents.forEach(sid => {
    const student = db.students.find((s: any) => s.id === sid);
    db.attendance.push({
      id: attendanceId++,
      studentId: sid,
      classId: student?.classId || 1,
      date: dateStr,
      status: pick(statuses),
      createdAt: new Date().toISOString(),
    });
  });
}
console.log(`✅ Created ${db.attendance.length} attendance records`);

// Create fees
console.log("\n💰 Creating fee records...");
const months = ["January", "February", "March", "April", "May", "June"];
const paymentMethods = ["cash", "easypaisa", "jazzcash", "bank_transfer"];
const feeStatuses = ["paid", "paid", "paid", "pending", "pending", "partial", "waived"];
for (let i = 0; i < 500; i++) {
  const sid = rand(1, 1000);
  const month = pick(months);
  const amount = pick([3000, 3500, 4000, 4500, 5000, 5500, 6000]);
  const discount = Math.random() < 0.1 ? pick([500, 1000, 1500]) : 0;
  const fine = Math.random() < 0.15 ? pick([200, 300, 500]) : 0;
  const status = pick(feeStatuses);
  const paid = status === "paid" ? amount - discount + fine : status === "partial" ? Math.round((amount - discount + fine) * 0.5) : 0;
  
  db.fees.push({
    id: i + 1,
    studentId: sid,
    receiptNo: `RCP-${String(i + 1).padStart(6, "0")}`,
    month,
    year: 2025,
    amount,
    discount,
    fine,
    paidAmount: paid,
    status,
    paymentMethod: status !== "pending" ? pick(paymentMethods) : null,
    paymentDate: status === "paid" ? `2025-${String(rand(1,6)).padStart(2,"0")}-${String(rand(1,28)).padStart(2,"0")}` : null,
    createdAt: new Date().toISOString(),
  });
}
console.log("✅ Created 500 fee records");

// Create exams and results
console.log("\n📝 Creating exams and results...");
const examTypes = ["monthly", "mid_term", "final", "quiz", "assignment"];
const examNames = ["First", "Second", "Third", "Mid", "Final"];
const examSuffixes = ["Term", "Monthly", "Assessment", "Quiz"];
let resultId = 1;

for (let i = 0; i < 20; i++) {
  const subj = pick(SUBJECTS_DATA);
  db.exams.push({
    id: i + 1,
    name: `${pick(examNames)} ${pick(examSuffixes)} - ${subj.name}`,
    examType: pick(examTypes),
    classId: rand(1, 20),
    subjectId: rand(1, 14),
    examDate: `2025-${String(rand(1,6)).padStart(2,"0")}-${String(rand(1,28)).padStart(2,"0")}`,
    totalMarks: pick([50, 75, 100]),
    status: pick(["draft", "published"]),
    createdAt: new Date().toISOString(),
  });
  
  // Add results for 30 students
  const shuffled = [...Array(1000).keys()].map(x => x + 1).sort(() => Math.random() - 0.5);
  const selectedStudents = shuffled.slice(0, 30);
  let rank = 1;
  
  selectedStudents.forEach(sid => {
    const marks = rand(20, 100);
    const grade = marks >= 90 ? "A+" : marks >= 80 ? "A" : marks >= 70 ? "B" : marks >= 60 ? "C" : marks >= 50 ? "D" : "F";
    db.examResults.push({
      id: resultId++,
      examId: i + 1,
      studentId: sid,
      obtainedMarks: marks,
      grade,
      rank: rank++,
      createdAt: new Date().toISOString(),
    });
  });
}
console.log("✅ Created 20 exams with results");

// Create announcements
db.announcements = [
  { id: 1, title: "Summer Vacation 2025", content: "School will remain closed from July 1 to August 14, 2025 for summer vacations.", target: "all", isActive: true, createdBy: 1, createdAt: new Date().toISOString() },
  { id: 2, title: "Annual Sports Day", content: "Annual Sports Day will be held on June 15, 2025. All students must participate.", target: "all", isActive: true, createdBy: 1, createdAt: new Date().toISOString() },
  { id: 3, title: "Fee Submission Deadline", content: "Last date for fee submission for June 2025 is June 10. Late fine: PKR 500.", target: "parents", isActive: true, createdBy: 1, createdAt: new Date().toISOString() },
  { id: 4, title: "Parent-Teacher Meeting", content: "PTM on June 20, 2025 from 9 AM to 1 PM. All parents requested to attend.", target: "parents", isActive: true, createdBy: 1, createdAt: new Date().toISOString() },
  { id: 5, title: "Staff Meeting Notice", content: "Monthly staff meeting on June 5, 2025 at 2:00 PM in the conference hall.", target: "teachers", isActive: true, createdBy: 1, createdAt: new Date().toISOString() },
  { id: 6, title: "Mid-Term Exam Schedule", content: "Mid-term examinations commence from June 25, 2025.", target: "students", isActive: true, createdBy: 1, createdAt: new Date().toISOString() },
  { id: 7, title: "Independence Day Celebration", content: "Pakistan Independence Day celebrated on August 14 with flag hoisting.", target: "all", isActive: true, createdBy: 1, createdAt: new Date().toISOString() },
  { id: 8, title: "New Admissions Open", content: "Admissions for 2025-26 academic year are now open.", target: "all", isActive: true, createdBy: 1, createdAt: new Date().toISOString() },
];
console.log("✅ Created 8 announcements");

// Create settings
db.settings = [
  { id: 1, key: "school_name", value: "Pakistan Model School & College", updatedAt: new Date().toISOString() },
  { id: 2, key: "school_address", value: "Sector G-9/4, Islamabad, Pakistan", updatedAt: new Date().toISOString() },
  { id: 3, key: "school_phone", value: "051-2345678", updatedAt: new Date().toISOString() },
  { id: 4, key: "school_email", value: "info@pms.edu.pk", updatedAt: new Date().toISOString() },
  { id: 5, key: "academic_year", value: "2025-2026", updatedAt: new Date().toISOString() },
  { id: 6, key: "sms_notifications", value: "true", updatedAt: new Date().toISOString() },
  { id: 7, key: "whatsapp_notifications", value: "true", updatedAt: new Date().toISOString() },
  { id: 8, key: "board", value: "FBISE", updatedAt: new Date().toISOString() },
];
console.log("✅ Created settings");

// Save database
fs.writeFileSync(dbPath, JSON.stringify(db, null, 2));

console.log("\n=========================================================");
console.log("🎉 DATABASE SEEDING COMPLETE!");
console.log("=========================================================");
console.log("\n📊 Summary:");
console.log("   • 4 Users (admin, teacher, student, parent)");
console.log("   • 20 Classes");
console.log("   • 30 Teachers");
console.log("   • 1000 Students");
console.log("   • 14 Subjects with Urdu names");
console.log("   • Attendance records");
console.log("   • 500 Fee records");
console.log("   • 20 Exams with results");
console.log("   • 8 Announcements");
console.log("\n🔐 Login Credentials:");
console.log("   Admin:   admin / Admin@123");
console.log("   Teacher: teacher1 / Teacher@123");
console.log("   Student: student1 / Student@123");
console.log("   Parent:  parent1 / Parent@123");
console.log("\n🚀 Run 'npm run dev' to start the application!");
console.log("=========================================================\n");
