import fs from "fs/promises";
import path from "path";

const filePath = path.join(process.cwd(), "lib", "data.json");

// ডাটা ফাইল থেকে ইউজারদের রিড করার ফাংশন
const readUsers = async () => {
  try {
    const data = await fs.readFile(filePath, "utf-8");
    const parsedData = JSON.parse(data);
    return parsedData.users || [];
  } catch (error) {
    // যদি ফাইল না পাওয়া যায় বা এরর হয়, খালি অ্যারে রিটার্ন করুন
    return [];
  }
};

// ডাটা ফাইলে ইউজারদের সেভ করার ফাংশন
const writeUsers = async (users: any[]) => {
  try {
    await fs.writeFile(filePath, JSON.stringify({ users }, null, 2));
  } catch (error) {
    console.error("Failed to write users to file", error);
  }
};

export const findUserByEmail = async (email: string) => {
  const users = await readUsers();
  console.log(`>>> Searching for ${email}. DB has ${users.length} users.`);
  return users.find((user) => user.email === email);
};

export const createUser = async (
  email: string,
  password: string,
  name: string,
) => {
  const users = await readUsers();

  const existingUser = users.find((user) => user.email === email);
  if (existingUser) {
    throw new Error("User already exists");
  }

  const newUser = {
    id: crypto.randomUUID(),
    name,
    email,
    password,
    role: "user",
    image: null,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  users.push(newUser);
  await writeUsers(users); // নতুন ইউজার ফাইলে সেভ করা হচ্ছে

  console.log(">>> New User Added. Total Users:", users.length);
  return newUser;
};
