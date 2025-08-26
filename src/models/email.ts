export class Email {
  private email: string;
  constructor(email: string) {
    this.email = email;
  }

  getEmail() {
    return this.email;
  }

  setEmail(email: string) {
    if (this.validateEmail(email)) {
      this.email = email;
    }
    throw new Error("Invalid email");
  }

  private validateEmail(email: string) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }
}