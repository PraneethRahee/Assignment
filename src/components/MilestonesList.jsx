import { Calendar, ChevronDown } from 'lucide-react';

export default function MilestonesList({ milestones }) {
  if (!milestones || milestones.length === 0) {
    return null;
  }

  return (
    <div className="space-y-2">
      {milestones.map((milestone) => (
        <div key={milestone.id} className="bg-gray-50 rounded-lg p-3 border">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-3 h-3 border border-gray-400 rounded-sm transform rotate-45"></div>
              <div>
                <h4 className="text-sm font-medium text-gray-900">{milestone.name}</h4>
                {milestone.description && (
                  <p className="text-xs text-gray-600 mt-1">{milestone.description}</p>
                )}
                {milestone.date && (
                  <div className="flex items-center space-x-1 mt-1">
                    <Calendar className="w-3 h-3 text-gray-500" />
                    <span className="text-xs text-gray-500">{milestone.date}</span>
                  </div>
                )}
              </div>
            </div>
            <button className="p-1 hover:bg-gray-200 rounded">
              <ChevronDown className="w-4 h-4 text-gray-400" />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}