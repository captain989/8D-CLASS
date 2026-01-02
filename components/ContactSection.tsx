
import React from 'react';

const ContactSection: React.FC = () => {
  return (
    <div className="bg-white py-24 sm:py-32" id="contact">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">Get in Touch</h2>
          <p className="mt-6 text-lg leading-8 text-gray-600">
            Have questions about our class activities or want to reach a specific committee? Use our quick WhatsApp contacts below.
          </p>
        </div>
        <div className="mx-auto mt-16 grid max-w-lg grid-cols-1 gap-6 sm:max-w-none sm:grid-cols-2 lg:grid-cols-3">
          
          <div className="flex flex-col rounded-3xl bg-indigo-50 p-8 ring-1 ring-indigo-200">
            <h3 className="text-lg font-semibold leading-7 text-indigo-600">General Inquiries</h3>
            <p className="mt-4 flex items-baseline gap-x-2">
              <span className="text-4xl font-bold tracking-tight text-gray-900">Admin</span>
            </p>
            <p className="mt-6 text-base leading-7 text-gray-600">For general class information, documentation, and administrative requests.</p>
            <a href="https://wa.me/1234567890" className="mt-8 block rounded-md bg-indigo-600 px-3.5 py-2 text-center text-sm font-semibold leading-6 text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600">
              Message via WhatsApp
            </a>
          </div>

          <div className="flex flex-col rounded-3xl bg-green-50 p-8 ring-1 ring-green-200">
            <h3 className="text-lg font-semibold leading-7 text-green-600">Events & Activities</h3>
            <p className="mt-4 flex items-baseline gap-x-2">
              <span className="text-4xl font-bold tracking-tight text-gray-900">Events</span>
            </p>
            <p className="mt-6 text-base leading-7 text-gray-600">Propose new activities or ask about upcoming class events and social gatherings.</p>
            <a href="https://wa.me/0987654321" className="mt-8 block rounded-md bg-green-600 px-3.5 py-2 text-center text-sm font-semibold leading-6 text-white shadow-sm hover:bg-green-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-600">
              Message via WhatsApp
            </a>
          </div>

          <div className="flex flex-col rounded-3xl bg-purple-50 p-8 ring-1 ring-purple-200">
            <h3 className="text-lg font-semibold leading-7 text-purple-600">Academic Support</h3>
            <p className="mt-4 flex items-baseline gap-x-2">
              <span className="text-4xl font-bold tracking-tight text-gray-900">Study</span>
            </p>
            <p className="mt-6 text-base leading-7 text-gray-600">Connect with academic leads for study groups, notes, and educational resources.</p>
            <a href="https://wa.me/1122334455" className="mt-8 block rounded-md bg-purple-600 px-3.5 py-2 text-center text-sm font-semibold leading-6 text-white shadow-sm hover:bg-purple-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-600">
              Message via WhatsApp
            </a>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ContactSection;
