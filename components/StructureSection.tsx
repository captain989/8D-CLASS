
import React from 'react';
import { STRUCTURE_HIEARCHY } from '../constants';

const StructureSection: React.FC = () => {
  return (
    <div className="bg-gray-50 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">Our Class Structure</h2>
          <p className="mt-6 text-lg leading-8 text-gray-600">
            Organized for excellence. Meet the team that helps our class thrive.
          </p>
        </div>

        {/* walikelas */}
        <div className="mt-20">
          <h3 className="text-2xl font-semibold text-center mb-10 text-indigo-600">Walikelas</h3>
          <div className="grid grid-cols-1 gap-y-12 sm:grid-cols-2 sm:gap-x-12 lg:gap-x-16">
            {STRUCTURE_HIEARCHY.walikelas.map((member) => (
              <div key={member.id} className="flex flex-col items-center p-8 bg-white rounded-2xl shadow-sm border border-gray-100 transition-transform hover:-translate-y-1">
                <img className="h-40 w-40 rounded-full object-cover ring-4 ring-indigo-50" src={member.photoUrl} alt={member.name} />
                <h4 className="mt-6 text-xl font-bold text-gray-900">{member.name}</h4>
                <p className="text-indigo-600 font-medium">{member.role}</p>
                <p className="mt-4 text-center text-gray-600">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>

        {/* ketua/wakilkelas */}
        <div className="mt-24">
          <h3 className="text-2xl font-semibold text-center mb-10 text-purple-600">Ketuakelas</h3>
          <div className="grid grid-cols-1 gap-y-12 sm:grid-cols-2 sm:gap-x-12 lg:gap-x-16">
            {STRUCTURE_HIEARCHY.ketuakelas.map((member) => (
              <div key={member.id} className="flex flex-col items-center p-8 bg-white rounded-2xl shadow-sm border border-gray-100 transition-transform hover:-translate-y-1">
                <img className="h-32 w-32 rounded-full object-cover ring-4 ring-purple-50" src={member.photoUrl} alt={member.name} />
                <h4 className="mt-6 text-lg font-bold text-gray-900">{member.name}</h4>
                <p className="text-purple-600 font-medium">{member.role}</p>
                <p className="mt-4 text-center text-gray-600 text-sm">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Committees */}
        <div className="mt-24">
          <h3 className="text-2xl font-semibold text-center mb-10 text-pink-600">Committee Leads</h3>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {STRUCTURE_HIEARCHY.committees.map((committee, idx) => (
              <div key={idx} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center text-center">
                <img className="h-24 w-24 rounded-full object-cover mb-4 grayscale hover:grayscale-0 transition-all" src={committee.lead.photoUrl} alt={committee.lead.name} />
                <h5 className="font-bold text-gray-900">{committee.title}</h5>
                <p className="text-pink-600 text-sm mb-2">{committee.lead.role}</p>
                <p className="text-gray-500 text-xs">{committee.lead.name}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default StructureSection;
