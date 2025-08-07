import { useState } from 'react';

export default function AssigneeDropdown({ 
  selectedAssignee, 
  setSelectedAssignee, 
  activeModal, 
  setActiveModal 
}) {
  const [assigneeOptions, setAssigneeOptions] = useState([
    { id: 'ni-indan', name: 'ni.indan Project lead', avatar: '👤', selected: true },
    { id: 'Frontend', name: 'Praneeth Frontend Developer', avatar: '👤', selected: false },
    { id: 'Backend', name: 'Booby Backend Developer', avatar: '👤', selected: false },
    { id: 'Designer', name: 'Pranay Designer', avatar: '👤', selected: false },
    { id: 'QA', name: 'Jamuna QA Engineer', avatar: '👤', selected: false },
    { id: 'DevOps', name: 'Pranitha DevOps Engineer', avatar: '👤', selected: false },
    { id: 'Product Manager', name: 'Rahul Product Manager', avatar: '👤', selected: false },
    { id: 'Scrum Master', name: 'Sohan Scrum Master', avatar: '👤', selected: false },
  ]);

  const handleAssigneeToggle = (option) => {
    const updatedOptions = assigneeOptions.map(opt => 
      opt.id === option.id ? { ...opt, selected: !opt.selected } : opt
    );
    setAssigneeOptions(updatedOptions);
    
    const selectedOptions = updatedOptions.filter(opt => opt.selected);
    const selectedNames = selectedOptions.map(opt => opt.name).join(', ');
    setSelectedAssignee(selectedNames || 'No assignee');
  };

  return (
    <div className="relative">
      <button
        className="px-3 py-1 text-sm rounded-md border border-gray-300 bg-white text-gray-700 hover:bg-gray-50 flex items-center space-x-2 h-8"
        onClick={() => setActiveModal(activeModal === 'assignee' ? null : 'assignee')}
      >
        <div className="w-4 h-4 rounded-full bg-gray-300 flex items-center justify-center text-xs">
          👤
        </div>
        <span>{selectedAssignee}</span>
      </button>

      {activeModal === 'assignee' && (
        <div className="absolute top-12 left-0 z-60">
          <div className="bg-white rounded-lg shadow-lg w-80 max-h-96 overflow-y-auto border">
            <div className="p-2">
              {assigneeOptions.map((option) => (
                <div
                  key={option.id}
                  className="flex items-center space-x-3 p-2 rounded cursor-pointer hover:bg-gray-50"
                  onClick={() => handleAssigneeToggle(option)}
                >
                  <input
                    type="checkbox"
                    checked={option.selected}
                    onChange={() => handleAssigneeToggle(option)}
                    className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500"
                  />
                  <div className="w-6 h-6 rounded-full bg-gray-300 flex items-center justify-center text-xs">
                    {option.avatar}
                  </div>
                  <span className="text-sm">{option.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
