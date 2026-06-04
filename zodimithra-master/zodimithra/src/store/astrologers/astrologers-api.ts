import { baseApi } from "@/config/base-api";
import type { ContentResponse } from "@/types/content/content-types";
import type { AstrologersListResponse, SpecializationResponse } from "@/types/astrologers/astrologer-types";

export const astrologersApi = baseApi
  .enhanceEndpoints({
    addTagTypes: ["astrologers", "Content", "Tasks"],
  })
  .injectEndpoints({
    overrideExisting: true,
    endpoints: (build) => ({
      getAstrologers: build.query<AstrologersListResponse, void>({
        query: () => ({
          url: "/astrologers",
          method: "GET"
        })
      }),
      getAstrologer: build.query({
        query: (id) => ({
          url: `/astrologers/${id}`,
          method: "GET",
        }),
      }),
      getSpecializations: build.query<SpecializationResponse[], void>({
        query: () => ({
          url: "/specializations",
          method: "GET"
        })
      }),
      getAstrologerContent: build.query<ContentResponse, void>({
        query: () => ({
          url: "/astro-contents",
          method: "GET",
        }),
        providesTags: ['Content'],
      }),
      createContents: build.mutation({
        query: (data) => ({
          url: "/contents",
          method: "POST",
          data,
        }),
        invalidatesTags: ['Content'],
      }),

      deleteContent: build.mutation({
        query: (id) => ({
          url: `/contents/${id}`,
          method: "DELETE",
        }),
        invalidatesTags: ['Content'],
      }),

      updateContent: build.mutation({
        query: ({ id, data }) => ({
          url: `/contents/${id}`,
          method: "POST",
          data,
          headers: {
            'Content-Type': 'multipart/form-data'
          }
        }),
        invalidatesTags: ['Content'],
      }),

      getSession: build.query({
        query: () => ({
          url: "/live-sessions",
          method: "GET",
        }),
        providesTags: ['Content'],
      }),
      createSession: build.mutation({
        query: (data) => ({
          url: "/live-sessions",
          method: "POST",
          data,
        }),
        invalidatesTags: ['Content'],
      }),
      updateStatus: build.mutation({
        query: (data) => ({
          url: `/astrologers/${data.id}/status`,
          method: "PATCH",
          data,
        }),
      }),

      updateSession: build.mutation({
        query: ({ id, data }) => ({
          url: `/live-sessions/${id}`,
          method: "PATCH",
          data,
        }),
        invalidatesTags: ['Content'],
      }),

      getRecentChat: build.query({
        query: () => ({
          url: "/recent-chat",
          method: "GET",
        }),
        providesTags: ['Content'],
      }),

      assignTask: build.mutation({
        query: (data) => ({
          url: `/customers/${data.customerId}/task`,
          method: "POST",
          data,
        }),
        invalidatesTags: ['Tasks'],
      }),
      updateTask: build.mutation({
        query: ({ task_id, data }) => {
          return {
            url: `/tasks/${task_id}`,
            method: "PATCH",
            data,
          };
        },
        invalidatesTags: ["Tasks"],
      }),


      deleteTask: build.mutation({
        query: (taskId) => ({
          url: `/tasks/${taskId}`,
          method: "DELETE",
        }),
        invalidatesTags: ['Tasks'],
      }),

      getTasks: build.query({
        query: ({ customer_id }) => ({
          url: `/tasks?customer_id=${customer_id}`,
          method: "GET",
        }),
        providesTags: ['Tasks'],
      }),
      updateTaskStatus: build.mutation({
        query: (data) => ({
          url: `/update-task-status/${data.taskId}`,
          method: "POST",
          data,
        }),
        invalidatesTags: ['Tasks'],
      }),
      getAssignedTasks: build.query({
        query: () => ({
          url: "/astrologer-tasks",
          method: "GET",
        }),
        providesTags: ['Tasks'],
      }),
    }),
  });

export const {
  useGetAstrologersQuery,
  useGetAstrologerQuery,
  useGetSpecializationsQuery,
  useGetAstrologerContentQuery,
  useCreateContentsMutation,
  useDeleteContentMutation,
  useGetSessionQuery,
  useCreateSessionMutation,
  useUpdateStatusMutation,
  useUpdateContentMutation,
  useUpdateSessionMutation,
  useGetRecentChatQuery,
  useAssignTaskMutation,
  useDeleteTaskMutation,
  useGetTasksQuery,
  useUpdateTaskMutation,
  useUpdateTaskStatusMutation,
  useGetAssignedTasksQuery

} = astrologersApi;
