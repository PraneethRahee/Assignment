import { useState } from 'react';
import { Input } from './ui/input';
import { X } from 'lucide-react';
import CalendarWidget from './CalendarWidget';

export default function DatePickerModal({ activeModal, setActiveModal, type, selectedDate, onDateChange }) {
  const [selectedDateGranularity, setSelectedDateGranularity] = useState('Day');

  const dateGranularities = ['Day', 'Month', 'Quarter', 'Half-year', 'Year'];

  const handleDateSelection = (newDateValue) => {
    onDateChange(newDateValue);
    setActiveModal(null);
  };

  if (!type || (activeModal !== 'start' && activeModal !== 'target')) {
    return null;
  }

  return (
    <div className="absolute top-12 left-0 z-60">
      <div className="bg-white rounded-lg shadow-lg w-80 max-h-96 overflow-y-auto border">
        <div className="p-4 border-b flex items-center justify-between">
          <span className="text-sm font-medium">{type === 'start' ? 'Start date' : 'Target date'}</span>
          <button 
            onClick={() => setActiveModal(null)}
            className="p-1 hover:bg-gray-100 rounded"
          >
            <X className="w-4 h-4 text-gray-500" />
          </button>
        </div>
        <div className="p-4">
          <Input
            value={selectedDate || ''}
            onChange={(e) => onDateChange(e.target.value)}
            placeholder="Select a date..."
            className="mb-4"
          />

          <div className="flex space-x-1 mb-4">
            {dateGranularities.map((granularity) => (
              <button
                key={granularity}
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
            onDateSelect={handleDateSelection}
            setSelectedDateGranularity={setSelectedDateGranularity}
          />
        </div>
      </div>
    </div>
  );
}
