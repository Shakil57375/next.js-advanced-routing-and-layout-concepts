import Button from '@/components/Button';

export default function AdminUsersPage() {
  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold mb-2">User Management</h1>
          <p className="text-foreground/70 mb-8">
            Manage system users and permissions
          </p>
        </div>
        <Button
          text="back home"
          className="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700 cursor-pointer"
        />
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left p-3 font-bold">Name</th>
              <th className="text-left p-3 font-bold">Email</th>
              <th className="text-left p-3 font-bold">Role</th>
              <th className="text-left p-3 font-bold">Status</th>
            </tr>
          </thead>
          <tbody>
            <UserRow
              name="John Doe"
              email="john@example.com"
              role="Admin"
              status="Active"
            />
            <UserRow
              name="Jane Smith"
              email="jane@example.com"
              role="Editor"
              status="Active"
            />
            <UserRow
              name="Bob Johnson"
              email="bob@example.com"
              role="Viewer"
              status="Inactive"
            />
          </tbody>
        </table>
      </div>
    </div>
  );
}

function UserRow({ name, email, role, status }: any) {
  return (
    <tr className="border-b border-border/50 hover:bg-muted transition">
      <td className="p-3">{name}</td>
      <td className="p-3">{email}</td>
      <td className="p-3">{role}</td>
      <td className="p-3">
        <span
          className={`px-2 py-1 rounded text-xs font-medium ${
            status === 'Active'
              ? 'bg-green-100 text-green-800'
              : 'bg-gray-100 text-gray-800'
          }`}
        >
          {status}
        </span>
      </td>
    </tr>
  );
}
