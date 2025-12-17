import { Info } from 'lucide-react';
import { DEFAULT_ROLES, DEFAULT_DEPARTMENTS, DEFAULT_LEAVE_TYPES } from '@/constants/defaults';

/**
 * Component to display default system data information
 * Can be used in admin panels or documentation
 */
export default function DefaultDataInfo() {
  return (
    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
      <div className="flex items-start">
        <Info className="h-5 w-5 text-blue-600 mt-0.5 mr-3 flex-shrink-0" />
        <div className="flex-1">
          <h3 className="text-sm font-semibold text-blue-900 mb-2">System Default Data</h3>
          <div className="space-y-2 text-xs text-blue-800">
            <div>
              <span className="font-medium">Roles:</span>{' '}
              {DEFAULT_ROLES.join(', ')}
            </div>
            <div>
              <span className="font-medium">Departments:</span>{' '}
              {DEFAULT_DEPARTMENTS.join(', ')}
            </div>
            <div>
              <span className="font-medium">Leave Types:</span>{' '}
              {DEFAULT_LEAVE_TYPES.join(', ')}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

