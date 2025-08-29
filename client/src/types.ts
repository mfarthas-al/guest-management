export interface Guest {
  id: string;
  first_name: string;
  last_name: string;
  email: string;
  phone?: string;
  address?: string;
  date_of_birth?: string; // ISO date string
  created: string;        // ISO datetime
}

export type GuestCreate = Omit<Guest, 'id' | 'created'>;
export type GuestUpdate = Partial<GuestCreate>;