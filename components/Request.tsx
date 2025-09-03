
import React, { useState } from 'react';
import { LeaveRequest, OtRequest } from '../types';

interface RequestProps {
  onAddLeaveRequest: (req: Omit<LeaveRequest, 'id' | 'status' | 'userId' | 'userName'>) => void;
  onAddOtRequest: (req: Omit<OtRequest, 'id' | 'status' | 'userId' | 'userName'>) => void;
}

const Request: React.FC<RequestProps> = ({ onAddLeaveRequest, onAddOtRequest }) => {
  const [activeTab, setActiveTab] = useState<'leave' | 'ot'>('leave');
  
  // Leave form state
  const [leaveType, setLeaveType] = useState('ลากิจ');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [leaveReason, setLeaveReason] = useState('');

  // OT form state
  const [otDate, setOtDate] = useState('');
  const [otHours, setOtHours] = useState<number>(1);
  const [otReason, setOtReason] = useState('');

  const handleLeaveSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!startDate || !endDate || !leaveReason) {
      alert('กรุณากรอกข้อมูลให้ครบถ้วน');
      return;
    }
    onAddLeaveRequest({
      type: leaveType,
      startDate: new Date(startDate),
      endDate: new Date(endDate),
      reason: leaveReason,
    });
    // Reset form
    setLeaveType('ลากิจ');
    setStartDate('');
    setEndDate('');
    setLeaveReason('');
  };

  const handleOtSubmit = (e: React.FormEvent) => {
    e.preventDefault();
     if (!otDate || !otReason || otHours <= 0) {
      alert('กรุณากรอกข้อมูลให้ครบถ้วน');
      return;
    }
    onAddOtRequest({
      date: new Date(otDate),
      hours: otHours,
      reason: otReason,
    });
    // Reset form
    setOtDate('');
    setOtHours(1);
    setOtReason('');
  };


  const InputField = ({ id, label, type, value, onChange, required = true }: {id: string; label: string; type: string; value: string | number; onChange: (e: React.ChangeEvent<HTMLInputElement>) => void; required?: boolean}) => (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
      <input id={id} type={type} value={value} onChange={onChange} required={required} className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500" />
    </div>
  );

  const TextAreaField = ({ id, label, value, onChange, required = true }: {id: string; label: string; value: string; onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void; required?: boolean}) => (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
      <textarea id={id} value={value} onChange={onChange} required={required} rows={3} className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"></textarea>
    </div>
  );
  
  const SelectField = ({ id, label, value, onChange, children }: { id: string; label: string; value: string; onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void; children: React.ReactNode}) => (
     <div>
      <label htmlFor={id} className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
      <select id={id} value={value} onChange={onChange} className="w-full px-3 py-2 border border-gray-300 bg-white rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500">
        {children}
      </select>
    </div>
  );


  return (
    <div className="animate-fade-in">
       <h1 className="text-3xl font-bold text-gray-800 mb-6">ส่งคำขอ</h1>
      <div className="flex border-b border-gray-200 mb-6">
        <button
          className={`px-4 py-2 text-lg font-semibold transition-colors duration-300 ${activeTab === 'leave' ? 'border-b-2 border-indigo-500 text-indigo-600' : 'text-gray-500'}`}
          onClick={() => setActiveTab('leave')}
        >
          ขอลา
        </button>
        <button
          className={`px-4 py-2 text-lg font-semibold transition-colors duration-300 ${activeTab === 'ot' ? 'border-b-2 border-indigo-500 text-indigo-600' : 'text-gray-500'}`}
          onClick={() => setActiveTab('ot')}
        >
          ขอ OT
        </button>
      </div>

      {activeTab === 'leave' && (
        <form onSubmit={handleLeaveSubmit} className="space-y-4 p-4 bg-white rounded-xl shadow-md">
          <SelectField id="leaveType" label="ประเภทการลา" value={leaveType} onChange={(e) => setLeaveType(e.target.value)}>
             <option>ลากิจ</option>
             <option>ลาป่วย</option>
             <option>ลาพักร้อน</option>
          </SelectField>
          <InputField id="startDate" label="วันที่เริ่ม" type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} />
          <InputField id="endDate" label="วันที่สิ้นสุด" type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} />
          <TextAreaField id="leaveReason" label="เหตุผล" value={leaveReason} onChange={(e) => setLeaveReason(e.target.value)} />
          <button type="submit" className="w-full bg-indigo-600 text-white font-bold py-3 px-4 rounded-md hover:bg-indigo-700 transition-colors duration-300">ส่งคำขอลา</button>
        </form>
      )}

      {activeTab === 'ot' && (
        <form onSubmit={handleOtSubmit} className="space-y-4 p-4 bg-white rounded-xl shadow-md">
          <InputField id="otDate" label="วันที่" type="date" value={otDate} onChange={(e) => setOtDate(e.target.value)} />
          <InputField id="otHours" label="จำนวนชั่วโมง" type="number" value={otHours} onChange={(e) => setOtHours(parseInt(e.target.value))} />
          <TextAreaField id="otReason" label="เหตุผล" value={otReason} onChange={(e) => setOtReason(e.target.value)} />
          <button type="submit" className="w-full bg-indigo-600 text-white font-bold py-3 px-4 rounded-md hover:bg-indigo-700 transition-colors duration-300">ส่งคำขอ OT</button>
        </form>
      )}
    </div>
  );
};

export default Request;
