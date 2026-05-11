import { User, Event, Club, Ticket, SavedEvent, UserClub, UserReview } from '../types';

class Database {
  private users: User[] = [];
  private events: Event[] = [];
  private clubs: Club[] = [];
  private tickets: Ticket[] = [];
  private savedEvents: SavedEvent[] = [];
  private userClubs: UserClub[] = [];
  private userReviews: UserReview[] = [];
  private initialized = false;

  async initialize(): Promise<void> {
    if (this.initialized) return;
    try {
      this.users = require('./users.json');
      this.events = require('./events.json');
      this.clubs = require('./clubs.json');
      this.tickets = require('./tickets.json');
      this.savedEvents = require('./saved_events.json');
      this.userClubs = require('./user_clubs.json');
      this.initialized = true;
      console.log('Database initialized');
    } catch (error) {
      console.error('Database init error:', error);
    }
  }

  // User operations
  getUsers(): User[] { return this.users; }
  getUserById(id: string): User | undefined { return this.users.find(u => u.id === id); }
  getUserByEmail(email: string): User | undefined { return this.users.find(u => u.email === email); }
  authenticateUser(email: string, password: string): User | undefined {
    const user = this.getUserByEmail(email);
    if (user && user.password === password) return user;
    return undefined;
  }
  updateUser(id: string, updates: Partial<User>): void {
    const i = this.users.findIndex(u => u.id === id);
    if (i !== -1) this.users[i] = { ...this.users[i], ...updates };
  }

  // Events
  getEvents(status?: string): Event[] {
    if (!status) return this.events;
    return this.events.filter(e => e.status === status);
  }
  getEventById(id: string): Event | undefined { return this.events.find(e => e.id === id); }
  addEvent(event: Event): void { this.events.push(event); }
  updateEvent(id: string, updates: Partial<Event>): void {
    const i = this.events.findIndex(e => e.id === id);
    if (i !== -1) this.events[i] = { ...this.events[i], ...updates };
  }
  deleteEvent(id: string): void { this.events = this.events.filter(e => e.id !== id); }

  // Clubs
  getClubs(status?: string): Club[] {
    if (!status) return this.clubs;
    return this.clubs.filter(c => c.status === status);
  }
  getClubById(id: string): Club | undefined { return this.clubs.find(c => c.id === id); }
  addClub(club: Club): void { this.clubs.push(club); }
  updateClub(id: string, updates: Partial<Club>): void {
    const i = this.clubs.findIndex(c => c.id === id);
    if (i !== -1) this.clubs[i] = { ...this.clubs[i], ...updates };
  }

  // Tickets
  getTicketsByUser(userId: string): Ticket[] { return this.tickets.filter(t => t.userId === userId); }
  addTicket(ticket: Ticket): void { this.tickets.push(ticket); }

  // Saved Events
  getSavedByUser(userId: string): SavedEvent[] { return this.savedEvents.filter(s => s.userId === userId); }
  addSaved(saved: SavedEvent): void { this.savedEvents.push(saved); }
  removeSaved(userId: string, eventId: string): void {
    this.savedEvents = this.savedEvents.filter(s => !(s.userId === userId && s.eventId === eventId));
  }

  // User Clubs
  getUserClubs(userId: string): UserClub[] { return this.userClubs.filter(u => u.userId === userId); }
  addUserClub(userClub: UserClub): void { this.userClubs.push(userClub); }
  removeUserClub(userId: string, clubId: string): void {
    this.userClubs = this.userClubs.filter(u => !(u.userId === userId && u.clubId === clubId));
  }

  getStats() {
    return {
      users: this.users.length,
      events: this.events.length,
      clubs: this.clubs.length,
      tickets: this.tickets.length,
      savedEvents: this.savedEvents.length,
      userClubs: this.userClubs.length,
    };
  }

  reset(): void {
    this.initialized = false;
  }
}

export const database = new Database();
export default database;