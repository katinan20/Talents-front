import {User} from "../../business/dto/user";

export const users: User[] = [
  { username: 'muser1', password: 'mpassword1', isBlocked: false },
  { username: 'muser2', password: 'mpassword2', isBlocked: false },
  { username: 'muser3', password: 'mpassword3', isBlocked: true },
];

export const authenticate = (username: string, password: string): { success: boolean; message?: string; user?: User } => {
  const user = users.find(u => u.username === username && u.password === password);

  if (!user) {
    return { success: false, message: 'Informations de connexion invalides' };
  }

  if (user.isBlocked) {
    return { success: false, message: 'Ce compte a été bloqué.' };
  }

  return { success: true, user };
};
