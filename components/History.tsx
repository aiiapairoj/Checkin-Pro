
import React from 'react';
import { CheckInRecord } from '../types';
import { CalendarIcon, ClockIcon, LogoutIcon } from './icons/Icons';

interface HistoryProps {
  records: CheckInRecord[];
}

const History: React.FC<HistoryProps> = ({ records }) => {
  const sortedRecords = [...records].sort((a, b) => b.checkInTime.getTime() - a.checkInTime.getTime());

  const formatTime = (date: Date | null): string => {
    if (!date) return '--:--';
    return date.toLocaleTimeString('th-TH', { hour: '2-digit', minute: '2-digit' });
  };
  
  const formatDate = (date: Date): string => {
    return date.toLocaleDateString('th-TH', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  };

  const calculateDuration = (start: Date, end: Date | null): string => {
    if (!end) return 'ยังไม่ลงเวลาออก';
    const diffMs = end.getTime() - start.getTime();
    const hours = Math.floor(diffMs / 3600000);
    const minutes = Math.floor((diffMs % 3600000) / 60000);
    return `${hours} ชม. ${minutes} นาที`;
  };

  return (
    <div className="animate-fade-in">
      <h1 className="text-3xl font-bold text-gray-800 mb-6 flex items-center">
        <CalendarIcon className="w-8 h-8 mr-3 text-indigo-500"/>
        ประวัติการลงเวลา
      </h1>
      {sortedRecords.length === 0 ? (
        <p className="text-center text-gray-500 mt-10">ไม่พบข้อมูลการลงเวลา</p>
      ) : (
        <ul className="space-y-4">
          {sortedRecords.map((record) => (
            <li key={record.id} className="bg-white p-4 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300">
              <div className="flex justify-between items-center mb-2">
                <p className="font-bold text-lg text-gray-700">{formatDate(record.checkInTime)}</p>
                <p className="text-sm text-gray-500 font-medium">{calculateDuration(record.checkInTime, record.checkOutTime)}</p>
              </div>
              <div className="border-t border-gray-200 mt-2 pt-2 flex justify-between items-center text-gray-600">
                <div className="flex items-center">
                  <ClockIcon className="w-5 h-5 mr-2 text-green-500"/>
                  <span>เข้า: {formatTime(record.checkInTime)}</span>
                </div>
                <div className="flex items-center">
                  <LogoutIcon className="w-5 h-5 mr-2 text-red-500"/>
                  <span>ออก: {formatTime(record.checkOutTime)}</span>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default History;
