import { baseApi } from "@/config/base-api";
import type {
    EventsResponse,
    CreateEventPayload,
    CreateEventResponse,
    DeleteEventResponse,
    UserEvent,
} from "@/types/events/events-types";

export const eventsApi = baseApi
    .enhanceEndpoints({ addTagTypes: ["Events"] })
    .injectEndpoints({
        endpoints: (builder) => ({
            getEvents: builder.query<UserEvent[], void>({
                query: () => ({
                    url: "/events",
                    method: "GET",
                }),
                transformResponse: (res: EventsResponse) => res.data,
                providesTags: ["Events"],
            }),

            createEvent: builder.mutation<CreateEventResponse, CreateEventPayload>({
                query: (body) => ({
                    url: "/events",
                    method: "POST",
                    data: body,
                }),
                invalidatesTags: ["Events"],
            }),

            deleteEvent: builder.mutation<DeleteEventResponse, number>({
                query: (id) => ({
                    url: `/events/${id}`,
                    method: "DELETE",
                }),
                invalidatesTags: ["Events"],
            }),
        }),
    });

export const {
    useGetEventsQuery,
    useCreateEventMutation,
    useDeleteEventMutation,
} = eventsApi;
