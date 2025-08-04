import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { getDonorById } from '../../data/donors';
import { Award, Trophy, Heart, Users, Download, Star, Target, Zap } from 'lucide-react';
import { format } from 'date-fns';

const DonorRewards = () => {
  const { currentUser } = useAuth();
  const [donor, setDonor] = useState(null);

  useEffect(() => {
    if (currentUser) {
      const donorData = getDonorById(currentUser.id);
      setDonor(donorData);
    }
  }, [currentUser]);

  // Mock badges data
  const badges = [
    {
      id: 1,
      name: "First Donation",
      description: "Completed your first blood donation",
      icon: "🩸",
      earned: true,
      date: "2022-03-15"
    },
    {
      id: 2,
      name: "Regular Donor",
      description: "Donated blood 5+ times",
      icon: "🏆",
      earned: true,
      date: "2023-06-20"
    },
    {
      id: 3,
      name: "Lifesaver",
      description: "Donated blood 10+ times",
      icon: "💝",
      earned: true,
      date: "2024-01-15"
    },
    {
      id: 4,
      name: "Emergency Hero",
      description: "Responded to emergency blood requests",
      icon: "⚡",
      earned: false,
      required: "Respond to 3 emergency requests"
    },
    {
      id: 5,
      name: "Universal Donor",
      description: "O- blood type donor with 15+ donations",
      icon: "🌍",
      earned: false,
      required: "Complete 15 donations (O- donors only)"
    },
    {
      id: 6,
      name: "Community Champion",
      description: "Referred 5+ new donors",
      icon: "👥",
      earned: false,
      required: "Refer 5 new donors"
    }
  ];

  // Mock impact data
  const impactStats = {
    livesSaved: donor ? Math.floor(donor.totalDonations * 3) : 0,
    hospitalsServed: 2,
    emergencyResponses: 3,
    communityOutreach: 5
  };

  // Mock certificates
  const certificates = [
    {
      id: 1,
      name: "Blood Donation Certificate",
      date: "2024-01-15",
      type: "Regular Donation",
      hospital: "City General Hospital"
    },
    {
      id: 2,
      name: "Lifesaver Achievement",
      date: "2024-01-15",
      type: "10+ Donations",
      hospital: "BloodWarriors"
    },
    {
      id: 3,
      name: "Emergency Response Certificate",
      date: "2023-12-10",
      type: "Emergency Donation",
      hospital: "City General Hospital"
    }
  ];

  if (!donor) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-gray-500">Loading donor data...</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex items-center">
          <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center">
            <Award className="w-6 h-6 text-yellow-600" />
          </div>
          <div className="ml-4">
            <h1 className="text-2xl font-bold text-gray-900">Donor Rewards</h1>
            <p className="text-gray-600">Your achievements and impact in the community</p>
          </div>
        </div>
      </div>

      {/* Impact Tracker */}
      <div className="bg-gradient-to-r from-red-500 to-red-600 rounded-lg shadow p-6 text-white">
        <div className="flex items-center mb-4">
          <Heart className="w-6 h-6 mr-2" />
          <h2 className="text-xl font-semibold">Your Impact</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold">{impactStats.livesSaved}</div>
            <div className="text-sm opacity-90">Lives Saved</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold">{donor.totalDonations}</div>
            <div className="text-sm opacity-90">Total Donations</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold">{impactStats.hospitalsServed}</div>
            <div className="text-sm opacity-90">Hospitals Served</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold">{impactStats.emergencyResponses}</div>
            <div className="text-sm opacity-90">Emergency Responses</div>
          </div>
        </div>
      </div>

      {/* Badges Section */}
      <div className="bg-white rounded-lg shadow">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center">
            <Trophy className="w-5 h-5 text-yellow-600 mr-2" />
            <h2 className="text-lg font-semibold text-gray-900">Achievement Badges</h2>
          </div>
          <p className="text-sm text-gray-600 mt-1">
            {badges.filter(b => b.earned).length} of {badges.length} badges earned
          </p>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {badges.map((badge) => (
              <div
                key={badge.id}
                className={`p-4 rounded-lg border-2 ${
                  badge.earned
                    ? 'border-yellow-300 bg-yellow-50'
                    : 'border-gray-200 bg-gray-50'
                }`}
              >
                <div className="flex items-center mb-3">
                  <span className="text-2xl mr-3">{badge.icon}</span>
                  <div>
                    <h3 className={`font-semibold ${
                      badge.earned ? 'text-gray-900' : 'text-gray-500'
                    }`}>
                      {badge.name}
                    </h3>
                    <p className={`text-sm ${
                      badge.earned ? 'text-gray-600' : 'text-gray-400'
                    }`}>
                      {badge.description}
                    </p>
                  </div>
                </div>
                {badge.earned ? (
                  <div className="flex items-center text-sm text-green-600">
                    <Star className="w-4 h-4 mr-1" />
                    Earned on {format(new Date(badge.date), 'MMM dd, yyyy')}
                  </div>
                ) : (
                  <div className="text-sm text-gray-500">
                    <Target className="w-4 h-4 inline mr-1" />
                    {badge.required}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Certificates Section */}
      <div className="bg-white rounded-lg shadow">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <Download className="w-5 h-5 text-blue-600 mr-2" />
              <h2 className="text-lg font-semibold text-gray-900">Donation Certificates</h2>
            </div>
            <button className="btn-primary text-sm">
              Download All
            </button>
          </div>
          <p className="text-sm text-gray-600 mt-1">
            Download your official donation certificates
          </p>
        </div>
        <div className="p-6">
          <div className="space-y-4">
            {certificates.map((cert) => (
              <div key={cert.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                    <Download className="w-5 h-5 text-blue-600" />
                  </div>
                  <div className="ml-4">
                    <h3 className="font-medium text-gray-900">{cert.name}</h3>
                    <p className="text-sm text-gray-600">
                      {cert.type} • {cert.hospital}
                    </p>
                    <p className="text-sm text-gray-500">
                      Issued on {format(new Date(cert.date), 'MMM dd, yyyy')}
                    </p>
                  </div>
                </div>
                <button className="btn-primary text-sm">
                  Download
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Progress to Next Milestone */}
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex items-center mb-4">
          <Target className="w-5 h-5 text-purple-600 mr-2" />
          <h2 className="text-lg font-semibold text-gray-900">Next Milestone</h2>
        </div>
        <div className="mb-4">
          <div className="flex justify-between text-sm text-gray-600 mb-2">
            <span>Progress to 15 donations</span>
            <span>{donor.totalDonations}/15</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-purple-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${Math.min((donor.totalDonations / 15) * 100, 100)}%` }}
            ></div>
          </div>
        </div>
        <p className="text-sm text-gray-600">
          {15 - donor.totalDonations} more donations needed for the "Universal Donor" badge
        </p>
      </div>
    </div>
  );
};

export default DonorRewards; 