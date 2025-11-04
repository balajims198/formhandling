import React from 'react';

const PermissionLetter = ({ formData, onEdit }) => {
  const { name, city, mobile, email, recipient, date, reason } = formData;

  const getRecipientTitle = (recipient) => {
    switch(recipient) {
      case 'TL': return 'Team Lead';
      case 'MANAGER': return 'Manager';
      case 'GM': return 'General Manager';
      default: return 'Sir/Madam';
    }
  };

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="p-6 md:p-8">
      <div className="bg-white border border-gray-200 rounded-xl shadow-md p-6 md:p-10 max-w-3xl mx-auto">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-indigo-800">PERMISSION LETTER</h2>
          <div className="w-20 h-1 bg-indigo-600 mx-auto mt-2"></div>
        </div>
        
        <div className="mb-8">
          <div className="text-right mb-6">
            <p className="text-gray-700">{formatDate(date)}</p>
          </div>
          
          <div className="mb-6">
            <p className="font-medium">To {getRecipientTitle(recipient)}</p>
            <p className="text-gray-700">Company Address</p>
          </div>
          
          <div className="mb-4">
            <p className="font-medium">Subject: <span className="font-normal">Permission Request</span></p>
          </div>
          
          <div className="mb-6">
            <p className="mb-4">Respected <span className="font-medium">{getRecipientTitle(recipient)}</span>,</p>
            
            <p className="mb-4">I, <span className="font-medium">{name}</span>, resident of <span className="font-medium">{city}</span>, would like to request your permission for the following reason:</p>
            
            <div className="bg-gray-50 p-4 rounded-lg border-l-4 border-indigo-500 mb-4">
              <p className="text-gray-800 italic">{reason}</p>
            </div>
            
            <p className="mb-4">I assure you that I will complete any pending work before my absence and will make necessary arrangements to minimize any disruption.</p>
            
            <p className="mb-4">I would be grateful if you could grant me permission for the requested time. Please find my contact details below for any further communication:</p>
            
            <ul className="list-disc pl-5 mb-4 text-gray-700">
              <li>Mobile: <span className="font-medium">{mobile}</span></li>
              <li>Email: <span className="font-medium">{email}</span></li>
            </ul>
            
            <p>Thank you for considering my request.</p>
          </div>
          
          <div className="mt-10">
            <p>Yours sincerely,</p>
            <p className="mt-6 font-medium">{name}</p>
          </div>
        </div>
      </div>
      
      <div className="flex flex-col md:flex-row gap-4 justify-center mt-8">
        <button
          onClick={onEdit}
          className="bg-gray-500 hover:bg-gray-600 text-white font-semibold py-3 px-6 rounded-lg transition duration-300 flex items-center justify-center"
        >
          <i className="fas fa-edit mr-2"></i>
          Edit Form
        </button>
        <button
          onClick={handlePrint}
          className="bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-6 rounded-lg transition duration-300 flex items-center justify-center"
        >
          <i className="fas fa-print mr-2"></i>
          Print Letter
        </button>
      </div>
    </div>
  );
};

export default PermissionLetter;