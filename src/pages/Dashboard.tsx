import { Users, Calendar, Clock, FileText, TrendingUp, CheckCircle } from 'lucide-react';
import { mockEmployees, mockLeaveRequests, mockAttendance, mockTimesheets } from '@/services/mockData';
import { useAuth } from '@/context/AuthContext';
import { format } from 'date-fns';

export default function Dashboard() {
  const { user } = useAuth();

  const stats = [
    {
      name: 'Total Employees',
      value: mockEmployees.length,
      icon: Users,
      color: 'bg-blue-500',
    },
    {
      name: 'Pending Leave Requests',
      value: mockLeaveRequests.filter(lr => lr.status === 'pending').length,
      icon: Calendar,
      color: 'bg-orange-500',
    },
    {
      name: 'Today Attendance',
      value: mockAttendance.filter(a => a.date === format(new Date(), 'yyyy-MM-dd')).length,
      icon: Clock,
      color: 'bg-green-500',
    },
    {
      name: 'Pending Timesheets',
      value: mockTimesheets.filter(ts => ts.status === 'submitted').length,
      icon: FileText,
      color: 'bg-purple-500',
    },
  ];

  const recentLeaves = mockLeaveRequests.slice(0, 5);
  const recentAttendance = mockAttendance.slice(0, 5);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600 mt-1">Welcome back, {user?.firstName}!</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <div
            key={stat.name}
            className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">{stat.name}</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">{stat.value}</p>
              </div>
              <div className={`${stat.color} p-3 rounded-lg`}>
                <stat.icon className="h-6 w-6 text-white" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Leave Requests */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">Recent Leave Requests</h2>
            <Calendar className="h-5 w-5 text-gray-400" />
          </div>
          <div className="space-y-4">
            {recentLeaves.length > 0 ? (
              recentLeaves.map((leave) => (
                <div
                  key={leave.id}
                  className="flex items-center justify-between p-4 bg-gray-50 rounded-lg"
                >
                  <div>
                    <p className="font-medium text-gray-900">{leave.employeeName}</p>
                    <p className="text-sm text-gray-600">
                      {leave.leaveType} • {leave.days} day(s)
                    </p>
                    <p className="text-xs text-gray-500 mt-1">
                      {format(new Date(leave.startDate), 'MMM dd')} -{' '}
                      {format(new Date(leave.endDate), 'MMM dd, yyyy')}
                    </p>
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${
                      leave.status === 'approved'
                        ? 'bg-green-100 text-green-700'
                        : leave.status === 'pending'
                        ? 'bg-yellow-100 text-yellow-700'
                        : leave.status === 'rejected'
                        ? 'bg-red-100 text-red-700'
                        : 'bg-gray-100 text-gray-700'
                    }`}
                  >
                    {leave.status}
                  </span>
                </div>
              ))
            ) : (
              <p className="text-gray-500 text-center py-8">No leave requests</p>
            )}
          </div>
        </div>

        {/* Recent Attendance */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">Recent Attendance</h2>
            <Clock className="h-5 w-5 text-gray-400" />
          </div>
          <div className="space-y-4">
            {recentAttendance.length > 0 ? (
              recentAttendance.map((attendance) => (
                <div
                  key={attendance.id}
                  className="flex items-center justify-between p-4 bg-gray-50 rounded-lg"
                >
                  <div>
                    <p className="font-medium text-gray-900">{attendance.employeeName}</p>
                    <p className="text-sm text-gray-600">
                      {attendance.checkIn} - {attendance.checkOut || 'N/A'}
                    </p>
                    <p className="text-xs text-gray-500 mt-1">
                      {format(new Date(attendance.date), 'MMM dd, yyyy')} • {attendance.hours} hrs
                    </p>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle
                      className={`h-5 w-5 ${
                        attendance.status === 'present'
                          ? 'text-green-500'
                          : attendance.status === 'leave'
                          ? 'text-blue-500'
                          : 'text-gray-400'
                      }`}
                    />
                  </div>
                </div>
              ))
            ) : (
              <p className="text-gray-500 text-center py-8">No attendance records</p>
            )}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <button className="p-4 bg-primary-50 rounded-lg hover:bg-primary-100 transition-colors text-left">
            <TrendingUp className="h-6 w-6 text-primary-600 mb-2" />
            <p className="text-sm font-medium text-gray-900">Check In</p>
          </button>
          <button className="p-4 bg-orange-50 rounded-lg hover:bg-orange-100 transition-colors text-left">
            <Calendar className="h-6 w-6 text-orange-600 mb-2" />
            <p className="text-sm font-medium text-gray-900">Apply Leave</p>
          </button>
          <button className="p-4 bg-purple-50 rounded-lg hover:bg-purple-100 transition-colors text-left">
            <FileText className="h-6 w-6 text-purple-600 mb-2" />
            <p className="text-sm font-medium text-gray-900">Log Time</p>
          </button>
          <button className="p-4 bg-green-50 rounded-lg hover:bg-green-100 transition-colors text-left">
            <Users className="h-6 w-6 text-green-600 mb-2" />
            <p className="text-sm font-medium text-gray-900">View Team</p>
          </button>
        </div>
      </div>
    </div>
  );
}

