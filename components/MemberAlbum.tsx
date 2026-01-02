
import React, { useState } from 'react';
import { DAYDREAM_MEMBERS } from '../constants';

const MemberAlbum: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredMembers = DAYDREAM_MEMBERS.filter(member => 
    member.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    member.role.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="bg-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">8daydream Member Album</h1>
          <p className="mt-4 text-lg text-gray-500 max-w-2xl mx-auto">
            Get to know the unique stories and personalities that make our class special. Every member brings their own spark to 8daydream.
          </p>
          
          <div className="mt-8 max-w-md mx-auto relative">
            <input
              type="text"
              placeholder="Search members by name or role..."
              className="w-full px-6 py-4 rounded-full border border-gray-200 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all shadow-lg shadow-indigo-100"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <div className="absolute right-5 top-4 text-gray-400">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
              </svg>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-10">
          {filteredMembers.map((member) => (
            <div key={member.id} className="group relative bg-white rounded-[2.5rem] overflow-hidden shadow-xl shadow-gray-200/50 border border-gray-100 flex flex-col transition-all hover:shadow-2xl hover:-translate-y-2">
              <div className="relative h-72 overflow-hidden">
                <img
                  src={member.photoUrl}
                  alt={member.name}
                  className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-6">
                   <p className="text-white text-xs font-medium uppercase tracking-widest">8daydream Family</p>
                </div>
              </div>
              
              <div className="p-8 flex-1 flex flex-col">
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 leading-tight">{member.name}</h3>
                    <p className="text-sm font-semibold text-indigo-600 uppercase tracking-wider mt-1">{member.role}</p>
                  </div>
                  {member.whatsapp && (
                    <a 
                      href={`https://wa.me/${member.whatsapp}`} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="flex items-center justify-center w-10 h-10 bg-green-50 text-green-600 rounded-2xl hover:bg-green-600 hover:text-white transition-all transform hover:rotate-12 shadow-sm"
                      title={`Message ${member.name} on WhatsApp`}
                    >
                      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12.031 6.172c-2.31 0-4.184 1.874-4.184 4.185 0 2.31 1.874 4.184 4.184 4.184 2.31 0 4.185-1.874 4.185-4.184 0-2.311-1.875-4.185-4.185-4.185zm0 6.818c-1.455 0-2.634-1.178-2.634-2.633 0-1.454 1.179-2.634 2.634-2.634 1.454 0 2.633 1.18 2.633 2.634 0 1.455-1.179 2.633-2.633 2.633zm6.386-3.834c-.114-.543-.377-1.04-.766-1.429a3.818 3.818 0 00-2.697-1.118 3.818 3.818 0 00-2.698 1.118c-.39.389-.652.886-.766 1.429a3.818 3.818 0 00-1.118 2.697c0 1.054.42 2.01 1.118 2.698a3.818 3.818 0 002.698 1.118 3.818 3.818 0 002.697-1.118c.698-.688 1.118-1.644 1.118-2.698 0-1.053-.42-2.009-1.118-2.697zm-6.386-2.634c1.455 0 2.633 1.18 2.633 2.634 0 1.455-1.179 2.633-2.633 2.633-1.455 0-2.634-1.178-2.634-2.633 0-1.454 1.179-2.634 2.634-2.634zm8.38 2.634c0 2.21-1.791 4.001-4.001 4.001s-4.001-1.791-4.001-4.001 1.791-4.001 4.001-4.001 4.001 1.791 4.001 4.001zm-10.374 0c0 2.21-1.79 4.001-4 4.001s-4.001-1.791-4.001-4.001 1.791-4.001 4.001-4.001 4 1.791 4 4.001z"/>
                      </svg>
                    </a>
                  )}
                </div>

                <div className="relative p-6 bg-gray-50 rounded-2xl flex-1 border border-gray-100 hover:border-indigo-100 transition-colors">
                  <svg className="absolute top-4 left-4 w-6 h-6 text-indigo-100 transform -translate-x-1 -translate-y-1" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M14.017 21L14.017 18C14.017 16.8954 14.9124 16 16.017 16H19.017C19.5693 16 20.017 15.5523 20.017 15V9C20.017 8.44772 19.5693 8 19.017 8H16.017C14.9124 8 14.017 7.10457 14.017 6V5C14.017 3.89543 14.9124 3 16.017 3H19.017C21.2261 3 23.017 4.79086 23.017 7V15C23.017 18.3137 20.3307 21 17.017 21H14.017ZM1.017 21L1.017 18C1.017 16.8954 1.91243 16 3.017 16H6.017C6.56928 16 7.017 15.5523 7.017 15V9C7.017 8.44772 6.56928 8 6.017 8H3.017C1.91243 8 1.017 7.10457 1.017 6V5C1.017 3.89543 1.91243 3 3.017 3H6.017C8.22614 3 10.017 4.79086 10.017 7V15C10.017 18.3137 7.33071 21 4.017 21H1.017Z" />
                  </svg>
                  <p className="relative text-gray-600 italic leading-relaxed text-sm pt-4">
                    {member.bio}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {filteredMembers.length === 0 && (
          <div className="text-center py-20 bg-gray-50 rounded-[3rem] border-2 border-dashed border-gray-200">
            <div className="mx-auto w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-6">
              <svg className="w-10 h-10 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.172 9.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Member not found</h3>
            <p className="text-gray-500">We couldn't find anyone in 8daydream matching "{searchTerm}". Try a different name or role!</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default MemberAlbum;
