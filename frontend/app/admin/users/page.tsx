"use client";

import { Button } from "@/components/ui/button";
import LoadingSpinner from "@/components/web/loading-spinner";
import { useAdminUsers } from "@/hooks/query-hooks/admin/use-admin-users";

export default function AdminUsersPage() {
  const { data, isLoading, isError, refetch } = useAdminUsers();
  const users = data?.data ?? [];

  if (isLoading) {
    return <LoadingSpinner />;
  }

  if (isError) {
    return (
      <div className="space-y-4 py-16 text-center">
        <p className="text-red-600">Unable to load users.</p>
        <Button variant="outline" onClick={() => void refetch()}>
          Try again
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-bold tracking-tight">User management</h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Browse registered users and their account roles.
        </p>
      </header>

      <section className="overflow-hidden rounded-lg border border-slate-300 bg-white dark:border-slate-700 dark:bg-slate-900">
        <div className="flex items-center justify-between border-b border-slate-300 px-5 py-4 dark:border-slate-700">
          <h2 className="font-semibold">Users</h2>
          <span className="text-sm text-slate-500 dark:text-slate-400">
            {users.length} {users.length === 1 ? "user" : "users"}
          </span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[560px] text-left">
            <thead className="border-b border-slate-300 bg-slate-100 dark:border-slate-700 dark:bg-slate-800">
              <tr>
                <th className="px-5 py-4 text-sm font-semibold">Username</th>
                <th className="px-5 py-4 text-sm font-semibold">Email</th>
                <th className="px-5 py-4 text-sm font-semibold">Role</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr
                  key={user.id}
                  className="border-b border-slate-200 last:border-0 dark:border-slate-800"
                >
                  <td className="px-5 py-4 text-sm font-medium">{user.username}</td>
                  <td className="px-5 py-4 text-sm text-slate-600 dark:text-slate-400">
                    {user.email}
                  </td>
                  <td className="px-5 py-4">
                    <span
                      className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${
                        user.role === "ADMIN"
                          ? "bg-violet-100 text-violet-700 dark:bg-violet-950 dark:text-violet-300"
                          : "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300"
                      }`}
                    >
                      {user.role}
                    </span>
                  </td>
                </tr>
              ))}
              {users.length === 0 && (
                <tr>
                  <td colSpan={3} className="px-5 py-12 text-center text-sm text-slate-500">
                    No users have registered yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
