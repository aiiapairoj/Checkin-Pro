
import React, { useState, useCallback } from 'react';
import { User, CheckInRecord, LeaveRequest, OtRequest, View, RequestStatus } from './types';
import Dashboard from './components/Dashboard';
import History from './components/History';
import Request from './components/Request';
import Profile from './components/Profile';
import Approvals from './components/Approvals';
import BottomNav from './components/BottomNav';

const App: React.FC = () => {
  // --- MOCK DATA & STATE MANAGEMENT ---
  const [currentUser, setCurrentUser] = useState<User>({
    id: 'emp001',
    name: 'สมชาย ใจดี',
    position: 'Frontend Developer',
    isManager: true,
    profilePicture: 'https://picsum.photos/200',
  });

  const [checkInRecords, setCheckInRecords] = useState<CheckInRecord[]>([
    { id: 'rec001', userId: 'emp001', checkInTime: new Date(Date.now() - 86400000 * 2), checkOutTime: new Date(Date.now() - 86400000 * 2 + 32400000), location: 'Office' },
    { id: 'rec002', userId: 'emp001', checkInTime: new Date(Date.now() - 86400000), checkOutTime: new Date(Date.now() - 86400000 + 28800000), location: 'Office' },
  ]);

  const [leaveRequests, setLeaveRequests] = useState<LeaveRequest[]>([
    { id: 'leave001', userId: 'emp002', userName: 'John Doe', type: 'ลาป่วย', startDate: new Date(), endDate: new Date(), reason: 'มีไข้', status: RequestStatus.Pending },
    { id: 'leave002', userId: 'emp001', userName: 'สมชาย ใจดี', type: 'ลากิจ', startDate: new Date(), endDate: new Date(), reason: 'ไปอำเภอ', status: RequestStatus.Approved },
  ]);

  const [otRequests, setOtRequests] = useState<OtRequest[]>([
    { id: 'ot001', userId: 'emp003', userName: 'Jane Smith', date: new Date(), hours: 2, reason: 'ปิดโปรเจค', status: RequestStatus.Pending },
    { id: 'ot002', userId: 'emp001', userName: 'สมชาย ใจดี', date: new Date(), hours: 3, reason: 'Deploy ระบบ', status: RequestStatus.Rejected },
  ]);

  const [currentView, setCurrentView] = useState<View>(View.Dashboard);

  // --- HANDLER FUNCTIONS ---

  const handleCheckIn = useCallback((location: string) => {
    setCheckInRecords(prev => [...prev, {
      id: `rec${Date.now()}`,
      userId: currentUser.id,
      checkInTime: new Date(),
      checkOutTime: null,
      location: location
    }]);
  }, [currentUser.id]);

  const handleCheckOut = useCallback(() => {
    setCheckInRecords(prev => prev.map(rec => {
      if (rec.userId === currentUser.id && rec.checkOutTime === null) {
        return { ...rec, checkOutTime: new Date() };
      }
      return rec;
    }));
  }, [currentUser.id]);

  const handleAddLeaveRequest = useCallback((req: Omit<LeaveRequest, 'id' | 'status' | 'userId' | 'userName'>) => {
    const newRequest: LeaveRequest = {
      ...req,
      id: `leave${Date.now()}`,
      userId: currentUser.id,
      userName: currentUser.name,
      status: RequestStatus.Pending,
    };
    setLeaveRequests(prev => [...prev, newRequest]);
    alert('ส่งคำขอลาสำเร็จ');
  }, [currentUser]);

  const handleAddOtRequest = useCallback((req: Omit<OtRequest, 'id' | 'status' | 'userId' | 'userName'>) => {
    const newRequest: OtRequest = {
      ...req,
      id: `ot${Date.now()}`,
      userId: currentUser.id,
      userName: currentUser.name,
      status: RequestStatus.Pending,
    };
    setOtRequests(prev => [...prev, newRequest]);
    alert('ส่งคำขอ OT สำเร็จ');
  }, [currentUser]);

  const handleUpdateRequestStatus = useCallback((type: 'leave' | 'ot', id: string, status: RequestStatus) => {
    if (type === 'leave') {
      setLeaveRequests(prev => prev.map(req => req.id === id ? { ...req, status } : req));
    } else {
      setOtRequests(prev => prev.map(req => req.id === id ? { ...req, status } : req));
    }
  }, []);

  const handleUpdateProfile = useCallback((user: User) => {
    setCurrentUser(user);
    alert('อัปเดตข้อมูลสำเร็จ');
  }, []);


  const renderView = () => {
    const userRecords = checkInRecords.filter(rec => rec.userId === currentUser.id);
    const lastRecord = userRecords.length > 0 ? userRecords.sort((a,b) => b.checkInTime.getTime() - a.checkInTime.getTime())[0] : null;
    const isCheckedIn = lastRecord ? !lastRecord.checkOutTime : false;

    switch (currentView) {
      case View.Dashboard:
        return <Dashboard user={currentUser} isCheckedIn={isCheckedIn} onCheckIn={handleCheckIn} onCheckOut={handleCheckOut} />;
      case View.History:
        return <History records={userRecords} />;
      case View.Request:
        return <Request onAddLeaveRequest={handleAddLeaveRequest} onAddOtRequest={handleAddOtRequest} />;
      case View.Profile:
        return <Profile user={currentUser} onUpdateProfile={handleUpdateProfile} />;
      case View.Approvals:
        return <Approvals 
                  leaveRequests={leaveRequests.filter(r => r.status === RequestStatus.Pending)} 
                  otRequests={otRequests.filter(r => r.status === RequestStatus.Pending)} 
                  onUpdateRequestStatus={handleUpdateRequestStatus}
                />;
      default:
        return <Dashboard user={currentUser} isCheckedIn={isCheckedIn} onCheckIn={handleCheckIn} onCheckOut={handleCheckOut} />;
    }
  };

  return (
    <div className="bg-gray-100 min-h-screen font-sans text-gray-800">
      <div className="max-w-lg mx-auto bg-white shadow-lg flex flex-col" style={{ minHeight: '100vh' }}>
        <main className="flex-grow p-4 sm:p-6 pb-24">
          {renderView()}
        </main>
        <BottomNav currentView={currentView} setCurrentView={setCurrentView} isManager={currentUser.isManager} />
      </div>
    </div>
  );
};

export default App;
