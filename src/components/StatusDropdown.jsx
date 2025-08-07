import { CheckCircle } from 'lucide-react';

export default function StatusDropdown({ 
  selectedStatus, 
  setSelectedStatus, 
  statusIcon, 
  setStatusIcon, 
  activeModal, 
  setActiveModal 
}) {
  const statusOptions = [
    { id: 'backlog', name: 'Backlog', icon: '○', number: 1, color: 'bg-orange-50 text-orange-700 border-orange-200' },
    { id: 'planned', name: 'Planned', icon: '⬡', number: 2, color: 'bg-blue-50 text-blue-700 border-blue-200' },
    { id: 'in-progress', name: 'In Progress', icon: '⬡', number: 3, color: 'bg-yellow-50 text-yellow-700 border-yellow-200' },
    { id: 'completed', name: 'Completed', icon: '✓', number: 4, color: 'bg-green-50 text-green-700 border-green-200' },
    { id: 'canceled', name: 'Canceled', icon: '✗', number: 5, color: 'bg-red-50 text-red-700 border-red-200' }
  ];

  const handleStatusSelect = (option) => {
    setSelectedStatus(option.name);
    setStatusIcon(option.icon);
    setActiveModal(null);
  };

  return (
    <div className="relative">
      <button
        className={`px-3 py-1 text-sm rounded-md border transition-colors flex items-center space-x-2 h-8 ${
          selectedStatus === 'Backlog'
            ? 'border-orange-500 bg-orange-50 text-orange-700'
            : 'border-gray-300 bg-white text-gray-700 hover:bg-gray-50'
        }`}
        onClick={() => setActiveModal(activeModal === 'status' ? null : 'status')}
      >
        <span className="text-lg">{statusIcon}</span>
        <span>{selectedStatus}</span>
      </button>

      {activeModal === 'status' && (
        <div className="absolute top-12 left-0 z-60">
          <div className="bg-white rounded-lg shadow-lg w-80 max-h-96 overflow-y-auto border">
            <div className="p-4 border-b">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Change status...</span>
                <div className="flex items-center space-x-2">
                  <span className="text-xs text-gray-500">P</span>
                  <span className="text-xs">then</span>
                  <span className="text-xs text-gray-500">S</span>
                </div>
              </div>
            </div>
            <div className="p-2">
              {statusOptions.map((option) => (
                <div
                  key={option.id}
                  className={`flex items-center justify-between p-2 rounded cursor-pointer border-l-4 ${
                    selectedStatus === option.name ? option.color : 'hover:bg-gray-50 border-l-transparent'
                  }`}
                  onClick={() => handleStatusSelect(option)}
                >
                  <div className="flex items-center space-x-3">
                    <span className="text-lg">{option.icon}</span>
                    <span className="text-sm">{option.name}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    {selectedStatus === option.name && <CheckCircle className="w-4 h-4" />}
                    <span className="text-xs text-gray-500">{option.number}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
