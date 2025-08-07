import { CheckCircle } from 'lucide-react';

export default function PriorityDropdown({ 
  selectedPriority, 
  setSelectedPriority, 
  priorityIcon, 
  setPriorityIcon, 
  activeModal, 
  setActiveModal 
}) {
  const priorityOptions = [
    { id: 'no-priority', name: 'No priority', icon: '---', number: 0, color: 'bg-gray-50 text-gray-700 border-gray-200' },
    { id: 'urgent', name: 'Urgent', icon: '!', number: 1, color: 'bg-red-50 text-red-700 border-red-200' },
    { id: 'high', name: 'High', icon: '|||', number: 2, color: 'bg-orange-50 text-orange-700 border-orange-200' },
    { id: 'medium', name: 'Medium', icon: '||', number: 3, color: 'bg-yellow-50 text-yellow-700 border-yellow-200' },
    { id: 'low', name: 'Low', icon: '|', number: 4, color: 'bg-green-50 text-green-700 border-green-200' }
  ];

  const handlePrioritySelect = (option) => {
    setSelectedPriority(option.name);
    setPriorityIcon(option.icon);
    setActiveModal(null);
  };

  return (
    <div className="relative">
      <button
        className={`px-3 py-1 text-sm rounded-md border transition-colors flex items-center space-x-2 h-8 ${
          selectedPriority === 'No priority'
            ? 'border-gray-500 bg-gray-50 text-gray-700'
            : 'border-gray-300 bg-white text-gray-700 hover:bg-gray-50'
        }`}
        onClick={() => setActiveModal(activeModal === 'priority' ? null : 'priority')}
      >
        <span className="text-lg">{priorityIcon}</span>
        <span>{selectedPriority}</span>
      </button>

      {activeModal === 'priority' && (
        <div className="absolute top-12 left-0 z-60">
          <div className="bg-white rounded-lg shadow-lg w-80 max-h-96 overflow-y-auto border">
            <div className="p-4 border-b">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Change priority...</span>
                <div className="flex items-center space-x-2">
                  <span className="text-xs text-gray-500">P</span>
                  <span className="text-xs">then</span>
                  <span className="text-xs text-gray-500">P</span>
                </div>
              </div>
            </div>
            <div className="p-2">
              {priorityOptions.map((option) => (
                <div
                  key={option.id}
                  className={`flex items-center justify-between p-2 rounded cursor-pointer border-l-4 ${
                    selectedPriority === option.name ? option.color : 'hover:bg-gray-50 border-l-transparent'
                  }`}
                  onClick={() => handlePrioritySelect(option)}
                >
                  <div className="flex items-center space-x-3">
                    <span className="text-lg">{option.icon}</span>
                    <span className="text-sm">{option.name}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    {selectedPriority === option.name && <CheckCircle className="w-4 h-4" />}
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
