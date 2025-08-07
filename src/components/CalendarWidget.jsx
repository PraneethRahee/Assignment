import { useState } from 'react';

export default function CalendarWidget({ selectedDateGranularity, onDateSelect }) {
  const [currentMonth, setCurrentMonth] = useState('August 2025');
  const [currentYear, setCurrentYear] = useState(2025);
  const [selectedDay, setSelectedDay] = useState(4);

  const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

  const navigateMonth = (direction) => {
    const currentMonthIndex = months.findIndex(m => currentMonth.includes(m));
    let newMonthIndex, newYear;
    
    if (direction === 'prev') {
      newMonthIndex = currentMonthIndex === 0 ? 11 : currentMonthIndex - 1;
      newYear = currentMonthIndex === 0 ? currentYear - 1 : currentYear;
    } else {
      newMonthIndex = currentMonthIndex === 11 ? 0 : currentMonthIndex + 1;
      newYear = currentMonthIndex === 11 ? currentYear + 1 : currentYear;
    }
    
    setCurrentMonth(`${months[newMonthIndex]} ${newYear}`);
    setCurrentYear(newYear);
  };

  const handleDayClick = (day) => {
    setSelectedDay(day);
    const currentMonthIndex = months.findIndex(m => currentMonth.includes(m));
    const monthName = months[currentMonthIndex];
    
    let dateValue = '';
    const quarter = Math.ceil((currentMonthIndex + 1) / 3);
    const half = currentMonthIndex < 6 ? 'H1' : 'H2';
    
    switch(selectedDateGranularity) {
      case 'Day':
        dateValue = `${monthName} ${currentYear}, ${day}/${(currentMonthIndex + 1).toString().padStart(2, '0')}/${currentYear}`;
        break;
      case 'Month':
        dateValue = `${monthName} ${currentYear}`;
        break;
      case 'Quarter':
        dateValue = `Q${quarter}, ${currentYear}`;
        break;
      case 'Half-year':
        dateValue = `${half}, ${currentYear}`;
        break;
      case 'Year':
        dateValue = `${currentYear}`;
        break;
      default:
        dateValue = `${monthName} ${currentYear}, ${day}/${(currentMonthIndex + 1).toString().padStart(2, '0')}/${currentYear}`;
    }
    
    onDateSelect(dateValue);
  };

  const renderCalendarView = () => {
    if (selectedDateGranularity === 'Day') {
      return (
        <>
          <div className="flex items-center justify-between mb-4">
            <button
              className="p-1 hover:bg-gray-100 rounded"
              onClick={() => navigateMonth('prev')}
            >
              ‹
            </button>
            <span className="text-sm font-medium">{currentMonth}</span>
            <button
              className="p-1 hover:bg-gray-100 rounded"
              onClick={() => navigateMonth('next')}
            >
              ›
            </button>
          </div>

          <div className="grid grid-cols-7 gap-1 text-xs">
            {['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'].map(day => (
              <div key={day} className="p-2 text-center text-gray-500">{day}</div>
            ))}

            {Array.from({ length: 31 }, (_, i) => i + 1).map(day => (
              <button
                key={day}
                className={`p-2 text-center text-xs rounded ${
                  day === selectedDay
                    ? 'bg-blue-600 text-white'
                    : 'hover:bg-gray-100'
                }`}
                onClick={() => handleDayClick(day)}
              >
                {day}
              </button>
            ))}
          </div>
        </>
      );
    }

    if (selectedDateGranularity === 'Month') {
      return (
        <div className="grid grid-cols-3 gap-2">
          {months.map((month) => (
            <button
              key={month}
              className={`p-3 text-center text-sm rounded border ${
                currentMonth.includes(month)
                  ? 'bg-blue-600 text-white border-blue-600'
                  : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
              }`}
              onClick={() => {
                setCurrentMonth(`${month} ${currentYear}`);
                const dateValue = `${month} ${currentYear}`;
                onDateSelect(dateValue);
              }}
            >
              {month}
            </button>
          ))}
        </div>
      );
    }

    if (selectedDateGranularity === 'Quarter') {
      return (
        <div className="grid grid-cols-2 gap-2">
          {['Q1', 'Q2', 'Q3', 'Q4'].map((quarter) => (
            <button
              key={quarter}
              className="p-3 text-center text-sm rounded border bg-white text-gray-700 border-gray-300 hover:bg-gray-50"
              onClick={() => {
                const dateValue = `${quarter}, ${currentYear}`;
                onDateSelect(dateValue);
              }}
            >
              {quarter} {currentYear}
            </button>
          ))}
        </div>
      );
    }

    if (selectedDateGranularity === 'Half-year') {
      return (
        <div className="grid grid-cols-2 gap-2">
          {['H1', 'H2'].map((half) => (
            <button
              key={half}
              className="p-3 text-center text-sm rounded border bg-white text-gray-700 border-gray-300 hover:bg-gray-50"
              onClick={() => {
                const dateValue = `${half}, ${currentYear}`;
                onDateSelect(dateValue);
              }}
            >
              {half} {currentYear}
            </button>
          ))}
        </div>
      );
    }

    if (selectedDateGranularity === 'Year') {
      return (
        <div className="grid grid-cols-3 gap-2">
          {Array.from({ length: 9 }, (_, i) => currentYear - 4 + i).map((year) => (
            <button
              key={year}
              className={`p-3 text-center text-sm rounded border ${
                year === currentYear
                  ? 'bg-blue-600 text-white border-blue-600'
                  : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
              }`}
              onClick={() => {
                setCurrentYear(year);
                const dateValue = `${year}`;
                onDateSelect(dateValue);
              }}
            >
              {year}
            </button>
          ))}
        </div>
      );
    }
  };

  return (
    <div className="calendar">
      {renderCalendarView()}
    </div>
  );
}
