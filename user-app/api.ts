import database from '../shared/database';
import { User, Event, Club, Ticket, SavedEvent, UserClub } from '../types';

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

class UserApi {
  private currentUser: User | null = null;
  private initialized = false;

  async init(): Promise<void> {
    if (this.initialized) return;
    await database.initialize();
    this.currentUser = database.getUserById('user_001');
    this.initialized = true;
  }

  getCurrentUser() {
    return this.currentUser;
  }

  async login(email: string, password: string): Promise<User | null> {
    await delay(100);
    const user = database.authenticateUser(email, password);
    this.currentUser = user || null;
    return user || null;
  }

  async logout(): Promise<void> {
    this.currentUser = null;
  }

  getEvents() {
    return database.getEvents('Published');
  }

  getEventById(id: string) {
    return database.getEventById(id);
  }

  getClubs() {
    return database.getClubs('Active');
  }

  getClubById(id: string) {
    return database.getClubById(id);
  }

  getTickets() {
    if (!this.currentUser) return [];
    return database.getTicketsByUser(this.currentUser.id);
  }

  getSavedEvents() {
    if (!this.currentUser) return [];
    return database.getSavedByUser(this.currentUser.id).map(s => ({
      ...s,
      ...database.getEventById(s.eventId),
    }));
  }

  getUserClubs() {
    if (!this.currentUser) return [];
    return database.getUserClubs(this.currentUser.id).map(uc => ({
      ...uc,
      ...database.getClubById(uc.clubId),
    }));
  }

  async saveEvent(eventId: string): Promise<void> {
    if (!this.currentUser) return;
    await delay(100);
    database.addSaved({
      id: `saved_${Date.now()}`,
      userId: this.currentUser.id,
      eventId,
      savedAt: new Date().toISOString(),
    });
  }

  async unsaveEvent(eventId: string): Promise<void> {
    if (!this.currentUser) return;
    await delay(100);
    database.removeSaved(this.currentUser.id, eventId);
  }

  async joinClub(clubId: string): Promise<void> {
    if (!this.currentUser) return;
    await delay(100);
    database.addUserClub({
      id: `uc_${Date.now()}`,
      userId: this.currentUser.id,
      clubId,
      role: 'Member',
      joinedAt: new Date().toISOString().split('T')[0],
    });
    const club = database.getClubById(clubId);
    if (club) {
      database.updateClub(clubId, { members: club.members + 1 });
    }
  }

  async leaveClub(clubId: string): Promise<void> {
    if (!this.currentUser) return;
    await delay(100);
    database.removeUserClub(this.currentUser.id, clubId);
    const club = database.getClubById(clubId);
    if (club) {
      database.updateClub(clubId, { members: Math.max(0, club.members - 1) });
    }
  }

  async purchaseTicket(eventId: string, seat: string, price: number): Promise<Ticket> {
    if (!this.currentUser) throw new Error('Not logged in');
    await delay(200);
    const ticket: Ticket = {
      id: `ticket_${Date.now()}`,
      userId: this.currentUser.id,
      eventId,
      seat,
      status: 'Confirmed',
      price,
      purchasedAt: new Date().toISOString(),
    };
    database.addTicket(ticket);
    const event = database.getEventById(eventId);
    if (event) {
      database.updateEvent(eventId, { attendees: event.attendees + 1 });
    }
    return ticket;
  }
}

export const userApi = new UserApi();
export default userApi;