import React from 'react';
import { Recycle, MapPin, Users, Sparkles } from 'lucide-react';

const HowToEarnTokens: React.FC = () => {
  const methods = [
    {
      icon: <Recycle className="h-6 w-6 text-emerald-500" />,
      title: 'Submit Waste Reports',
      description: 'Report waste locations with photos and accurate descriptions',
      tokens: '50-150 tokens'
    },
    {
      icon: <MapPin className="h-6 w-6 text-blue-500" />,
      title: 'Accurate Location Tagging',
      description: 'Provide precise GPS coordinates for reported waste sites',
      tokens: '25-50 tokens'
    },
    {
      icon: <Users className="h-6 w-6 text-purple-500" />,
      title: 'Community Clean-up Events',
      description: 'Participate in organized environmental cleanup activities',
      tokens: '100-300 tokens'
    }
  ];


  return (
    <div className="bg-white rounded-3xl border border-gray-200 p-6 shadow-lg mr-28">
      <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
        <Sparkles className="h-6 w-6 text-[#11a37f]" />
        How to Earn Tokens
      </h3>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        {methods.map((method, index) => (
          <div key={index} className="bg-gray-50 border border-gray-200 rounded-2xl p-5 hover:bg-gray-100 transition-all duration-300">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 bg-white rounded-xl border border-gray-200">
                {method.icon}
              </div>
              <h4 className="font-semibold text-gray-900 text-sm">{method.title}</h4>
            </div>
            <p className="text-sm text-gray-600 mb-3">{method.description}</p>
            <span className="inline-block px-3 py-1 bg-gradient-to-r from-[#11a37f] to-[#159d9d] text-white rounded-full text-xs font-medium">
              {method.tokens}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HowToEarnTokens;