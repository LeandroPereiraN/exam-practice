import bcrypt from "bcrypt";
import { NotFoundError } from "../models/errors.ts";
import { Credencial, User } from "../types/User.ts";

const passwords: Credencial[] = [
  {
    id_usuario: 1,
    password_hash: '$2a$10$G4iIl0t4LHZiOXFUy56G.uhGIjMYIojUyLddrAH1MwBpOwwcnfr9W' // contraseña
  },
  {
    id_usuario: 2,
    password_hash: '$2a$10$G4iIl0t4LHZiOXFUy56G.uhGIjMYIojUyLddrAH1MwBpOwwcnfr9W' // contraseña
  },
  {
    id_usuario: 3,
    password_hash: '$2a$10$G4iIl0t4LHZiOXFUy56G.uhGIjMYIojUyLddrAH1MwBpOwwcnfr9W' // contraseña
  }
];

const users: Partial<User>[] = [
  {
    id_usuario: 1,
    username: 'admin',
    email: 'admin@example.com',
    activo: true,
    fecha_nacimiento: '1980-01-01',
    nombres: 'Admin',
    apellidos: 'Principal',
    edad: 45,
    sexo: 'M',
    roles: ['admin', 'user']
  },
  {
    id_usuario: 2,
    username: 'usuario1',
    email: 'user1@example.com',
    activo: true,
    fecha_nacimiento: '1995-05-10',
    nombres: 'Usuario',
    apellidos: 'Uno',
    edad: 30,
    sexo: 'F',
    roles: ['user']
  },
  {
    id_usuario: 3,
    username: 'usuario2',
    email: 'user2@example.com',
    activo: false,
    fecha_nacimiento: '2000-03-15',
    nombres: 'Usuario',
    apellidos: 'Dos',
    edad: 25,
    sexo: 'M',
    roles: ['guest']
  }
]
let usersCount = users.length;

class UserRepository {
  static async authenticate(username: string, password: string): Promise<User | null> {
    const user = users.find(u => u.username === username);
    if (!user) return null;

    const credencial = passwords.find(p => p.id_usuario === user.id_usuario);
    if (!credencial) return null;

    const isMatch = await bcrypt.compare(password, credencial.password_hash);
    if (!isMatch) return null;

    return user as User;
  }
  static getUsers = async () => {
    return users;
  }

  static getUserById = async (id_usuario: number) => {
    return users.find(user => user.id_usuario === id_usuario);
  }

  static getUsersByName = async (nombres: string) => {
    return users.filter(user => user.nombres?.toLowerCase().includes(nombres.toLowerCase()));
  }

  static getUserByUsername = async (username: string) => {
    return users.find(user => user.username === username);
  }

  static createUser = async (user: Omit<User, "id_usuario"> & { password: string }) => {
    usersCount++;

    const { password, ...userData } = user;

    const passwordHash = await bcrypt.hash(password, 10);

    const newUser: User = {
      id_usuario: usersCount,
      ...userData
    };

    users.push(newUser);

    passwords.push({
      id_usuario: newUser.id_usuario,
      password_hash: passwordHash
    });

    return newUser;
  }

  static updateUser = async (id_usuario: number, newUser: Partial<Omit<User, "id_usuario">>) => {
    const user = this.getUserById(id_usuario);
    if (user) {
      Object.assign(user, newUser);
      return user;
    }

    throw new NotFoundError();
  }

  static deleteUser = async (id_usuario: number) => {
    const userIndex = users.findIndex(user => user.id_usuario === id_usuario);
    if (userIndex !== -1) {
      users.splice(userIndex, 1);
      return true;
    }
    return false;
  }
}

export default UserRepository;