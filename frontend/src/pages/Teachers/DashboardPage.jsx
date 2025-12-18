import React from "react";
import StatCard from "../../components/ui/StatCard";
import {
  Users,
  Book,
  GraduationCap,
  ClipboardCheck,
  Clock3,
  TrendingUp,
  FileText,
  Calendar,
} from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Link } from "react-router-dom";

function TeacherDashboardPage() {
  // Mock data for class performance trends
  const classPerformanceData = [
    { month: "Jan", avgScore: 68 },
    { month: "Feb", avgScore: 72 },
    { month: "Mar", avgScore: 75 },
    { month: "Apr", avgScore: 71 },
    { month: "May", avgScore: 78 },
    { month: "Jun", avgScore: 82 },
  ];

  // Mock data for attendance comparison
  const attendanceComparison = [
    { month: "Jan", present: 85, absent: 15 },
    { month: "Feb", present: 88, absent: 12 },
    { month: "Mar", present: 82, absent: 18 },
    { month: "Apr", present: 90, absent: 10 },
    { month: "May", present: 87, absent: 13 },
    { month: "Jun", present: 92, absent: 8 },
  ];

  // Mock data for teaching hours
  const teachingHoursData = [
    { day: "S", hours: 2, planned: 6 },
    { day: "M", hours: 6, planned: 2 },
    { day: "T", hours: 5, planned: 3 },
    { day: "W", hours: 4, planned: 4 },
    { day: "T", hours: 7, planned: 1 },
    { day: "F", hours: 5, planned: 3 },
    { day: "S", hours: 1, planned: 7 },
  ];

  // Mock data for recent assignments
  const recentAssignments = [
    {
      id: 1,
      title: "Database Design Quiz",
      course: "Computer Science 101",
      dueDate: "Today, 11:59 PM",
      submissions: 28,
      totalStudents: 35,
      status: "Active",
    },
    {
      id: 2,
      title: "Algorithm Analysis",
      course: "Data Structures",
      dueDate: "Tomorrow, 5:00 PM",
      submissions: 15,
      totalStudents: 32,
      status: "Active",
    },
    {
      id: 3,
      title: "Final Project Proposal",
      course: "Software Engineering",
      dueDate: "25 Dec, 11:59 PM",
      submissions: 42,
      totalStudents: 42,
      status: "Grading",
    },
  ];

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-lato-bold text-gray-900">
          Teacher Dashboard
        </h1>
        <span className="text-sm text-gray-500">Updated weekly</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          borderColor="border-blue-800"
          color="bg-blue-100"
          iconBg="bg-blue-800"
          title="Total Students"
          value="142"
          icon={<Users size={22} />}
        />
        <StatCard
          borderColor="border-green-800"
          color="bg-green-100"
          iconBg="bg-green-800"
          title="Active Courses"
          value="6"
          icon={<Book size={22} />}
        />
        <StatCard
          borderColor="border-purple-800"
          color="bg-purple-100"
          iconBg="bg-purple-800"
          title="Pending Grades"
          value="24"
          icon={<ClipboardCheck size={22} />}
        />
        <StatCard
          borderColor="border-amber-700"
          color="bg-amber-100"
          iconBg="bg-amber-700"
          title="Avg. Attendance"
          value="87%"
          icon={<Calendar size={22} />}
        />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 lg:col-span-2">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-gray-900">
              Teaching Hours
            </h2>
            <div className="inline-flex items-center gap-2 bg-gray-100 text-gray-700 px-3 py-1.5 rounded-full text-sm cursor-pointer hover:bg-gray-200 transition-colors">
              Weekly <span className="text-xs">▼</span>
            </div>
          </div>
          <div className="flex gap-6">
            <div className="flex-1 h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={teachingHoursData}
                  margin={{ top: 5, right: 5, left: 5, bottom: 5 }}
                  barSize={12}
                  barCategoryGap="5%"
                >
                  <CartesianGrid strokeDasharray="1 1" stroke="#f3f4f6" />
                  <XAxis
                    dataKey="day"
                    tick={{ fill: "#6b7280", fontSize: 12 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    tick={{ fill: "#6b7280", fontSize: 11 }}
                    domain={[0, 8]}
                    ticks={[0, 2, 4, 6, 8]}
                    tickFormatter={(value) => (value === 0 ? "0" : `${value}h`)}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    contentStyle={{
                      borderRadius: 8,
                      borderColor: "#e5e7eb",
                      backgroundColor: "#fff",
                      padding: "8px 12px",
                    }}
                    formatter={(value, name) => [
                      `${value}h`,
                      name === "hours" ? "Taught" : "Remaining",
                    ]}
                  />
                  <Bar dataKey="planned" stackId="a" fill="#fde68a" />
                  <Bar
                    dataKey="hours"
                    stackId="a"
                    fill="#0e7490"
                    radius={[6, 6, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="flex flex-col gap-6 justify-start pt-2">
              <div>
                <p className="text-gray-500 text-sm mb-1">Hours taught</p>
                <div className="flex items-center gap-2">
                  <span className="text-2xl font-bold text-gray-900">30</span>
                  <span className="text-emerald-600 text-xs bg-emerald-50 px-2 py-0.5 rounded-md font-medium">
                    92%
                  </span>
                </div>
              </div>
              <div>
                <p className="text-gray-500 text-sm mb-1">Classes held</p>
                <div className="flex items-center gap-2">
                  <span className="text-2xl font-bold text-gray-900">24</span>
                  <span className="text-emerald-600 text-xs bg-emerald-50 px-2 py-0.5 rounded-md font-medium">
                    96%
                  </span>
                </div>
              </div>
              <div>
                <p className="text-gray-500 text-sm mb-1">Assignments graded</p>
                <div className="flex items-center gap-2">
                  <span className="text-2xl font-bold text-gray-900">18</span>
                  <span className="text-amber-600 text-xs bg-amber-50 px-2 py-0.5 rounded-md font-medium">
                    75%
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 flex flex-col justify-between">
          <div>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              Class Performance
            </h2>
            <div className="h-48">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart
                  data={classPerformanceData}
                  margin={{ left: -12, right: 0, top: 5, bottom: 5 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
                  <XAxis
                    dataKey="month"
                    tick={{ fill: "#6b7280", fontSize: 12 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    tick={{ fill: "#6b7280", fontSize: 12 }}
                    axisLine={false}
                    tickLine={false}
                    domain={[50, 100]}
                  />
                  <Tooltip
                    contentStyle={{ borderRadius: 10, borderColor: "#e5e7eb" }}
                    formatter={(value) => [`${value}%`, "Avg Score"]}
                  />
                  <Line
                    type="monotone"
                    dataKey="avgScore"
                    stroke="#0e7490"
                    strokeWidth={3}
                    dot={{
                      r: 4,
                      strokeWidth: 2,
                      stroke: "#0e7490",
                      fill: "#fff",
                    }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div className="mt-2 flex items-center justify-center">
            <div className="flex items-center justify-center gap-2 text-center">
              <span className="text-3xl font-extrabold text-gray-900">
                +14%
              </span>
              <span className="text-sm text-gray-600">
                Class performance improved compared to last semester
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Assignments Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex items-center mb-4 justify-between">
          <h2 className="text-lg font-semibold text-gray-900">
            Recent Assignments
          </h2>
          <Link
            to="/teacher/assignments"
            className="text-gray-500 bg-cyan-900 text-white px-4 py-2 rounded-md hover:bg-cyan-800 transition-colors"
          >
            View All
          </Link>
        </div>
        <div className="divide-y divide-gray-100">
          <div className="grid grid-cols-4 items-center text-xs font-semibold text-gray-500 uppercase tracking-wide pb-3">
            <span className="text-left">Assignment</span>
            <span className="text-center">Due Date</span>
            <span className="text-center">Submissions</span>
            <span className="text-center">Status</span>
          </div>
          {recentAssignments.map((assignment) => {
            const isGrading = assignment.status === "Grading";
            const badgeStyles = isGrading
              ? "text-amber-700 bg-amber-50 border border-amber-200"
              : "text-emerald-700 bg-emerald-50 border border-emerald-100";

            return (
              <div
                key={assignment.id}
                className="grid grid-cols-4 items-center py-4 gap-4"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-cyan-50">
                    <FileText size={18} className="text-cyan-700" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-900">
                      {assignment.title}
                    </p>
                    <p className="text-xs text-gray-500">{assignment.course}</p>
                  </div>
                </div>
                <div className="flex flex-col items-center">
                  <p className="text-sm font-medium text-gray-900 text-center">
                    {assignment.dueDate}
                  </p>
                </div>
                <div className="flex flex-col items-center">
                  <p className="text-sm font-semibold text-gray-900 text-center">
                    {assignment.submissions}/{assignment.totalStudents}
                  </p>
                  <p className="text-xs text-gray-500 text-center">
                    {Math.round(
                      (assignment.submissions / assignment.totalStudents) * 100
                    )}
                    % submitted
                  </p>
                </div>
                <div className="flex justify-center">
                  <span
                    className={`px-3 py-1 text-xs font-semibold rounded-full ${badgeStyles}`}
                  >
                    {assignment.status}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Attendance Overview */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold text-gray-900">
            Attendance Overview
          </h2>
          <Link
            to="/teacher/attendance"
            className="text-sm text-cyan-700 hover:text-cyan-800 font-medium"
          >
            View Details →
          </Link>
        </div>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={attendanceComparison}
              margin={{ top: 5, right: 30, left: 0, bottom: 5 }}
              barSize={20}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
              <XAxis
                dataKey="month"
                tick={{ fill: "#6b7280", fontSize: 12 }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tick={{ fill: "#6b7280", fontSize: 12 }}
                axisLine={false}
                tickLine={false}
                tickFormatter={(value) => `${value}%`}
              />
              <Tooltip
                contentStyle={{
                  borderRadius: 8,
                  borderColor: "#e5e7eb",
                  backgroundColor: "#fff",
                }}
                formatter={(value) => [`${value}%`]}
              />
              <Bar
                dataKey="present"
                fill="#10b981"
                radius={[4, 4, 0, 0]}
                name="Present"
              />
              <Bar
                dataKey="absent"
                fill="#f87171"
                radius={[4, 4, 0, 0]}
                name="Absent"
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="flex items-center justify-center gap-6 mt-4">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
            <span className="text-sm text-gray-600">Present</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-red-400"></div>
            <span className="text-sm text-gray-600">Absent</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TeacherDashboardPage;
