module.exports = [
"[externals]/next/dist/compiled/next-server/app-route-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-route-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/@opentelemetry/api [external] (next/dist/compiled/@opentelemetry/api, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/@opentelemetry/api", () => require("next/dist/compiled/@opentelemetry/api"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/fs [external] (fs, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("fs", () => require("fs"));

module.exports = mod;
}),
"[externals]/path [external] (path, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("path", () => require("path"));

module.exports = mod;
}),
"[project]/src/db/index.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "getNextId",
    ()=>getNextId,
    "loadDb",
    ()=>loadDb,
    "saveDb",
    ()=>saveDb
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$fs__$5b$external$5d$__$28$fs$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/fs [external] (fs, cjs)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/path [external] (path, cjs)");
;
;
// Simple JSON-based database
const dataDir = __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].join(process.cwd(), "data");
const dbPath = __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].join(dataDir, "database.json");
const defaultDb = {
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
    settings: []
};
// Ensure data directory exists
if (!__TURBOPACK__imported__module__$5b$externals$5d2f$fs__$5b$external$5d$__$28$fs$2c$__cjs$29$__["default"].existsSync(dataDir)) {
    __TURBOPACK__imported__module__$5b$externals$5d2f$fs__$5b$external$5d$__$28$fs$2c$__cjs$29$__["default"].mkdirSync(dataDir, {
        recursive: true
    });
}
function loadDb() {
    try {
        if (__TURBOPACK__imported__module__$5b$externals$5d2f$fs__$5b$external$5d$__$28$fs$2c$__cjs$29$__["default"].existsSync(dbPath)) {
            const data = __TURBOPACK__imported__module__$5b$externals$5d2f$fs__$5b$external$5d$__$28$fs$2c$__cjs$29$__["default"].readFileSync(dbPath, "utf-8");
            return JSON.parse(data);
        }
    } catch (e) {
        console.error("Error loading database:", e);
    }
    return {
        ...defaultDb
    };
}
function saveDb(data) {
    __TURBOPACK__imported__module__$5b$externals$5d2f$fs__$5b$external$5d$__$28$fs$2c$__cjs$29$__["default"].writeFileSync(dbPath, JSON.stringify(data, null, 2));
}
function getNextId(items) {
    if (items.length === 0) return 1;
    return Math.max(...items.map((item)=>item.id || 0)) + 1;
}
}),
"[project]/src/app/api/dashboard/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GET",
    ()=>GET,
    "dynamic",
    ()=>dynamic
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/db/index.ts [app-route] (ecmascript)");
;
;
const dynamic = "force-dynamic";
async function GET() {
    try {
        const db = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["loadDb"])();
        const activeStudents = db.students.filter((s)=>s.isActive);
        const activeTeachers = db.teachers.filter((t)=>t.isActive);
        // Today's attendance
        const today = new Date().toISOString().split("T")[0];
        const todayAttendance = db.attendance.filter((a)=>a.date === today);
        const attendanceByStatus = {};
        todayAttendance.forEach((a)=>{
            attendanceByStatus[a.status] = (attendanceByStatus[a.status] || 0) + 1;
        });
        const todayAttendanceArray = Object.entries(attendanceByStatus).map(([status, count])=>({
                status,
                count
            }));
        const totalToday = todayAttendance.length;
        const presentToday = attendanceByStatus["present"] || 0;
        const attendanceRate = totalToday > 0 ? Math.round(presentToday / totalToday * 100) : 92;
        // Weekly attendance
        const weekAgo = new Date();
        weekAgo.setDate(weekAgo.getDate() - 7);
        const weeklyData = db.attendance.filter((a)=>new Date(a.date) >= weekAgo);
        const weeklyMap = {};
        weeklyData.forEach((a)=>{
            if (!weeklyMap[a.date]) weeklyMap[a.date] = {};
            weeklyMap[a.date][a.status] = (weeklyMap[a.date][a.status] || 0) + 1;
        });
        const weeklyAttendance = Object.entries(weeklyMap).flatMap(([date, statuses])=>Object.entries(statuses).map(([status, count])=>({
                    date,
                    status,
                    count
                })));
        // Fee stats
        const feesByStatus = {};
        db.fees.forEach((f)=>{
            if (!feesByStatus[f.status]) feesByStatus[f.status] = {
                count: 0,
                total: 0,
                paid: 0
            };
            feesByStatus[f.status].count++;
            feesByStatus[f.status].total += f.amount || 0;
            feesByStatus[f.status].paid += f.paidAmount || 0;
        });
        const feeStats = Object.entries(feesByStatus).map(([status, data])=>({
                status,
                count: data.count,
                total: data.total,
                paid: data.paid
            }));
        const totalFees = feeStats.reduce((s, f)=>s + f.total, 0);
        const collectedFees = feeStats.reduce((s, f)=>s + f.paid, 0);
        // Recent announcements
        const recentAnnouncements = db.announcements.filter((a)=>a.isActive).sort((a, b)=>new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()).slice(0, 5);
        // Gender stats
        const genderMap = {};
        activeStudents.forEach((s)=>{
            genderMap[s.gender] = (genderMap[s.gender] || 0) + 1;
        });
        const genderStats = Object.entries(genderMap).map(([gender, count])=>({
                gender,
                count
            }));
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            stats: {
                totalStudents: activeStudents.length,
                totalTeachers: activeTeachers.length,
                totalClasses: db.classes.length,
                attendanceRate,
                totalFees,
                collectedFees
            },
            todayAttendance: todayAttendanceArray,
            weeklyAttendance,
            feeStats,
            recentAnnouncements,
            genderStats
        });
    } catch (err) {
        console.error("Dashboard error:", err);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: "Server error"
        }, {
            status: 500
        });
    }
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__10ffgen._.js.map