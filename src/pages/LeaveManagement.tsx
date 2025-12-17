import { useState } from 'react';
import { Plus, Calendar, CheckCircle, XCircle, Filter } from 'lucide-react';
import { mockLeaveRequests } from '@/services/mockData';
import { LeaveRequest, LeaveStatus } from '@/types';
import { format, differenceInDays } from 'date-fns';
import { useAuth } from '@/context/AuthContext';

export default function LeaveManagement() {
  const { user } = useAuth();
  const [leaveRequests, setLeaveRequests] = useState<LeaveRequest[]>(mockLeaveRequests);
  const [showModal, setShowModal] = useState(false);
  const [filterStatus, setFilterStatus] = useState<LeaveStatus | 'all'>('all');

  const filteredRequests = leaveRequests.filter(
    (req: LeaveRequest) => filterStatus === 'all' || req.status === filterStatus
  );

  const handleApprove = (id: string) => {
    setLeaveRequests(
      leaveRequests.map((req: LeaveRequest) =>
        req.id === id
          ? {
              ...req,
              status: 'approved' as LeaveStatus,
              approvedBy: user?.id,
              approvedAt: new Date().toISOString(),
            }
          : req
      )
    );
  };

  const handleReject = (id: string) => {
    setLeaveRequests(
      leaveRequests.map((req: LeaveRequest) =>
        req.id === id
          ? {
              ...req,
              status: 'rejected' as LeaveStatus,
              approvedBy: user?.id,
              approvedAt: new Date().toISOString(),
            }
          : req
      )
    );
  };

  const handleSubmit = (id: string) => {
    setLeaveRequests(
      leaveRequests.map((req: LeaveRequest) =>
        req.id === id
          ? {
              ...req,
              status: 'pending' as LeaveStatus,
              submittedAt: new Date().toISOString(),
            }
          : req
      )
    );
  };

  const getStatusBadge = (status: LeaveStatus) => {
    const styles = {
      draft: 'bg-gray-100 text-gray-700',
      pending: 'bg-yellow-100 text-yellow-700',
      approved: 'bg-green-100 text-green-700',
      rejected: 'bg-red-100 text-red-700',
    };
    return (
      <span className={`px-3 py-1 rounded-full text-xs font-medium ${styles[status]}`}>
        {status}
      </span>
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Leave Management</h1>
          <p className="text-gray-600 mt-1">Manage leave requests and approvals</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="flex items-center px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
        >
          <Plus className="h-5 w-5 mr-2" />
          Request Leave
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
        <div className="flex items-center space-x-4">
          <Filter className="h-5 w-5 text-gray-400" />
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value as LeaveStatus | 'all')}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
          >
            <option value="all">All Status</option>
            <option value="draft">Draft</option>
            <option value="pending">Pending</option>
            <option value="approved">Approved</option>
            <option value="rejected">Rejected</option>
          </select>
        </div>
      </div>

      {/* Leave Requests */}
      <div className="grid grid-cols-1 gap-4">
        {filteredRequests.map((request) => (
          <div
            key={request.id}
            className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow"
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-3">
                  <div className="p-2 bg-primary-100 rounded-lg">
                    <Calendar className="h-5 w-5 text-primary-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">{request.employeeName}</h3>
                    <p className="text-sm text-gray-600">
                      {request.leaveType} Leave • {request.days} day(s)
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Start Date</p>
                    <p className="text-sm font-medium text-gray-900">
                      {format(new Date(request.startDate), 'MMM dd, yyyy')}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 mb-1">End Date</p>
                    <p className="text-sm font-medium text-gray-900">
                      {format(new Date(request.endDate), 'MMM dd, yyyy')}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Duration</p>
                    <p className="text-sm font-medium text-gray-900">
                      {differenceInDays(new Date(request.endDate), new Date(request.startDate)) + 1}{' '}
                      days
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Status</p>
                    {getStatusBadge(request.status)}
                  </div>
                </div>

                <div className="mb-4">
                  <p className="text-xs text-gray-500 mb-1">Reason</p>
                  <p className="text-sm text-gray-900">{request.reason}</p>
                </div>

                {request.submittedAt && (
                  <p className="text-xs text-gray-500">
                    Submitted: {format(new Date(request.submittedAt), 'MMM dd, yyyy HH:mm')}
                  </p>
                )}
              </div>

              <div className="flex flex-col space-y-2 ml-4">
                {request.status === 'draft' && (
                  <button
                    onClick={() => handleSubmit(request.id)}
                    className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 text-sm font-medium transition-colors"
                  >
                    Submit
                  </button>
                )}
                {request.status === 'pending' && user?.role !== 'Employee' && (
                  <>
                    <button
                      onClick={() => handleApprove(request.id)}
                      className="flex items-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 text-sm font-medium transition-colors"
                    >
                      <CheckCircle className="h-4 w-4 mr-2" />
                      Approve
                    </button>
                    <button
                      onClick={() => handleReject(request.id)}
                      className="flex items-center px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 text-sm font-medium transition-colors"
                    >
                      <XCircle className="h-4 w-4 mr-2" />
                      Reject
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredRequests.length === 0 && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center">
          <Calendar className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-600">No leave requests found</p>
        </div>
      )}

      {/* Request Leave Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-xl max-w-2xl w-full">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-2xl font-bold text-gray-900">Request Leave</h2>
            </div>
            <div className="p-6">
              <p className="text-gray-600">Leave request form will be implemented here</p>
              <p className="text-sm text-gray-500 mt-2">
                This is a mock interface. Form fields and validation will be added when connecting to backend.
              </p>
            </div>
            <div className="p-6 border-t border-gray-200 flex justify-end space-x-3">
              <button
                onClick={() => setShowModal(false)}
                className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                onClick={() => setShowModal(false)}
                className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700"
              >
                Submit Request
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

