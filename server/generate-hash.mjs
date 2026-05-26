import crypto from "crypto";

const users = [
  { email: "pam@dm.com", name: "Pam", password: "password" },
  { email: "jim@dm.com", name: "Jim", password: "password" },
];

for (const user of users) {
  const salt = crypto.randomBytes(8).toString("hex");      // 16 hex chars
  const hash = crypto.scryptSync(user.password, salt, 32).toString("hex");
  console.log(`  ('${user.email}', '${user.name}', '${hash}', '${salt}'),`);
}