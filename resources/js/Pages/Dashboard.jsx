import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head } from "@inertiajs/react";

export default function Dashboard() {
    return (
        <AuthenticatedLayout header={<h2 className="text-xl leading-tight font-semibold text-gray-800">Dashboard</h2>}>
            <Head title="Dashboard" />
            <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
                <p className="rounded-lg bg-white p-6 text-gray-900 shadow-sm">You're signed in.</p>
            </div>
        </AuthenticatedLayout>
    );
}
