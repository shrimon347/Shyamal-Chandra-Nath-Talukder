import { PageLoading } from "@/components/admin/page-loading";

// A Suspense boundary for this segment, so page loads and client navigations both show the spinner.
export default function Loading() {
    return <PageLoading />;
}
