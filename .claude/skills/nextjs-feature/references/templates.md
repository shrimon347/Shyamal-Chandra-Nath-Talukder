# Frontend Feature Templates (Redux Toolkit)

Example feature: **course**, which matches the backend `courses` app from the `django-feature` skill
(`/api/v1/courses/`, list returns `{ courses, pagination }`).
Rename `course`/`Course`/`courses` for your feature. Keep the structure and patterns.

---

## types/course.ts

```ts
/**
 * Course Type Definitions
 *
 * Mirrors backend CourseResponseSerializer / CourseCreateSerializer.
 */

import type { z } from "zod";

import type { createCourseSchema, editCourseSchema } from "@/lib/validation/course";
import type { Pagination } from "./api";

/** Course entity (data inside the ApiResponse envelope) */
export interface Course {
    id: string;
    title: string;
    description: string;
    price: string; // string keeps decimal precision
    is_active: boolean;
    created_at: string;
}

/** GET /courses/ → data */
export interface CourseListResponse {
    courses: Course[];
    pagination: Pagination;
}

export interface CourseListParams {
    page?: number;
    page_size?: number;
    is_active?: boolean;
}

export type CreateCourseFormValues = z.infer<typeof createCourseSchema>;
export type EditCourseFormValues = z.infer<typeof editCourseSchema>;

export type CreateCourseRequest = CreateCourseFormValues;
export type EditCourseRequest = Partial<EditCourseFormValues>;
```

`types/api.ts` already provides `ApiResponse<T>`, `FieldErrors`, `ApiError` and `Pagination`.

---

## lib/validation/course.ts

```ts
import { z } from "zod";

// Field names match the Django serializer so server errors map 1:1.
export const createCourseSchema = z.object({
    title: z.string().trim().min(1, "Course title is required.").max(255, "Course title cannot exceed 255 characters."),
    description: z.string().trim(),
    price: z
        .string()
        .trim()
        .regex(/^\d+(\.\d{1,2})?$/, "Enter a valid amount (max 2 decimals).")
        .refine((v) => Number(v) >= 0, "Price cannot be negative."),
});

export const editCourseSchema = createCourseSchema;
```

---

## lib/api/course.ts

```ts
/**
 * Course API
 *
 * RTK Query endpoints for /courses/. Auth header + token refresh are handled by apiSlice (client.ts).
 */

import type { ApiResponse } from "@/types/api";
import type {
    Course,
    CourseListParams,
    CourseListResponse,
    CreateCourseRequest,
    EditCourseRequest,
} from "@/types/course";

import { apiSlice } from "./client";

const courseApi = apiSlice
    .enhanceEndpoints({ addTagTypes: ["Course"] })
    .injectEndpoints({
        endpoints: (builder) => ({
            getCourses: builder.query<CourseListResponse, CourseListParams | void>({
                query: (params) => ({ url: "/courses/", params: params ?? undefined }),
                transformResponse: (response: ApiResponse<CourseListResponse>) => response.data,
                providesTags: (result) => [
                    { type: "Course" as const, id: "LIST" },
                    ...(result?.courses.map(({ id }) => ({ type: "Course" as const, id })) ?? []),
                ],
            }),
            getCourse: builder.query<Course, string>({
                query: (id) => `/courses/${id}/`,
                transformResponse: (response: ApiResponse<Course>) => response.data,
                providesTags: (_result, _error, id) => [{ type: "Course", id }],
            }),
            createCourse: builder.mutation<Course, CreateCourseRequest>({
                query: (body) => ({ url: "/courses/", method: "POST", body }),
                transformResponse: (response: ApiResponse<Course>) => response.data,
                invalidatesTags: [{ type: "Course", id: "LIST" }],
            }),
            editCourse: builder.mutation<Course, { id: string; body: EditCourseRequest }>({
                query: ({ id, body }) => ({ url: `/courses/${id}/edit/`, method: "PUT", body }),
                transformResponse: (response: ApiResponse<Course>) => response.data,
                invalidatesTags: (_result, _error, { id }) => [{ type: "Course", id }],
            }),
            toggleCourse: builder.mutation<Course, string>({
                query: (id) => ({ url: `/courses/${id}/toggle/`, method: "PATCH" }),
                transformResponse: (response: ApiResponse<Course>) => response.data,
                invalidatesTags: (_result, _error, id) => [{ type: "Course", id }],
            }),
            deleteCourse: builder.mutation<void, string>({
                query: (id) => ({ url: `/courses/${id}/`, method: "DELETE" }),
                invalidatesTags: (_result, _error, id) => [
                    { type: "Course", id },
                    { type: "Course", id: "LIST" },
                ],
            }),
        }),
    });

export const {
    useGetCoursesQuery,
    useGetCourseQuery,
    useCreateCourseMutation,
    useEditCourseMutation,
    useToggleCourseMutation,
    useDeleteCourseMutation,
} = courseApi;
```

---

## lib/store/courseSlice.ts (UI state only)

```ts
/**
 * Course UI Slice
 *
 * Client-only UI state (modals, selection). Server data stays in RTK Query.
 */

import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface CourseUIState {
    isCreateModalOpen: boolean;
    editingCourseId: string | null;
}

const initialState: CourseUIState = {
    isCreateModalOpen: false,
    editingCourseId: null,
};

const courseSlice = createSlice({
    name: "course",
    initialState,
    reducers: {
        openCreateModal: (state) => {
            state.isCreateModalOpen = true;
        },
        closeCreateModal: (state) => {
            state.isCreateModalOpen = false;
        },
        openEditModal: (state, action: PayloadAction<string>) => {
            state.editingCourseId = action.payload;
        },
        closeEditModal: (state) => {
            state.editingCourseId = null;
        },
    },
});

export const { openCreateModal, closeCreateModal, openEditModal, closeEditModal } = courseSlice.actions;
export default courseSlice.reducer;
```

Register it in `lib/store/store.ts`:

```ts
import courseReducer from "./courseSlice";
// reducer: { [apiSlice.reducerPath]: apiSlice.reducer, auth: authReducer, course: courseReducer },
```

---

## lib/hooks/useCourses.ts (list)

```ts
/**
 * useCourses: paginated course list with loading/error state.
 */

import { getApiError } from "@/lib/utils/apiError";
import { useGetCoursesQuery } from "@/lib/api/course";

interface UseCoursesOptions {
    page?: number;
    pageSize?: number;
    isActive?: boolean;
}

export function useCourses({ page = 1, pageSize = 10, isActive }: UseCoursesOptions = {}) {
    const { data, error, isLoading, isFetching, refetch } = useGetCoursesQuery({
        page,
        page_size: pageSize,
        ...(isActive !== undefined && { is_active: isActive }),
    });

    return {
        courses: data?.courses ?? [],
        pagination: data?.pagination,
        isLoading,
        isFetching,
        error: error ? getApiError(error) : null,
        refetch,
    };
}
```

## lib/hooks/useCreateCourse.ts (form + mutation)

```ts
/**
 * useCreateCourse: form state, validation, API call and toasts for creating a course.
 */

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

import { useCreateCourseMutation } from "@/lib/api/course";
import { applyServerErrors, getApiError } from "@/lib/utils/apiError";
import { createCourseSchema } from "@/lib/validation/course";
import type { Course, CreateCourseFormValues } from "@/types/course";

export function useCreateCourse(onSuccess?: (course: Course) => void) {
    const [createCourse, { isLoading }] = useCreateCourseMutation();

    const form = useForm<CreateCourseFormValues>({
        resolver: zodResolver(createCourseSchema),
        defaultValues: { title: "", description: "", price: "0.00" },
    });

    const onSubmit = form.handleSubmit(async (values) => {
        try {
            const course = await createCourse(values).unwrap();
            toast.success(`Course "${course.title}" created successfully`);
            form.reset();
            onSuccess?.(course);
        } catch (error) {
            const apiError = getApiError(error);
            applyServerErrors(form.setError, apiError, ["title", "description", "price"]);
            toast.error(apiError.message);
        }
    });

    return { form, onSubmit, isLoading: isLoading || form.formState.isSubmitting };
}
```

## lib/hooks/useToggleCourse.ts (single action)

```ts
import { toast } from "sonner";

import { useToggleCourseMutation } from "@/lib/api/course";
import { getApiError } from "@/lib/utils/apiError";
import type { Course } from "@/types/course";

export function useToggleCourse() {
    const [toggle, { isLoading: isToggling }] = useToggleCourseMutation();

    const toggleCourse = async (course: Course) => {
        try {
            const updated = await toggle(course.id).unwrap();
            toast.success(`Course "${updated.title}" ${updated.is_active ? "activated" : "deactivated"}`);
            return updated;
        } catch (error) {
            toast.error("Toggle failed", { description: getApiError(error).message });
            return null;
        }
    };

    return { toggleCourse, isToggling };
}
```

---

## components/course/CourseCard.tsx

```tsx
"use client";

import { PencilIcon } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardAction, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { useToggleCourse } from "@/lib/hooks/useToggleCourse";
import { openEditModal } from "@/lib/store/courseSlice";
import { useAppDispatch } from "@/lib/store/hooks";
import type { Course } from "@/types/course";

interface CourseCardProps {
    course: Course;
}

export function CourseCard({ course }: CourseCardProps) {
    const dispatch = useAppDispatch();
    const { toggleCourse, isToggling } = useToggleCourse();

    return (
        <Card className={course.is_active ? "" : "opacity-70"}>
            <CardHeader>
                <CardTitle className="truncate">{course.title}</CardTitle>
                <CardDescription className="line-clamp-2">{course.description || "No description"}</CardDescription>
                <CardAction>
                    <Button
                        size="icon"
                        variant="ghost"
                        aria-label={`Edit course "${course.title}"`}
                        onClick={() => dispatch(openEditModal(course.id))}
                    >
                        <PencilIcon />
                    </Button>
                </CardAction>
            </CardHeader>
            <CardFooter className="justify-between">
                <span className="text-lg font-semibold tabular-nums">৳ {course.price}</span>
                <Button size="sm" variant="outline" disabled={isToggling} onClick={() => toggleCourse(course)}>
                    <Badge variant={course.is_active ? "default" : "secondary"}>
                        {course.is_active ? "Active" : "Inactive"}
                    </Badge>
                </Button>
            </CardFooter>
        </Card>
    );
}
```

## components/course/CourseList.tsx

```tsx
"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useCourses } from "@/lib/hooks/useCourses";

import { CourseCard } from "./CourseCard";

const PAGE_SIZE = 12;

export function CourseList() {
    const [page, setPage] = useState(1);
    const { courses, pagination, isLoading, isFetching, error, refetch } = useCourses({ page, pageSize: PAGE_SIZE });

    if (isLoading) {
        return (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {Array.from({ length: 6 }, (_, i) => (
                    <Skeleton key={i} className="h-40 rounded-xl" />
                ))}
            </div>
        );
    }

    if (error) {
        return (
            <div className="py-12 text-center">
                <h3 className="mb-2 font-semibold">Failed to load courses</h3>
                <p className="mb-4 text-sm text-muted-foreground">{error.message}</p>
                <Button onClick={() => refetch()}>Try again</Button>
            </div>
        );
    }

    if (courses.length === 0) {
        return (
            <div className="py-12 text-center">
                <h3 className="mb-2 font-semibold">No courses yet</h3>
                <p className="text-sm text-muted-foreground">Create your first course to get started.</p>
            </div>
        );
    }

    return (
        <div className="flex flex-col gap-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {courses.map((course) => (
                    <CourseCard key={course.id} course={course} />
                ))}
            </div>

            {pagination && pagination.total_pages > 1 && (
                <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <span>
                        Page {pagination.page} of {pagination.total_pages} · {pagination.total} total
                    </span>
                    <div className="flex gap-2">
                        <Button variant="outline" size="sm" disabled={page <= 1 || isFetching} onClick={() => setPage((p) => p - 1)}>
                            Previous
                        </Button>
                        <Button
                            variant="outline"
                            size="sm"
                            disabled={page >= pagination.total_pages || isFetching}
                            onClick={() => setPage((p) => p + 1)}
                        >
                            Next
                        </Button>
                    </div>
                </div>
            )}
        </div>
    );
}
```

## components/course/CreateCourseModal.tsx

```tsx
"use client";

import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Spinner } from "@/components/ui/spinner";
import { useCreateCourse } from "@/lib/hooks/useCreateCourse";
import { closeCreateModal } from "@/lib/store/courseSlice";
import { useAppDispatch, useAppSelector } from "@/lib/store/hooks";

export function CreateCourseModal() {
    const dispatch = useAppDispatch();
    const isOpen = useAppSelector((state) => state.course.isCreateModalOpen);
    const close = () => dispatch(closeCreateModal());

    const {
        form: {
            register,
            formState: { errors },
        },
        onSubmit,
        isLoading,
    } = useCreateCourse(close);

    return (
        <Sheet open={isOpen} onOpenChange={(open) => !open && close()}>
            <SheetContent>
                <SheetHeader>
                    <SheetTitle>Create Course</SheetTitle>
                </SheetHeader>
                <form onSubmit={onSubmit} noValidate className="p-4">
                    <FieldGroup>
                        <Field data-invalid={!!errors.title}>
                            <FieldLabel htmlFor="title">Title</FieldLabel>
                            <Input id="title" aria-invalid={!!errors.title} {...register("title")} />
                            <FieldError errors={[errors.title]} />
                        </Field>
                        <Field data-invalid={!!errors.description}>
                            <FieldLabel htmlFor="description">Description</FieldLabel>
                            <Input id="description" {...register("description")} />
                            <FieldError errors={[errors.description]} />
                        </Field>
                        <Field data-invalid={!!errors.price}>
                            <FieldLabel htmlFor="price">Price</FieldLabel>
                            <Input id="price" inputMode="decimal" aria-invalid={!!errors.price} {...register("price")} />
                            <FieldError errors={[errors.price]} />
                        </Field>
                        <Button type="submit" disabled={isLoading}>
                            {isLoading && <Spinner />}
                            {isLoading ? "Creating..." : "Create Course"}
                        </Button>
                    </FieldGroup>
                </form>
            </SheetContent>
        </Sheet>
    );
}
```

## components/course/index.ts

```ts
/**
 * Course Components
 */

export { CourseCard } from "./CourseCard";
export { CourseList } from "./CourseList";
export { CreateCourseButton } from "./CreateCourseButton";
export { CreateCourseModal } from "./CreateCourseModal";
```

---

## app/(protected)/admin/courses/page.tsx

```tsx
/**
 * Courses Page
 *
 * Layout (sidebar + header) and auth protection come from (protected)/layout.tsx.
 */

import { CourseList, CreateCourseButton, CreateCourseModal } from "@/components/course";

export default function CoursesPage() {
    return (
        <div className="flex flex-col gap-6">
            <div className="flex items-center justify-between">
                <h1 className="text-2xl font-bold">Courses</h1>
                <CreateCourseButton />
            </div>
            <CourseList />
            <CreateCourseModal />
        </div>
    );
}
```

The page stays a server component; the button that dispatches `openCreateModal()` is a small client
component in `components/course/CreateCourseButton.tsx`, exported from the barrel:

```tsx
"use client";

import { PlusIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { openCreateModal } from "@/lib/store/courseSlice";
import { useAppDispatch } from "@/lib/store/hooks";

export function CreateCourseButton() {
    const dispatch = useAppDispatch();
    return (
        <Button onClick={() => dispatch(openCreateModal())}>
            <PlusIcon />
            Create Course
        </Button>
    );
}
```

---

## lib/config/navigation.ts (add item)

```ts
import { BookOpenIcon } from "lucide-react";

export const mainNavigation: NavItem[] = [
    // ...
    { label: "Courses", path: "/admin/courses", icon: BookOpenIcon },
];
```

## proxy.ts

No change is needed for routes under `/admin`: the matcher `"/admin/:path*"` already covers them.
Only add an entry for a protected route outside `/admin`.
