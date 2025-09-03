
import React from 'react';
import { LeaveRequest, OtRequest, RequestStatus } from '../types';
import { ClipboardCheckIcon, CheckCircleIcon, XCircleIcon } from './icons/Icons';

interface ApprovalsProps {
  leaveRequests: LeaveRequest[];
  otRequests: OtRequest[];
  onUpdateRequestStatus: (type: 'leave' | 'ot', id: string, status: RequestStatus) => void;
}

const Approvals: React.FC<ApprovalsProps> = ({ leaveRequests, otRequests, onUpdateRequestStatus }) => {
  
  const RequestCard = ({ children, title } : { children: React.ReactNode, title: string}) => (
    <div className="bg-white p-4 rounded-xl shadow-md mb-6">
        <h2 className="text-xl font-bold text-gray-700 mb-3">{title}</h2>
        {children}
    </div>
  );

  return (
    <div className="animate-fade-in">
      <h1 className="text-3xl font-bold text-gray-800 mb-6 flex items-center">
        <ClipboardCheckIcon className="w-8 h-8 mr-3 text-indigo-500"/>
        อนุมัติคำขอ
      </h1>

      <RequestCard title="คำขอลา">
        {leaveRequests.length > 0 ? (
          <ul className="space-y-3">
            {leaveRequests.map(req => (
              <li key={req.id} className="border border-gray-200 p-3 rounded-lg">
                <p className="font-semibold">{req.userName}</p>
                <p className="text-sm text-gray-600">ประเภท: {req.type}</p>
                <p className="text-sm text-gray-600">
                  วันที่: {req.startDate.toLocaleDateString('th-TH')} - {req.endDate.toLocaleDateString('th-TH')}
                </p>
                 <p className="text-sm text-gray-500 mt-1">เหตุผล: {req.reason}</p>
                <div className="flex space-x-2 mt-2">
                   <button onClick={() => onUpdateRequestStatus('leave', req.id, RequestStatus.Approved)} className="flex-1 text-sm bg-green-100 text-green-700 hover:bg-green-200 font-semibold py-1 px-2 rounded-md transition-colors flex items-center justify-center"><CheckCircleIcon className="w-4 h-4 mr-1"/>อนุมัติ</button>
                   <button onClick={() => onUpdateRequestStatus('leave', req.id, RequestStatus.Rejected)} className="flex-1 text-sm bg-red-100 text-red-700 hover:bg-red-200 font-semibold py-1 px-2 rounded-md transition-colors flex items-center justify-center"><XCircleIcon className="w-4 h-4 mr-1"/>ปฏิเสธ</button>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-center text-gray-500 py-4">ไม่มีคำขอลาที่รออนุมัติ</p>
        )}
      </RequestCard>

      <RequestCard title="คำขอ OT">
        {otRequests.length > 0 ? (
          <ul className="space-y-3">
            {otRequests.map(req => (
              <li key={req.id} className="border border-gray-200 p-3 rounded-lg">
                <p className="font-semibold">{req.userName}</p>
                <p className="text-sm text-gray-600">วันที่: {req.date.toLocaleDateString('th-TH')}</p>
                <p className="text-sm text-gray-600">จำนวน: {req.hours} ชั่วโมง</p>
                <p className="text-sm text-gray-500 mt-1">เหตุผล: {req.reason}</p>
                <div className="flex space-x-2 mt-2">
                  <button onClick={() => onUpdateRequestStatus('ot', req.id, RequestStatus.Approved)} className="flex-1 text-sm bg-green-100 text-green-700 hover:bg-green-200 font-semibold py-1 px-2 rounded-md transition-colors flex items-center justify-center"><CheckCircleIcon className="w-4 h-4 mr-1"/>อนุมัติ</button>
                  <button onClick={() => onUpdateRequestStatus('ot', req.id, RequestStatus.Rejected)} className="flex-1 text-sm bg-red-100 text-red-700 hover:bg-red-200 font-semibold py-1 px-2 rounded-md transition-colors flex items-center justify-center"><XCircleIcon className="w-4 h-4 mr-1"/>ปฏิเสธ</button>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-center text-gray-500 py-4">ไม่มีคำขอ OT ที่รออนุมัติ</p>
        )}
      </RequestCard>
    </div>
  );
};

export default Approvals;
