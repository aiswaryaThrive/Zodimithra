export type OrderStatus = 'in_progress' | 'completed' | 'cancelled';
export type OrderType = 'epooja' | 'vastu' | 'healing' | 'numerology';

export interface TempleDetails {
  name: string;
  location: string;
  pandit_name: string;
  pooja_date: string;
}

export interface BookingDetails {
  devotee: string;
  nakshatra?: string;
  bookingDate: string;
  orderId: string;
  amountPaid: number;
  paymentMethod: string;
  paymentStatus: string;
}

export interface Order {
  id: string;
  type: OrderType;
  status: OrderStatus;
  title: string;
  subtitle: string;
  price: number | string;
  date: string;
  image?: string;
  bookingDate?: string;
  templeDetails?: TempleDetails;
  bookingDetails?: BookingDetails;
}

// API response shapes
export interface ApiOrder {
  id: string;
  type: OrderType;
  status: OrderStatus;
  title: string;
  subtitle: string;
  price: number;
  image?: string;
  date: string;
  booking_date?: string;
  created_at: string;
  pandit_name?: string;
}

export interface ApiBookingDetails {
  devotee: string;
  booking_date: string;
  order_id: string;
  amount_paid: number;
  payment_method: string;
  payment_status: string;
}

export interface ApiTempleDetails {
  name: string;
  location: string;
  pandit_name: string;
  pooja_date: string;
}

export interface ApiOrderDetail extends ApiOrder {
  temple_details?: ApiTempleDetails | null;
  booking_details?: ApiBookingDetails;
}
