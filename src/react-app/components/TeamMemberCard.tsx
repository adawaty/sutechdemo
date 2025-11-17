import { Mail, Linkedin } from 'lucide-react';

interface TeamMemberCardProps {
  name: string;
  title: string;
  department?: string;
  bio: string;
  image: string;
  email?: string;
  linkedin?: string;
  qualifications?: string[];
  research?: string[];
}

export default function TeamMemberCard({ 
  name, 
  title, 
  department,
  bio, 
  image, 
  email, 
  linkedin,
  qualifications,
  research
}: TeamMemberCardProps) {
  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 group">
      <div className="relative h-80 overflow-hidden">
        <img 
          src={image} 
          alt={name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 via-gray-900/20 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
          <h3 className="text-2xl font-bold mb-1">{name}</h3>
          <p className="text-teal-300 font-semibold">{title}</p>
          {department && <p className="text-sm text-gray-300 mt-1">{department}</p>}
        </div>
      </div>
      
      <div className="p-6">
        <p className="text-gray-600 mb-4 leading-relaxed">{bio}</p>
        
        {qualifications && qualifications.length > 0 && (
          <div className="mb-4">
            <h4 className="font-semibold text-gray-900 mb-2">Qualifications</h4>
            <ul className="space-y-1">
              {qualifications.map((qual, idx) => (
                <li key={idx} className="text-sm text-gray-600">• {qual}</li>
              ))}
            </ul>
          </div>
        )}
        
        {research && research.length > 0 && (
          <div className="mb-4">
            <h4 className="font-semibold text-gray-900 mb-2">Research Interests</h4>
            <ul className="space-y-1">
              {research.map((area, idx) => (
                <li key={idx} className="text-sm text-gray-600">• {area}</li>
              ))}
            </ul>
          </div>
        )}
        
        <div className="flex items-center space-x-4 pt-4 border-t border-gray-200">
          {email && (
            <a 
              href={`mailto:${email}`}
              className="flex items-center space-x-2 text-teal-600 hover:text-teal-700 transition-colors"
            >
              <Mail className="w-4 h-4" />
              <span className="text-sm">Email</span>
            </a>
          )}
          {linkedin && (
            <a 
              href={linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-2 text-teal-600 hover:text-teal-700 transition-colors"
            >
              <Linkedin className="w-4 h-4" />
              <span className="text-sm">LinkedIn</span>
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
