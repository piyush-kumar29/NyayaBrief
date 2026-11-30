import fs from "node:fs";
import path from "node:path";
import bcrypt from "bcryptjs";
import { connectToDatabase } from "@/lib/mongodb";
import { ROLE_TO_DB, ROLE_TO_UI, User } from "@/models/User";

const DATA_DIR = process.env.VERCEL
  ? path.join("/tmp", "nyayabrief-data")
  : path.join(process.cwd(), ".data");
const USERS_FILE = path.join(DATA_DIR, "users.json");

function buildSeedUsers() {
  const demoHash = bcrypt.hashSync("demo1234", 10);
  return [
    {
      id: "usr-lawyer-01",
      name: "Adv. Siddharth Kulkarni",
      email: "lawyer@court.in",
      role: "LAWYER",
      courtBench: "Tis Hazari Bar Chamber 412, Central Delhi",
      passwordHash: demoHash,
      createdAt: "2026-11-01T09:00:00+05:30",
    },
    {
      id: "usr-official-01",
      name: "Ms. Vasundhara Nair, DJS",
      email: "official@court.in",
      role: "COURT_OFFICIAL",
      courtBench: "Patiala House Courts, JMFC (NI Act)-02",
      passwordHash: demoHash,
      createdAt: "2026-11-01T09:00:00+05:30",
    },
    {
      id: "usr-admin-01",
      name: "Sh. Rajeshwar Verma (Registrar)",
      email: "admin@court.in",
      role: "ADMIN",
      courtBench: "District Judiciary Central Registry",
      passwordHash: demoHash,
      createdAt: "2026-11-01T09:00:00+05:30",
    },
  ];
}

function readLocalUsers() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(USERS_FILE)) {
    const seed = buildSeedUsers();
    fs.writeFileSync(USERS_FILE, JSON.stringify(seed, null, 2), "utf8");
    return seed;
  }
  try {
    const raw = fs.readFileSync(USERS_FILE, "utf8");
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed;
    }
  } catch {
    // Re-seed if corrupted
  }
  const seed = buildSeedUsers();
  fs.writeFileSync(USERS_FILE, JSON.stringify(seed, null, 2), "utf8");
  return seed;
}

function writeLocalUsers(users) {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2), "utf8");
}

/**
 * @param {any} u
 */
function toSafeUser(u) {
  const rawRole = u.role || "LAWYER";
  return {
    id: String(u._id || u.id),
    name: u.name,
    email: u.email,
    role: ROLE_TO_UI[rawRole] || rawRole,
    dbRole: ROLE_TO_DB[rawRole] || "LAWYER",
    courtBench: u.courtBench || "District Court Chamber",
  };
}

async function ensureMongoUsersSeeded() {
  const count = await User.countDocuments();
  if (count > 0) return;

  const seed = buildSeedUsers().map((u) => ({
    name: u.name,
    email: u.email,
    passwordHash: u.passwordHash,
    role: u.role,
    courtBench: u.courtBench,
  }));

  await User.insertMany(seed, { ordered: false }).catch(() => {});
}

/**
 * @param {string} email
 * @param {string} password
 */
export async function authenticateUser(email, password) {
  const normalized = email.trim().toLowerCase();
  const conn = await connectToDatabase();

  if (conn) {
    await ensureMongoUsersSeeded();
    const found = await User.findOne({ email: normalized }).lean();
    if (!found) return null;

    const valid = await bcrypt.compare(password, found.passwordHash);
    if (!valid) return null;
    return toSafeUser(found);
  }

  const users = readLocalUsers();
  const found = users.find((u) => u.email.toLowerCase() === normalized);
  if (!found) return null;

  const valid = await bcrypt.compare(password, found.passwordHash);
  if (!valid) return null;

  return toSafeUser(found);
}

/**
 * @param {{ name: string, email: string, password: string, role: string, courtBench?: string }} input
 */
export async function registerUser(input) {
  const normalized = input.email.trim().toLowerCase();
  const dbRole = ROLE_TO_DB[input.role] || "LAWYER";
  const passwordHash = await bcrypt.hash(input.password, 10);
  const courtBench = input.courtBench?.trim() || "District Court Chamber";

  const conn = await connectToDatabase();

  if (conn) {
    await ensureMongoUsersSeeded();
    const existing = await User.findOne({ email: normalized }).lean();
    if (existing) {
      return { error: "An account with this email is already registered." };
    }

    const created = await User.create({
      name: input.name.trim(),
      email: normalized,
      passwordHash,
      role: dbRole,
      courtBench,
    });
    return { user: toSafeUser(created.toObject()) };
  }

  const users = readLocalUsers();
  if (users.some((u) => u.email.toLowerCase() === normalized)) {
    return { error: "An account with this email is already registered." };
  }

  const newUser = {
    id: `usr-${Date.now().toString().slice(-6)}`,
    name: input.name.trim(),
    email: normalized,
    role: dbRole,
    courtBench,
    passwordHash,
    createdAt: new Date().toISOString(),
  };

  writeLocalUsers([newUser, ...users]);
  return { user: toSafeUser(newUser) };
}

export async function listSafeUsers() {
  const conn = await connectToDatabase();
  if (conn) {
    await ensureMongoUsersSeeded();
    const users = await User.find({}).sort({ createdAt: -1 }).lean();
    return users.map(toSafeUser);
  }

  return readLocalUsers().map(toSafeUser);
}
