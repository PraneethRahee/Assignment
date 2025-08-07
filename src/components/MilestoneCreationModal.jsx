import { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Plus, Calendar } from 'lucide-react';
import CalendarWidget from './CalendarWidget';

export default function MilestoneCreationModal({ isOpen, onClose, onCreateMilestone }) {
  const [milestoneName, setMilestoneName] = useState('');
  const [milestoneDescription, setMilestoneDescription] = useState('');
  const [milestoneDate, setMilestoneDate] = useState('');
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [selectedDateGranularity, setSelectedDateGranularity] = useState('Day');

  const handleCreateMilestone = () => {
    if (milestoneName.trim()) {
      const milestone = {
        id: Date.now().toString(),
        name: milestoneName,
        description: milestoneDescription,
        date: milestoneDate
      };
      onCreateMilestone(milestone);
      setMilestoneName('');
      setMilestoneDescription('');
      setMilestoneDate('');
      setShowDatePicker(false);
      onClose();
    }
  };

  const handleDateSelect = (dateValue) => {
    setMilestoneDate(dateValue);
    setShowDatePicker(false);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center z-60">
      <div className="bg-white rounded-lg shadow-lg w-96 border">
        <button
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
          onClick={onClose}
        >
          ✕
        </button>
        <div className="p-4 border-b">
          <span className="text-lg font-medium">Create milestone</span>
        </div>
        <div className="p-4 space-y-4">
          <div>
            <label className="text-sm font-medium text-gray-700">Milestone name</label>
            <div className="flex items-center space-x-2 mt-1">
              <div className="w-3 h-3 border border-gray-400 rounded-sm transform rotate-45"></div>
              <Input 
                placeholder="Enter milestone name" 
                className="flex-1"
                value={milestoneName}
                onChange={(e) => setMilestoneName(e.target.value)}
              />
              <button className="p-1 hover:bg-gray-100 rounded">
                <Plus className="w-4 h-4 text-gray-400" />
              </button>
            </div>
          </div>

          <div>
            <label className="text-sm font-medium text-gray-700">Description</label>
            <Textarea 
              placeholder="Add a description..." 
              className="mt-1"
              value={milestoneDescription}
              onChange={(e) => setMilestoneDescription(e.target.value)}
            />
          </div>

          <div className="relative">
            <label className="text-sm font-medium text-gray-700">Date</label>
            <div className="flex items-center space-x-2 mt-1">
              <Input
                value={milestoneDate}
                onChange={(e) => setMilestoneDate(e.target.value)}
                placeholder="Select a date..."
                className="flex-1"
              />
              <button 
                type="button"
                className="p-2 hover:bg-gray-100 rounded border border-gray-300"
                onClick={() => setShowDatePicker(!showDatePicker)}
              >
                <Calendar className="w-4 h-4 text-gray-600" />
              </button>
            </div>
            
            {showDatePicker && (
              <div className="absolute top-full left-0 mt-2 z-50 bg-white rounded-lg shadow-lg border w-80">
                <div className="p-4">
                  <div className="flex space-x-1 mb-4">
                    {['Day', 'Month', 'Quarter', 'Half-year', 'Year'].map((granularity) => (
                      <button
                        key={granularity}
                        type="button"
                        className={`px-3 py-1 text-xs rounded ${
                          selectedDateGranularity === granularity
                            ? 'bg-blue-600 text-white'
                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                        }`}
                        onClick={() => setSelectedDateGranularity(granularity)}
                      >
                        {granularity}
                      </button>
                    ))}
                  </div>
                  <CalendarWidget 
                    selectedDateGranularity={selectedDateGranularity}
                    onDateSelect={handleDateSelect}
                    setSelectedDateGranularity={setSelectedDateGranularity}
                  />
                </div>
              </div>
            )}
          </div>

          <div className="flex justify-end space-x-3 pt-4">
            <Button
              variant="outline"
              onClick={onClose}
              className="border-gray-300 text-gray-700 hover:bg-gray-50"
            >
              Cancel
            </Button>
            <Button
              className="bg-blue-600 hover:bg-blue-700 text-white"
              onClick={handleCreateMilestone}
            >
              Add milestone
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
