import fs from 'fs';
import path from 'path';
import { User, UserData } from '../types';

const DB_PATH = path.join(__dirname, '../../data');
const USERS_FILE = path.join(DB_PATH, 'users.json');
const USER_DATA_FILE = path.join(DB_PATH, 'userData.json');

if (!fs.existsSync(DB_PATH)) {
  fs.mkdirSync(DB_PATH, { recursive: true });
}

if (!fs.existsSync(USERS_FILE)) {
  fs.writeFileSync(USERS_FILE, JSON.stringify([], null, 2));
}

if (!fs.existsSync(USER_DATA_FILE)) {
  fs.writeFileSync(USER_DATA_FILE, JSON.stringify([], null, 2));
}

export class Database {
  static getUsers(): User[] {
    const data = fs.readFileSync(USERS_FILE, 'utf-8');
    return JSON.parse(data);
  }

  static saveUsers(users: User[]): void {
    fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2));
  }

  static getUserData(): UserData[] {
    const data = fs.readFileSync(USER_DATA_FILE, 'utf-8');
    return JSON.parse(data);
  }

  static saveUserData(userData: UserData[]): void {
    fs.writeFileSync(USER_DATA_FILE, JSON.stringify(userData, null, 2));
  }

  static findUserByEmail(email: string): User | undefined {
    const users = this.getUsers();
    return users.find(user => user.email.toLowerCase() === email.toLowerCase());
  }

  static findUserById(id: string): User | undefined {
    const users = this.getUsers();
    return users.find(user => user.id === id);
  }

  static addUser(user: User): void {
    const users = this.getUsers();
    users.push(user);
    this.saveUsers(users);
  }

  static addUserData(data: UserData): void {
    const userData = this.getUserData();
    userData.push(data);
    this.saveUserData(userData);
  }
}
