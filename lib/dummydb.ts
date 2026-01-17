const adminUser = {
  id: crypto.randomUUID(),
  name: "Admin User",
  email: "admin@example.com",
  password: "$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewY5GyWk5xJK3qW6", // পাসওয়ার্ড: 123456
  role: "admin",
};

export const users: any[] = [];

users.push(adminUser);

export const findUserByEmail = (email: string) => {
  return users.find((user) => user.email === email);
};

export const findUserById = (id: string) => {
  return users.find((user) => user.id === id);
};

export const createUser = async (
  email: string,
  password: string,
  name: string,
) => {
  const existingUser = findUserByEmail(email);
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
  return newUser;
};
