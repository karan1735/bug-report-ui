import { Card } from "../components/Card";
import { Input } from "../components/Input";
import { Button } from "../components/Button";

export function Settings() {
  return (
    <div className="p-8 max-w-4xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-gray-900">Settings</h1>
        <p className="text-sm text-gray-600 mt-1">
          Manage your account and preferences
        </p>
      </div>

      <div className="space-y-6">
        {/* Profile Settings */}
        <Card className="p-6">
          <h2 className="font-semibold text-gray-900 mb-4">Profile Settings</h2>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <Input label="First Name" defaultValue="John" />
              <Input label="Last Name" defaultValue="Doe" />
            </div>
            <Input label="Email" type="email" defaultValue="john.doe@company.com" />
            <Input label="Job Title" defaultValue="Senior Developer" />
            <div className="pt-2">
              <Button>Save Changes</Button>
            </div>
          </div>
        </Card>

        {/* Notification Settings */}
        <Card className="p-6">
          <h2 className="font-semibold text-gray-900 mb-4">Notification Settings</h2>
          <div className="space-y-3">
            <label className="flex items-center gap-3">
              <input type="checkbox" defaultChecked className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500" />
              <span className="text-sm text-gray-700">Email notifications for new bug assignments</span>
            </label>
            <label className="flex items-center gap-3">
              <input type="checkbox" defaultChecked className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500" />
              <span className="text-sm text-gray-700">Email notifications for bug status changes</span>
            </label>
            <label className="flex items-center gap-3">
              <input type="checkbox" className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500" />
              <span className="text-sm text-gray-700">Daily bug summary emails</span>
            </label>
          </div>
          <div className="pt-4">
            <Button>Update Preferences</Button>
          </div>
        </Card>

        {/* Security Settings */}
        <Card className="p-6">
          <h2 className="font-semibold text-gray-900 mb-4">Security</h2>
          <div className="space-y-4">
            <Input label="Current Password" type="password" placeholder="••••••••" />
            <Input label="New Password" type="password" placeholder="••••••••" />
            <Input label="Confirm New Password" type="password" placeholder="••••••••" />
            <div className="pt-2">
              <Button>Change Password</Button>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
