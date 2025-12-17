import { useState, useEffect } from 'react';
import { Plus, CheckCircle, XCircle, ChevronLeft, ChevronRight, Save } from 'lucide-react';
import { mockProjects, mockTasks } from '@/services/mockData';
import { WeeklyTimesheetEntry, TimesheetStatus } from '@/types';
import { format, startOfWeek, endOfWeek, eachDayOfInterval, addWeeks, subWeeks, parseISO } from 'date-fns';
import { useAuth } from '@/context/AuthContext';

const WEEKLY_HOUR_LIMIT = 40;
const MAX_DAILY_HOURS = 8;

export default function Timesheet() {
  const { user } = useAuth();
  const [currentWeekStart, setCurrentWeekStart] = useState(() => {
    const today = new Date();
    return startOfWeek(today, { weekStartsOn: 1 }); // Monday
  });
  
  const [entries, setEntries] = useState<WeeklyTimesheetEntry[]>([]);
  const [filterStatus, setFilterStatus] = useState<TimesheetStatus | 'all'>('all');
  const [banner, setBanner] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  const weekEnd = endOfWeek(currentWeekStart, { weekStartsOn: 1 });
  const weekDays = eachDayOfInterval({ start: currentWeekStart, end: weekEnd });

  // Clear entries when week changes
  useEffect(() => {
    setEntries([]);
  }, [currentWeekStart]);

  // Auto-dismiss banner after 5 seconds
  useEffect(() => {
    if (banner) {
      const timer = setTimeout(() => {
        setBanner(null);
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [banner]);

  const filteredEntries = entries.filter(
    (entry) => filterStatus === 'all' || entry.status === filterStatus
  );

  // Calculate totals
  const calculateRowTotal = (entry: WeeklyTimesheetEntry) => {
    return Object.values(entry.dailyHours).reduce((sum, hours) => sum + hours, 0);
  };

  const calculateDailyTotal = (dayIndex: number) => {
    return filteredEntries.reduce((sum, entry) => {
      const dayKeys = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];
      return sum + entry.dailyHours[dayKeys[dayIndex] as keyof typeof entry.dailyHours];
    }, 0);
  };

  const calculateGrandTotal = () => {
    return filteredEntries.reduce((sum, entry) => sum + calculateRowTotal(entry), 0);
  };

  const grandTotal = calculateGrandTotal();
  const isLessThan40Hours = grandTotal < WEEKLY_HOUR_LIMIT;
  
  // const getMissingWeeks = () => {
  //   const today = new Date();
  //   const missingWeeks: { weekStart: Date; weekEnd: Date }[] = [];
  //   
  //   // Check last 12 weeks
  //   for (let i = 0; i < 12; i++) {
  //     const weekStart = startOfWeek(subWeeks(today, i), { weekStartsOn: 1 });
  //     const weekEnd = endOfWeek(weekStart, { weekStartsOn: 1 });
  //     const weekStartStr = format(weekStart, 'yyyy-MM-dd');
  //     
  //     // Check if this week has any entries
  //     const hasEntries = entries.some((entry) => entry.weekStart === weekStartStr);
  //     
  //     // Only include past weeks (not current or future weeks)
  //     if (!hasEntries && weekEnd < today) {
  //       missingWeeks.push({ weekStart, weekEnd });
  //     }
  //   }
  //   
  //   return missingWeeks;
  // };

  // const missingWeeks = getMissingWeeks();

  // const handleNavigateToWeek = (weekStartDate: Date) => {
  //   setCurrentWeekStart(weekStartDate);
  // };

  const handleAddRow = () => {
    const newEntry: WeeklyTimesheetEntry = {
      id: `entry-${Date.now()}`,
      employeeId: user?.id || '',
      projectId: '',
      projectName: '',
      taskId: '',
      taskName: '',
      weekStart: format(currentWeekStart, 'yyyy-MM-dd'),
      weekEnd: format(weekEnd, 'yyyy-MM-dd'),
      dailyHours: {
        monday: 0,
        tuesday: 0,
        wednesday: 0,
        thursday: 0,
        friday: 0,
        saturday: 0,
        sunday: 0,
      },
      status: 'draft',
    };
    setEntries([...entries, newEntry]);
  };

  const handleUpdateEntry = (id: string, field: string, value: any) => {
    setEntries(
      entries.map((entry) =>
        entry.id === id
          ? {
              ...entry,
              [field]: value,
            }
          : entry
      )
    );
  };

  const handleUpdateHours = (id: string, day: keyof WeeklyTimesheetEntry['dailyHours'], hours: number) => {
    // Allow any positive value (no cap at 8 hours)
    const numHours = Math.max(0, parseFloat(hours.toString()) || 0);
    setEntries(
      entries.map((entry) =>
        entry.id === id
          ? {
              ...entry,
              dailyHours: {
                ...entry.dailyHours,
                [day]: numHours,
              },
            }
          : entry
      )
    );
  };

  const handleHoursBlur = (id: string, day: keyof WeeklyTimesheetEntry['dailyHours'], value: string) => {
    const numValue = parseFloat(value) || 0;
    if (numValue < 0) {
      handleUpdateHours(id, day, 0);
    }
  };

  const handleDeleteRow = (id: string) => {
    setEntries(entries.filter((entry) => entry.id !== id));
  };

  const handleSave = () => {
    // Save all entries as draft
    setEntries(
      entries.map((entry) => ({
        ...entry,
        status: 'draft' as TimesheetStatus,
      }))
    );
    setBanner({ type: 'success', message: 'Timesheet saved successfully.' });
  };

  const handleSubmit = () => {
    if (entries.length === 0) {
      setBanner({ type: 'error', message: 'Please add at least one timesheet entry.' });
      return;
    }

    if (isLessThan40Hours) {
      setBanner({ type: 'error', message: `Total hours (${grandTotal.toFixed(1)}) is less than the required ${WEEKLY_HOUR_LIMIT} hours. Please complete at least ${WEEKLY_HOUR_LIMIT} hours before submitting.` });
      return;
    }

    setEntries(
      entries.map((entry) => ({
        ...entry,
        status: 'submitted' as TimesheetStatus,
        submittedAt: new Date().toISOString(),
      }))
    );
    setBanner({ type: 'success', message: 'Timesheet submitted for approval.' });
  };


  const navigateWeek = (direction: 'prev' | 'next') => {
    setCurrentWeekStart((prev) => (direction === 'next' ? addWeeks(prev, 1) : subWeeks(prev, 1)));
  };

  const getStatusBadge = (status: TimesheetStatus) => {
    const styles = {
      draft: 'bg-gray-100 text-gray-700',
      submitted: 'bg-yellow-100 text-yellow-700',
      approved: 'bg-green-100 text-green-700',
      rejected: 'bg-red-100 text-red-700',
    };
    return (
      <span className={`px-3 py-1 rounded-full text-xs font-medium ${styles[status]}`}>
        {status}
      </span>
    );
  };

  const dayKeys: (keyof WeeklyTimesheetEntry['dailyHours'])[] = [
    'monday',
    'tuesday',
    'wednesday',
    'thursday',
    'friday',
    'saturday',
    'sunday',
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Timesheet</h1>
          <p className="text-gray-600 mt-1">Track and manage work hours by project and task (Weekly View)</p>
        </div>
        <div className="flex space-x-3">
          <button
            onClick={handleSave}
            className="flex items-center px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
          >
            <Save className="h-5 w-5 mr-2" />
            Save
          </button>
          <button
            onClick={handleSubmit}
            className="flex items-center px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
          >
            Submit
          </button>
        </div>
      </div>

      {/* Banner */}
      {banner && (
        <div
          className={`border rounded-lg p-3 flex items-center space-x-2 ${
            banner.type === 'success'
              ? 'bg-green-50 border-green-200 text-green-800'
              : 'bg-red-50 border-red-200 text-red-800'
          }`}
        >
          {banner.type === 'success' ? (
            <CheckCircle className="h-5 w-5" />
          ) : (
            <XCircle className="h-5 w-5" />
          )}
          <p className="text-sm font-medium">{banner.message}</p>
        </div>
      )}

      {/* Week Navigation */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <button
              onClick={() => navigateWeek('prev')}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <div className="text-center">
              <h2 className="text-lg font-semibold text-gray-900">
                {format(currentWeekStart, 'MMMM dd')} - {format(weekEnd, 'dd, yyyy')}
              </h2>
              <p className="text-sm text-gray-600">
                Week of {format(currentWeekStart, 'MMM dd')} to {format(weekEnd, 'MMM dd, yyyy')}
              </p>
            </div>
            <button
              onClick={() => navigateWeek('next')}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
          <div className="flex items-center space-x-4">
            <input
              type="date"
              value={format(currentWeekStart, 'yyyy-MM-dd')}
              onChange={(e) => {
                const date = parseISO(e.target.value);
                setCurrentWeekStart(startOfWeek(date, { weekStartsOn: 1 }));
              }}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
            />
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value as TimesheetStatus | 'all')}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
            >
              <option value="all">All Status</option>
              <option value="draft">Draft</option>
              <option value="submitted">Submitted</option>
              <option value="approved">Approved</option>
              <option value="rejected">Rejected</option>
            </select>
          </div>
        </div>
      </div>



      {/* Weekly Timesheet Grid */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <table className="w-full table-fixed">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-2 py-2 text-left text-xs font-medium text-gray-500 uppercase w-[180px]">
                  Client : Project
                </th>
                <th className="px-2 py-2 text-left text-xs font-medium text-gray-500 uppercase w-[150px]">
                  Task
                </th>
                {weekDays.map((day) => (
                  <th
                    key={day.toISOString()}
                    className="px-1 py-2 text-center text-xs font-medium text-gray-500 uppercase w-[65px]"
                  >
                    <div>{format(day, 'dd')}</div>
                    <div className="text-gray-400 text-[10px]">{format(day, 'EEE')}</div>
                  </th>
                ))}
                <th className="px-2 py-2 text-center text-xs font-medium text-gray-500 uppercase bg-gray-100 w-[60px]">
                  Total
                </th>
                <th className="px-2 py-2 text-center text-xs font-medium text-gray-500 uppercase w-[80px]">
                  Status
                </th>
                <th className="px-2 py-2 text-center text-xs font-medium text-gray-500 uppercase w-[70px]">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredEntries.map((entry) => {
                const rowTotal = calculateRowTotal(entry);

                return (
                  <tr key={entry.id} className="hover:bg-gray-50">
                    {/* Project Column */}
                    <td className="px-2 py-2">
                      <select
                        value={entry.projectId}
                        onChange={(e) => {
                          const project = mockProjects.find((p) => p.id === e.target.value);
                          handleUpdateEntry(entry.id, 'projectId', e.target.value);
                          handleUpdateEntry(entry.id, 'projectName', project?.name || '');
                        }}
                        className="w-full px-2 py-1.5 text-xs border border-gray-300 rounded focus:ring-1 focus:ring-primary-500 focus:border-transparent outline-none bg-white"
                      >
                        <option value="">Select Project...</option>
                        {mockProjects.map((proj) => (
                          <option key={proj.id} value={proj.id}>
                            {proj.name}
                          </option>
                        ))}
                      </select>
                    </td>

                    {/* Task Column */}
                    <td className="px-2 py-2">
                      <select
                        value={entry.taskId}
                        onChange={(e) => {
                          const task = mockTasks.find((t) => t.id === e.target.value);
                          handleUpdateEntry(entry.id, 'taskId', e.target.value);
                          handleUpdateEntry(entry.id, 'taskName', task?.name || '');
                        }}
                        className="w-full px-2 py-1.5 text-xs border border-gray-300 rounded focus:ring-1 focus:ring-primary-500 focus:border-transparent outline-none bg-white"
                      >
                        <option value="">Select Task...</option>
                        {entry.projectId
                          ? mockTasks
                              .filter((t) => t.projectId === entry.projectId)
                              .map((tsk) => (
                                <option key={tsk.id} value={tsk.id}>
                                  {tsk.name}
                                </option>
                              ))
                          : mockTasks.map((tsk) => (
                              <option key={tsk.id} value={tsk.id}>
                                {tsk.name}
                              </option>
                            ))}
                      </select>
                    </td>

                    {/* Daily Hours */}
                    {weekDays.map((day, dayIndex) => {
                      const dayKey = dayKeys[dayIndex];
                      const hours = entry.dailyHours[dayKey];
                      const dailyTotal = calculateDailyTotal(dayIndex);
                      const isExceedingDaily = dailyTotal > MAX_DAILY_HOURS;
                      const isExceedingRecommended = hours > MAX_DAILY_HOURS;

                      return (
                        <td key={day.toISOString()} className="px-1 py-2 text-center">
                          <input
                            type="number"
                            min="0"
                            step="0.5"
                            value={hours || ''}
                            onChange={(e) => {
                              const value = parseFloat(e.target.value) || 0;
                              handleUpdateHours(entry.id, dayKey, value);
                            }}
                            onBlur={(e) => handleHoursBlur(entry.id, dayKey, e.target.value)}
                            disabled={entry.status === 'approved'}
                            className={`w-full px-1 py-1 text-xs text-center border rounded focus:ring-1 focus:ring-primary-500 focus:border-transparent outline-none ${
                              isExceedingRecommended
                                ? 'border-yellow-500 bg-yellow-50'
                                : isExceedingDaily
                                ? 'border-orange-300 bg-orange-50'
                                : 'border-gray-300'
                            } disabled:bg-gray-100 disabled:cursor-not-allowed`}
                            placeholder="0"
                          />
                        </td>
                      );
                    })}

                    {/* Row Total */}
                    <td className="px-2 py-2 text-center bg-gray-50">
                      <span className="text-xs font-semibold text-gray-900">{rowTotal.toFixed(1)}</span>
                    </td>

                    {/* Status */}
                    <td className="px-2 py-2 text-center">{getStatusBadge(entry.status)}</td>

                    {/* Actions */}
                    <td className="px-2 py-2 text-center">
                      {entry.status === 'draft' && (
                        <button
                          onClick={() => handleDeleteRow(entry.id)}
                          className="text-red-600 hover:text-red-900 text-sm"
                        >
                          Delete
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })}

              {/* Daily Totals Row */}
              <tr className="bg-gray-50 font-semibold">
                <td colSpan={2} className="px-2 py-2 text-right">
                  <span className="text-xs text-gray-700">Daily Totals:</span>
                </td>
                {weekDays.map((day, dayIndex) => {
                  const dailyTotal = calculateDailyTotal(dayIndex);
                  const isLessThan8 = dailyTotal < MAX_DAILY_HOURS;
                  return (
                    <td key={day.toISOString()} className="px-1 py-2 text-center">
                      <span
                        className={`text-xs ${
                          isLessThan8 ? 'text-red-600' : 'text-green-600'
                        }`}
                      >
                        {dailyTotal.toFixed(1)}
                      </span>
                    </td>
                  );
                })}
                <td className="px-2 py-2 text-center bg-primary-50">
                  <span className={`text-xs font-bold ${isLessThan40Hours ? 'text-red-600' : 'text-green-600'}`}>
                    {grandTotal.toFixed(1)}
                  </span>
                </td>
                <td colSpan={2}></td>
              </tr>
            </tbody>
          </table>

        {/* Add Row Button */}
        <div className="p-4 border-t border-gray-200">
          <button
            onClick={handleAddRow}
            className="flex items-center px-4 py-2 text-sm text-primary-600 hover:text-primary-700 hover:bg-primary-50 rounded-lg transition-colors"
          >
            <Plus className="h-4 w-4 mr-2" />
            Add Row
          </button>
        </div>
      </div>

      {/* Summary */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <p className="text-sm font-medium text-gray-600">Weekly Total</p>
            <p className={`text-3xl font-bold mt-2 ${isLessThan40Hours ? 'text-red-600' : 'text-green-600'}`}>
              {grandTotal.toFixed(1)} / {WEEKLY_HOUR_LIMIT}
            </p>
          </div>
          <div>
            <p className="text-sm font-medium text-gray-600">Total Entries</p>
            <p className="text-3xl font-bold text-gray-900 mt-2">{filteredEntries.length}</p>
          </div>
          <div>
            <p className="text-sm font-medium text-gray-600">Status</p>
            <p className="text-lg font-semibold text-gray-900 mt-2">
              {filteredEntries.length > 0
                ? filteredEntries[0].status === 'approved'
                  ? 'Approved'
                  : filteredEntries[0].status === 'submitted'
                  ? 'Submitted'
                  : 'Draft'
                : 'No entries'}
            </p>
          </div>
        </div>
      </div>

      {/* Missing Timesheets - Commented out */}
      {/* 
      {missingWeeks && missingWeeks.length > 0 && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-xl shadow-sm p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-lg font-semibold text-yellow-900">Missing Timesheets</h2>
              <p className="text-sm text-yellow-700">Weeks without timesheet entries</p>
            </div>
            <span className="text-sm text-yellow-600 font-medium">Total: {missingWeeks.length}</span>
          </div>
          <div className="space-y-3">
            {missingWeeks.map((week, index) => (
              <div
                key={index}
                className="bg-white rounded-lg border border-yellow-200 p-4 flex items-center justify-between"
              >
                <div>
                  <p className="text-sm font-medium text-gray-900">
                    Your timesheet from {format(week.weekStart, 'MMM dd, yyyy')} to {format(week.weekEnd, 'MMM dd, yyyy')} is pending
                  </p>
                  <p className="text-xs text-gray-500 mt-1">Week of {format(week.weekStart, 'MMMM yyyy')}</p>
                </div>
                <button
                  onClick={() => handleNavigateToWeek(week.weekStart)}
                  className="px-4 py-2 bg-primary-600 text-white text-sm font-medium rounded-lg hover:bg-primary-700 transition-colors"
                >
                  Enter Now
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
      */}

    </div>
  );
}
