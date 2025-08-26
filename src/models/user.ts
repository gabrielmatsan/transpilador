import { Email } from "./email";

export class User {
  private name: string;
  private email: Email;
  private password: string;
  constructor(
    name: string,
    email: string,
    password: string,
  ) {
    this.name = name;
    this.email = new Email(email);
    this.password = password;
  }

  getName() {
    return this.name;
  }

  setUser(name: string, email: string, password: string) {
    this.name = name;
    this.email = new Email(email);
    this.password = password;
  }

  getEmail() {
    return this.email;
  }

  getPassword() {
    return this.password;
  }
}