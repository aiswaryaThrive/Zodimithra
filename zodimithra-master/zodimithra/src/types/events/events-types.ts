export interface UserEvent {
    id: number;
    title: string;
    date: string;
    time?: string;
    reminder?: string;
    user_id: number;
    created_at?: string;
    updated_at?: string;
}

export interface EventsResponse {
    status: boolean;
    data: UserEvent[];
}

export interface CreateEventPayload {
    title: string;
    date: string;
    time?: string;
    reminder?: string;
}

export interface CreateEventResponse {
    status: boolean;
    message: string;
    data: UserEvent;
}

export interface DeleteEventResponse {
    status: boolean;
    message: string;
}
