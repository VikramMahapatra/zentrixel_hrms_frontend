import { useState } from 'react';
import { Clock, CheckCircle, Download, Filter } from 'lucide-react';
import { mockAttendance } from '@/services/mockData';
import { Attendance as AttendanceType, AttendanceStatus } from '@/types';
import { format, startOfWeek, endOfWeek, eachDayOfInterval } from 'date-fns';
import { useAuth } from '@/context/AuthContext';

export default function Attendance() {
  const { user } = useAuth();
  const [attendance] = useState<AttendanceType[]>(mockAttendance);
  const [selectedDate, setSelectedDate] = useState(format(new Date(), 'yyyy-MM-dd'));
  const [showCheckIn, setShowCheckIn] = useState(false);
  const [showCheckOut, setShowCheckOut] = useState(false);
  const [filterStatus, setFilterStatus] = useState<AttendanceStatus | 'all'>('all');

  const filteredAttendance = attendance.filter(
    (att: AttendanceType) => (filterStatus === 'all' || att.status === filterStatus) && att.date === selectedDate
  );

  const todayAttendance = attendance.find(
    (att: AttendanceType) => att.employeeId === user?.id && att.date === format(new Date(), 'yyyy-MM-dd')
  );

  const weekStart = startOfWeek(new Date(), { weekStartsOn: 1 });
  const weekEnd = endOfWeek(new Date(), { weekStartsOn: 1 });
  const weekDays = eachDayOfInterval({ start: weekStart, end: weekEnd });

  const getStatusBadge = (status: AttendanceStatus) => {
    const styles = {
      present: 'bg-green-100 text-green-700',
      leave: 'bg-blue-100 text-blue-700',
      holiday: 'bg-purple-100 text-purple-700',
      absent: 'bg-red-100 text-red-700',
    };
    return (
      <span className={`px-3 py-1 rounded-full text-xs font-medium ${styles[status]}`}>
        {status}
      </span>
    );
  };

  const handleCheckIn = () => {
    setShowCheckIn(false);
    // Mock check-in - would update state in real app
  };

  const handleCheckOut = () => {
    setShowCheckOut(false);
    // Mock check-out - would update state in real app
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Attendance</h1>
          <p className="text-gray-600 mt-1">Track employee attendance and working hours</p>
        </div>
        <div className="flex space-x-3">
          {!todayAttendance?.checkIn && (
            <button
              onClick={() => setShowCheckIn(true)}
              className="flex items-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
            >
              <CheckCircle className="h-5 w-5 mr-2" />
              Check In
            </button>
          )}
          {todayAttendance?.checkIn && !todayAttendance?.checkOut && (
            <button
              onClick={() => setShowCheckOut(true)}
              className="flex items-center px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
            >
              <Clock className="h-5 w-5 mr-2" />
              Check Out
            </button>
          )}
        </div>
      </div>

      {/* Today's Status Card */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-gray-900">Today's Attendance</h2>
            <p className="text-sm text-gray-600 mt-1">
              {format(new Date(), 'EEEE, MMMM dd, yyyy')}
            </p>
          </div>
          {todayAttendance ? (
            <div className="text-right">
              <div className="flex items-center space-x-2 mb-2">
                {getStatusBadge(todayAttendance.status)}
              </div>
              <div className="text-sm text-gray-600">
                <p>Check In: {todayAttendance.checkIn || 'N/A'}</p>
                <p>Check Out: {todayAttendance.checkOut || 'Not checked out'}</p>
                <p className="font-medium text-gray-900 mt-1">
                  Hours: {todayAttendance.hours} hrs
                </p>
              </div>
            </div>
          ) : (
            <div className="text-right">
              <p className="text-gray-500">No attendance record for today</p>
            </div>
          )}
        </div>
      </div>

      {/* Week View */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">This Week</h2>
        <div className="grid grid-cols-7 gap-2">
          {weekDays.map((day) => {
            const dayAttendance = attendance.find(
              (att: AttendanceType) =>
                att.employeeId === user?.id && att.date === format(day, 'yyyy-MM-dd')
            );
            return (
              <div
                key={day.toISOString()}
                className={`p-3 rounded-lg border-2 ${
                  format(day, 'yyyy-MM-dd') === selectedDate
                    ? 'border-primary-500 bg-primary-50'
                    : 'border-gray-200'
                } cursor-pointer hover:border-primary-300 transition-colors`}
                onClick={() => setSelectedDate(format(day, 'yyyy-MM-dd'))}
              >
                <p className="text-xs text-gray-500 mb-1">{format(day, 'EEE')}</p>
                <p className="text-sm font-medium text-gray-900 mb-2">{format(day, 'dd')}</p>
                {dayAttendance && (
                  <div className="text-xs">
                    <p className="text-gray-600">{dayAttendance.hours}h</p>
                    {getStatusBadge(dayAttendance.status)}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
        <div className="flex items-center space-x-4">
          <Filter className="h-5 w-5 text-gray-400" />
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value as AttendanceStatus | 'all')}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
          >
            <option value="all">All Status</option>
            <option value="present">Present</option>
            <option value="leave">On Leave</option>
            <option value="holiday">Holiday</option>
            <option value="absent">Absent</option>
          </select>
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
          />
        </div>
      </div>

      {/* Attendance List */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-900">
            Attendance Records - {format(new Date(selectedDate), 'MMM dd, yyyy')}
          </h2>
          <button className="flex items-center px-3 py-1 text-sm text-gray-600 hover:text-gray-900">
            <Download className="h-4 w-4 mr-2" />
            Export
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Employee
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Check In
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Check Out
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Hours
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Status
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredAttendance.length > 0 ? (
                filteredAttendance.map((att) => (
                  <tr key={att.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">{att.employeeName}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{att.checkIn || 'N/A'}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{att.checkOut || 'N/A'}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{att.hours} hrs</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">{getStatusBadge(att.status)}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center text-gray-500">
                    No attendance records found for this date
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Check In Modal */}
      {showCheckIn && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-xl max-w-md w-full p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Check In</h2>
            <p className="text-gray-600 mb-6">
              You are checking in at {format(new Date(), 'HH:mm')}
            </p>
            <div className="flex space-x-3">
              <button
                onClick={() => setShowCheckIn(false)}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                onClick={handleCheckIn}
                className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
              >
                Check In
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Check Out Modal */}
      {showCheckOut && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-xl max-w-md w-full p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Check Out</h2>
            <p className="text-gray-600 mb-6">
              You are checking out at {format(new Date(), 'HH:mm')}
            </p>
            <div className="flex space-x-3">
              <button
                onClick={() => setShowCheckOut(false)}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                onClick={handleCheckOut}
                className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
              >
                Check Out
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

