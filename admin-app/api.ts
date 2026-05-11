import database from '../../shared/database';
import { Event, Club } from '../../types';

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

class AdminApi {
  private initialized = false;

  async init(): Promise<void> {
    if (this.initialized) return;
    await database.initialize();
    this.initialized = true;
  }

  // Events
  getEvents(status?: string) {
    return database.getEvents(status);
  }

  getEventById(id: string) {
    return database.getEventById(id);
  }

  async createEvent(eventData: Omit<Event, 'id' | 'createdAt' | 'createdBy'>): Promise<Event> {
    await delay(100);
    const newEvent: Event = {
      ...eventData,
      id: `event_${Date.now()}`,
      createdAt: new Date().toISOString().split('T')[0],
      createdBy: 'admin_001',
    };
    database.addEvent(newEvent);
    return newEvent;
  }

  async updateEvent(id: string, updates: Partial<Event>): Promise<void> {
    await delay(100);
    database.updateEvent(id, updates);
  }

  async publishEvent(id: string): Promise<void> {
    await this.updateEvent(id, { status: 'Published' });
  }

  async unpublishEvent(id: string): Promise<void> {
    await this.updateEvent(id, { status: 'Draft' });
  }

  async deleteEvent(id: string): Promise<void> {
    await delay(100);
    database.deleteEvent(id);
  }

  // Clubs
  getClubs(status?: string) {
    return database.getClubs(status);
  }

  getClubById(id: string) {
    return database.getClubById(id);
  }

  async createClub(clubData: Omit<Club, 'id' | 'established'>): Promise<Club> {
    await delay(100);
    const newClub: Club = {
      ...clubData,
      id: `club_${Date.now()}`,
      established: new Date().toISOString().split('T')[0],
    };
    database.addClub(newClub);
    return newClub;
  }

  async updateClub(id: string, updates: Partial<Club>): Promise<void> {
    await delay(100);
    database.updateClub(id, updates);
  }

  async approveClub(id: string): Promise<void> {
    await this.updateClub(id, { status: 'Active' });
  }

  async deactivateClub(id: string): Promise<void> {
    await this.updateClub(id, { status: 'Inactive' });
  }

  // Stats
  getStats() {
    const events = database.getEvents();
    const clubs = database.getClubs();
    return {
      events: {
        total: events.length,
        published: events.filter(e => e.status === 'Published').length,
        draft: events.filter(e => e.status === 'Draft').length,
      },
      clubs: {
        total: clubs.length,
        active: clubs.filter(c => c.status === 'Active').length,
        pending: clubs.filter(c => c.status === 'Pending').length,
        inactive: clubs.filter(c => c.status === 'Inactive').length,
      },
      ...database.getStats(),
    };
  }
}

export const adminApi = new AdminApi();
export default adminApi;