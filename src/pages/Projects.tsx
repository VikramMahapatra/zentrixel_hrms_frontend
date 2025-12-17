import { useState } from 'react';
import { Plus, FolderKanban, Users, Calendar, CheckCircle, Clock, AlertCircle } from 'lucide-react';
import { mockProjects, mockTasks } from '@/services/mockData';
import { Project, Task, TaskStatus } from '@/types';
import { format } from 'date-fns';
import { useAuth } from '@/context/AuthContext';

export default function Projects() {
  const { user } = useAuth();
  const [projects] = useState<Project[]>(mockProjects);
  const [tasks] = useState<Task[]>(mockTasks);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [showProjectModal, setShowProjectModal] = useState(false);
  const [showTaskModal, setShowTaskModal] = useState(false);

  const projectTasks = selectedProject
    ? tasks.filter((task) => task.projectId === selectedProject.id)
    : [];

  const getStatusBadge = (status: TaskStatus | 'active' | 'completed' | 'on_hold') => {
    const styles = {
      todo: 'bg-gray-100 text-gray-700',
      in_progress: 'bg-blue-100 text-blue-700',
      completed: 'bg-green-100 text-green-700',
      active: 'bg-green-100 text-green-700',
      on_hold: 'bg-yellow-100 text-yellow-700',
    };
    return (
      <span className={`px-3 py-1 rounded-full text-xs font-medium ${styles[status]}`}>
        {status.replace('_', ' ')}
      </span>
    );
  };

  const getPriorityBadge = (priority: 'low' | 'medium' | 'high') => {
    const styles = {
      low: 'bg-gray-100 text-gray-700',
      medium: 'bg-yellow-100 text-yellow-700',
      high: 'bg-red-100 text-red-700',
    };
    const icons = {
      low: AlertCircle,
      medium: Clock,
      high: AlertCircle,
    };
    const Icon = icons[priority];
    return (
      <span className={`px-2 py-1 rounded-full text-xs font-medium flex items-center ${styles[priority]}`}>
        <Icon className="h-3 w-3 mr-1" />
        {priority}
      </span>
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Projects & Tasks</h1>
          <p className="text-gray-600 mt-1">Manage projects and assign tasks to team members</p>
        </div>
        <div className="flex space-x-3">
          <button
            onClick={() => {
              setSelectedProject(null);
              setShowTaskModal(true);
            }}
            className="flex items-center px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
          >
            <Plus className="h-5 w-5 mr-2" />
            Create Task
          </button>
          <button
            onClick={() => setShowProjectModal(true)}
            className="flex items-center px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
          >
            <Plus className="h-5 w-5 mr-2" />
            Create Project
          </button>
        </div>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project) => (
          <div
            key={project.id}
            className={`bg-white rounded-xl shadow-sm border-2 p-6 cursor-pointer transition-all hover:shadow-md ${
              selectedProject?.id === project.id
                ? 'border-primary-500 bg-primary-50'
                : 'border-gray-200'
            }`}
            onClick={() => setSelectedProject(project)}
          >
            <div className="flex items-start justify-between mb-4">
              <div className="p-2 bg-primary-100 rounded-lg">
                <FolderKanban className="h-6 w-6 text-primary-600" />
              </div>
              {getStatusBadge(project.status)}
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">{project.name}</h3>
            <p className="text-sm text-gray-600 mb-4 line-clamp-2">{project.description}</p>
            <div className="space-y-2 text-sm text-gray-600">
              <div className="flex items-center">
                <Users className="h-4 w-4 mr-2" />
                <span>Manager: {project.managerName}</span>
              </div>
              <div className="flex items-center">
                <Calendar className="h-4 w-4 mr-2" />
                <span>
                  {format(new Date(project.startDate), 'MMM dd, yyyy')}
                  {project.endDate && ` - ${format(new Date(project.endDate), 'MMM dd, yyyy')}`}
                </span>
              </div>
              <div className="flex items-center">
                <Users className="h-4 w-4 mr-2" />
                <span>{project.assignedEmployees.length} team members</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Tasks for Selected Project */}
      {selectedProject && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Tasks - {selectedProject.name}</h2>
              <p className="text-gray-600 mt-1">
                {projectTasks.length} task{projectTasks.length !== 1 ? 's' : ''} in this project
              </p>
            </div>
            <button
              onClick={() => setShowTaskModal(true)}
              className="flex items-center px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
            >
              <Plus className="h-5 w-5 mr-2" />
              Add Task
            </button>
          </div>

          {projectTasks.length > 0 ? (
            <div className="space-y-4">
              {projectTasks.map((task) => (
                <div
                  key={task.id}
                  className="p-4 bg-gray-50 rounded-lg border border-gray-200 hover:bg-gray-100 transition-colors"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <h3 className="text-lg font-semibold text-gray-900">{task.name}</h3>
                        {getStatusBadge(task.status)}
                        {getPriorityBadge(task.priority)}
                      </div>
                      <p className="text-sm text-gray-600 mb-3">{task.description}</p>
                      <div className="flex items-center space-x-4 text-sm text-gray-600">
                        <div className="flex items-center">
                          <Users className="h-4 w-4 mr-2" />
                          <span>Assigned to: {task.assignedToName}</span>
                        </div>
                        {task.dueDate && (
                          <div className="flex items-center">
                            <Calendar className="h-4 w-4 mr-2" />
                            <span>Due: {format(new Date(task.dueDate), 'MMM dd, yyyy')}</span>
                          </div>
                        )}
                        {task.estimatedHours && (
                          <div className="flex items-center">
                            <Clock className="h-4 w-4 mr-2" />
                            <span>{task.estimatedHours} hrs estimated</span>
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="ml-4">
                      <button className="text-primary-600 hover:text-primary-900">
                        <CheckCircle className="h-5 w-5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <FolderKanban className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600">No tasks in this project yet</p>
            </div>
          )}
        </div>
      )}

      {/* Create Project Modal */}
      {showProjectModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-xl max-w-2xl w-full">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-2xl font-bold text-gray-900">Create Project</h2>
            </div>
            <div className="p-6">
              <p className="text-gray-600">Project creation form will be implemented here</p>
              <p className="text-sm text-gray-500 mt-2">
                This is a mock interface. Form fields and validation will be added when connecting to backend.
              </p>
            </div>
            <div className="p-6 border-t border-gray-200 flex justify-end space-x-3">
              <button
                onClick={() => setShowProjectModal(false)}
                className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                onClick={() => setShowProjectModal(false)}
                className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700"
              >
                Create Project
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Create Task Modal */}
      {showTaskModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-xl max-w-2xl w-full">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-2xl font-bold text-gray-900">Create Task</h2>
            </div>
            <div className="p-6">
              <p className="text-gray-600">Task creation form will be implemented here</p>
              <p className="text-sm text-gray-500 mt-2">
                This is a mock interface. Form fields and validation will be added when connecting to backend.
              </p>
            </div>
            <div className="p-6 border-t border-gray-200 flex justify-end space-x-3">
              <button
                onClick={() => setShowTaskModal(false)}
                className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                onClick={() => setShowTaskModal(false)}
                className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700"
              >
                Create Task
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

