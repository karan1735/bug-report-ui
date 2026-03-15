import { useState } from "react";
import { useNavigate } from "react-router";
import { Card } from "../components/Card";
import { Input } from "../components/Input";
import { Textarea } from "../components/Textarea";
import { Select } from "../components/Select";
import { Button } from "../components/Button";
import { Upload } from "lucide-react";

export function SubmitBug() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    priority: "Medium",
    developer: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock submission - navigate to bug list
    navigate("/app/bug-list");
  };

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-gray-900">Report a Bug</h1>
        <p className="text-sm text-gray-600 mt-1">
          Fill out the form below to report a new bug to your team
        </p>
      </div>

      <Card className="p-6">
        <form onSubmit={handleSubmit} className="space-y-5">
          <Input
            label="Bug Title"
            placeholder="Enter a descriptive title for the bug"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            required
          />

          <Textarea
            label="Bug Description"
            placeholder="Provide detailed information about the bug, steps to reproduce, and expected behavior"
            rows={6}
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            required
          />

          <div className="grid grid-cols-2 gap-4">
            <Select
              label="Priority"
              value={formData.priority}
              onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
              options={[
                { value: "Low", label: "Low" },
                { value: "Medium", label: "Medium" },
                { value: "High", label: "High" },
                { value: "Critical", label: "Critical" },
              ]}
            />

            <Select
              label="Assign Developer"
              value={formData.developer}
              onChange={(e) => setFormData({ ...formData, developer: e.target.value })}
              options={[
                { value: "", label: "Select Developer" },
                { value: "john", label: "John Doe" },
                { value: "sarah", label: "Sarah Smith" },
                { value: "mike", label: "Mike Johnson" },
                { value: "emily", label: "Emily Davis" },
              ]}
            />
          </div>

          <div className="space-y-1.5">
            <label className="block text-sm font-medium text-gray-700">
              Upload Screenshot
            </label>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-blue-400 transition-colors cursor-pointer">
              <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
              <p className="text-sm text-gray-600">
                Click to upload or drag and drop
              </p>
              <p className="text-xs text-gray-500 mt-1">
                PNG, JPG, GIF up to 10MB
              </p>
              <input type="file" className="hidden" accept="image/*" />
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            <Button type="submit">Submit Bug Report</Button>
            <Button type="button" variant="secondary" onClick={() => navigate("/app")}>
              Cancel
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
}
