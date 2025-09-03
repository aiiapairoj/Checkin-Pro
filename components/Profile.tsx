
import React, { useState } from 'react';
import { User } from '../types';
import { UserIcon, PencilIcon, UploadIcon } from './icons/Icons';

interface ProfileProps {
  user: User;
  onUpdateProfile: (user: User) => void;
}

const Profile: React.FC<ProfileProps> = ({ user, onUpdateProfile }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editedUser, setEditedUser] = useState<User>(user);
  const [profilePicPreview, setProfilePicPreview] = useState<string | null>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setEditedUser({ ...editedUser, [name]: value });
  };
  
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result as string;
        setProfilePicPreview(result);
        setEditedUser({ ...editedUser, profilePicture: result });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateProfile(editedUser);
    setIsEditing(false);
    setProfilePicPreview(null);
  };
  
  const ProfileInfoRow = ({ label, value }: { label: string; value: string }) => (
    <div className="py-3 sm:grid sm:grid-cols-3 sm:gap-4">
      <dt className="text-sm font-medium text-gray-500">{label}</dt>
      <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">{value}</dd>
    </div>
  );

  const InputField = ({ id, label, value, onChange }: { id: string; label: string; value: string; onChange: (e: React.ChangeEvent<HTMLInputElement>) => void }) => (
    <div>
        <label htmlFor={id} className="block text-sm font-medium text-gray-700">{label}</label>
        <input type="text" name={id} id={id} value={value} onChange={onChange} className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500" />
    </div>
  );

  return (
    <div className="animate-fade-in">
       <h1 className="text-3xl font-bold text-gray-800 mb-6 flex items-center">
        <UserIcon className="w-8 h-8 mr-3 text-indigo-500" />
        ข้อมูลพนักงาน
       </h1>
      <div className="bg-white shadow-md rounded-xl p-6">
        <div className="flex flex-col items-center">
          <div className="relative mb-4">
            <img src={profilePicPreview || user.profilePicture} alt="Profile" className="w-32 h-32 rounded-full object-cover border-4 border-indigo-100 shadow-sm" />
            {isEditing && (
              <label htmlFor="profilePicture" className="absolute -bottom-2 -right-2 bg-indigo-600 text-white p-2 rounded-full cursor-pointer hover:bg-indigo-700 transition-colors">
                <UploadIcon className="w-5 h-5"/>
                <input id="profilePicture" name="profilePicture" type="file" accept="image/*" className="hidden" onChange={handleFileChange} />
              </label>
            )}
          </div>
          {!isEditing ? (
             <>
                <h2 className="text-2xl font-bold text-gray-800">{user.name}</h2>
                <p className="text-gray-500">{user.position}</p>
                <div className="mt-6 w-full text-left border-t border-gray-200">
                    <dl>
                        <ProfileInfoRow label="รหัสพนักงาน" value={user.id} />
                        <ProfileInfoRow label="ตำแหน่ง" value={user.position} />
                        <ProfileInfoRow label="สถานะ" value={user.isManager ? 'หัวหน้า' : 'พนักงาน'} />
                    </dl>
                </div>
                <button onClick={() => setIsEditing(true)} className="mt-6 w-full flex items-center justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
                    <PencilIcon className="w-4 h-4 mr-2" />
                    แก้ไขข้อมูล
                </button>
             </>
          ) : (
             <form onSubmit={handleSubmit} className="w-full mt-6 space-y-4">
                <InputField id="name" label="ชื่อ-สกุล" value={editedUser.name} onChange={handleInputChange} />
                <InputField id="position" label="ตำแหน่ง" value={editedUser.position} onChange={handleInputChange} />
                <div className="flex space-x-2 pt-4">
                  <button type="button" onClick={() => setIsEditing(false)} className="w-full py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50">ยกเลิก</button>
                  <button type="submit" className="w-full py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-green-600 hover:bg-green-700">บันทึก</button>
                </div>
             </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;
