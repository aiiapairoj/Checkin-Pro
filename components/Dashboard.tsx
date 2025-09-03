
import React, { useState, useEffect } from 'react';
import { User } from '../types';
import { ClockIcon, LocationMarkerIcon, QrcodeIcon } from './icons/Icons';

interface DashboardProps {
  user: User;
  isCheckedIn: boolean;
  onCheckIn: (location: string) => void;
  onCheckOut: () => void;
}

// --- Mock Office Location ---
const OFFICE_LOCATION = {
  latitude: 13.7563, // Bangkok
  longitude: 100.5018,
};
const MAX_DISTANCE_METERS = 500; // 500 meters radius

const Dashboard: React.FC<DashboardProps> = ({ user, isCheckedIn, onCheckIn, onCheckOut }) => {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [locationStatus, setLocationStatus] = useState<'idle' | 'checking' | 'in_range' | 'out_of_range' | 'error'>('idle');
  const [locationMessage, setLocationMessage] = useState('กรุณาตรวจสอบตำแหน่ง');
  const [isProcessing, setIsProcessing] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);
  
  const getDistance = (lat1: number, lon1: number, lat2: number, lon2: number) => {
    const R = 6371e3; // metres
    const φ1 = lat1 * Math.PI/180;
    const φ2 = lat2 * Math.PI/180;
    const Δφ = (lat2-lat1) * Math.PI/180;
    const Δλ = (lon2-lon1) * Math.PI/180;
    const a = Math.sin(Δφ/2) * Math.sin(Δφ/2) +
              Math.cos(φ1) * Math.cos(φ2) *
              Math.sin(Δλ/2) * Math.sin(Δλ/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    return R * c;
  }

  const handleLocationCheck = () => {
    setLocationStatus('checking');
    setLocationMessage('กำลังตรวจสอบตำแหน่ง...');
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        const distance = getDistance(latitude, longitude, OFFICE_LOCATION.latitude, OFFICE_LOCATION.longitude);
        
        if (distance <= MAX_DISTANCE_METERS) {
          setLocationStatus('in_range');
          setLocationMessage('ตำแหน่งถูกต้อง สามารถลงเวลาได้');
        } else {
          setLocationStatus('out_of_range');
          setLocationMessage(`คุณอยู่นอกพื้นที่ (${Math.round(distance)}m)`);
        }
      },
      (error) => {
        setLocationStatus('error');
        setLocationMessage('ไม่สามารถเข้าถึงตำแหน่งได้');
        console.error("Geolocation error:", error);
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
    );
  };

  const handleCheckInClick = async () => {
    setIsProcessing(true);
    // Simulate QR scan and processing time
    await new Promise(res => setTimeout(res, 1500));
    onCheckIn(`Office (${OFFICE_LOCATION.latitude.toFixed(4)}, ${OFFICE_LOCATION.longitude.toFixed(4)})`);
    setIsProcessing(false);
    setLocationStatus('idle');
  };

  const handleCheckOutClick = async () => {
    setIsProcessing(true);
    await new Promise(res => setTimeout(res, 1000));
    onCheckOut();
    setIsProcessing(false);
  };

  return (
    <div className="flex flex-col items-center text-center animate-fade-in">
      <img src={user.profilePicture} alt="Profile" className="w-24 h-24 rounded-full shadow-lg border-4 border-white mb-4" />
      <h1 className="text-2xl font-bold text-gray-800">สวัสดี, {user.name}</h1>
      <p className="text-gray-500">{user.position}</p>
      
      <div className="mt-8 p-6 bg-white rounded-2xl shadow-md w-full max-w-sm">
        <div className="flex items-center justify-center text-gray-600">
          <ClockIcon className="w-6 h-6 mr-2" />
          <p className="text-lg font-medium">{currentTime.toLocaleDateString('th-TH', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
        </div>
        <p className="text-5xl font-bold text-indigo-600 my-4 tracking-wider">{currentTime.toLocaleTimeString('th-TH', { hour: '2-digit', minute: '2-digit' })}</p>
      </div>

      <div className="mt-8 w-full max-w-sm flex flex-col items-center">
        {!isCheckedIn ? (
          <>
            <button
              onClick={handleLocationCheck}
              disabled={locationStatus === 'checking' || locationStatus === 'in_range'}
              className="flex items-center justify-center w-full px-6 py-3 bg-white text-indigo-600 rounded-xl shadow-md hover:bg-gray-50 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed mb-4"
            >
              <LocationMarkerIcon className="w-6 h-6 mr-3" />
              {locationStatus === 'checking' ? 'กำลังตรวจสอบ...' : '1. ตรวจสอบตำแหน่ง'}
            </button>
            <p className={`text-sm mb-4 h-5 ${locationStatus === 'in_range' ? 'text-green-600' : 'text-red-500'}`}>{locationMessage}</p>

            <button
              onClick={handleCheckInClick}
              disabled={locationStatus !== 'in_range' || isProcessing}
              className="w-full h-20 text-xl font-bold text-white bg-gradient-to-r from-green-500 to-teal-500 rounded-2xl shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 disabled:from-gray-400 disabled:to-gray-500 disabled:cursor-not-allowed disabled:transform-none"
            >
              <div className="flex items-center justify-center">
                {isProcessing ? (
                   <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white"></div>
                ) : (
                  <>
                    <QrcodeIcon className="w-8 h-8 mr-3" />
                    <span>Check In</span>
                  </>
                )}
              </div>
            </button>
          </>
        ) : (
          <button
            onClick={handleCheckOutClick}
            disabled={isProcessing}
            className="w-full h-20 text-xl font-bold text-white bg-gradient-to-r from-red-500 to-orange-500 rounded-2xl shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 disabled:from-gray-400 disabled:to-gray-500"
          >
             {isProcessing ? (
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white"></div>
              ) : (
                'Check Out'
              )}
          </button>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
