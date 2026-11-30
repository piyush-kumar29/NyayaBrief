import fs from "node:fs";
import path from "node:path";
import bcrypt from "bcryptjs";

const DATA_DIR = path.join(process.cwd(), ".data");
const USERS_FILE = path.join(DATA_DIR, "users.json");

function buildSeedUsers() {
  const demoHash = bcrypt.hashSync("demo1234", 10);
  return [
    {
      id: "usr-lawyer-01",
      name: "Adv. Siddharth Kulkarni",
      email: "lawyer@court.in",
      role: "Lawyer",
      courtBench: "Tis Hazari Bar Chamber 412, Central Delhi",
      passwordHash: demoHash,
      createdAt: "2026-11-01T09:00:00+05:30",
    },
    {
      id: "usr-official-01",
      name: "Ms. Vasundhara Nair, DJS",
      email: "official@court.in",
      role: "Court Official",
      courtBench: "Patiala House Courts, JMFC (NI Act)-02",
      passwordHash: demoHash,
      createdAt: "2026-11-01T09:00:00+05:30",
    },
    {
      id: "usr-admin-01",
      name: "Sh. Rajeshwar Verma (Registrar)",
      email: "admin@court.in",
      role: "Admin",
      courtBench: "District Judiciary Central Registry",
      passwordHash: demoHash,
      createdAt: "2026-11-01T09:00:00+05:30",
    },
  ];
}

function readUsers() {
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

function writeUsers(users) {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2), "utf8");
}

function toSafeUser(u) {
  return {
    id: u.id,
    name: u.name,
    email: u.email,
    role: u.role,
    courtBench: u.courtBench,
  };
}

export async function authenticateUser(email, password) {
  const normalized = email.trim().toLowerCase();
  const users = readUsers();
  const found = users.find((u) => u.email.toLowerCase() === normalized);
  if (!found) return null;

  const valid = await bcrypt.compare(password, found.passwordHash);
  if (!valid) return null;

  return toSafeUser(found);
}

export async function registerUser(input) {
  const normalized = input.email.trim().toLowerCase();
  const users = readUsers();
  if (users.some((u) => u.email.toLowerCase() === normalized)) {
    return { error: "An account with this email is already registered." };
  }

  const passwordHash = await bcrypt.hash(input.password, 10);
  const newUser = {
    id: `usr-${Date.now().toString().slice(-6)}`,
    name: input.name.trim(),
    email: normalized,
    role: input.role,
    courtBench: input.courtBench?.trim() || "District Court Chamber",
    passwordHash,
    createdAt: new Date().toISOString(),
  };

  writeUsers([newUser, ...users]);
  return { user: toSafeUser(newUser) };
}

export function listSafeUsers() {
  return readUsers().map(toSafeUser);
}
