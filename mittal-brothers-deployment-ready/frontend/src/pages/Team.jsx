import { Card, CardContent } from '../components/ui/card';
import { User, Phone, Briefcase, GraduationCap, Award } from 'lucide-react';

const Team = () => {
  const managementTeam = [
    {
      name: 'Mr. Gaurav Mittal',
      position: 'Managing Director (MD)',
      qualification: 'B.E. Electrical',
      experience: '20 Years',
      mobile: '8920268908'
    },
    {
      name: 'Mr. Saurabh Agarwal',
      position: 'Executive Officer',
      qualification: '',
      experience: '20 Years',
      mobile: '8630183785'
    },
    {
      name: 'Mr. Aditya Singh',
      position: 'General Manager – Finance',
      qualification: '',
      experience: '',
      mobile: '9897665577'
    },
    {
      name: 'Mr. Harish Kumar',
      position: 'Chief Technical Officer (CTO)',
      qualification: 'B.E. Electrical',
      experience: '15 Years',
      mobile: '7465837890'
    },
    {
      name: 'Mr. Deepak Tomar',
      position: 'General Manager – Marketing',
      qualification: 'MBA',
      experience: '',
      mobile: '9837868788'
    },
  ];

  const tools = [
    'Welding Sets',
    'Testing Meters (Digital & Analog)',
    'Gas Cutters',
    'Crimping Tools',
    'Power Drills & Hammers',
    'Cable Laying Equipment',
    'Safety Equipment',
    'Measuring Instruments',
    'Chase Cutter',
    'Hand Pulley',
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-slate-900 py-20 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Our Team</h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Meet the experienced professionals behind our success
            </p>
          </div>
        </div>
      </section>

      {/* Management Team */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              Our Management Team
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Led by experienced professionals with decades of industry expertise and commitment to excellence
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {managementTeam.map((member, index) => (
              <Card key={index} className="hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                <CardContent className="p-6">
                  <div className="flex flex-col items-center text-center mb-4">
                    <div className="inline-flex items-center justify-center w-20 h-20 bg-blue-100 text-blue-600 rounded-full mb-4">
                      <User className="h-10 w-10" />
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 mb-1">{member.name}</h3>
                    <p className="text-blue-600 font-medium mb-4">{member.position}</p>
                  </div>
                  
                  <div className="space-y-3">
                    {member.qualification && (
                      <div className="flex items-center space-x-3 text-sm">
                        <GraduationCap className="h-4 w-4 text-blue-600 flex-shrink-0" />
                        <span className="text-gray-700">{member.qualification}</span>
                      </div>
                    )}
                    {member.experience && (
                      <div className="flex items-center space-x-3 text-sm">
                        <Award className="h-4 w-4 text-blue-600 flex-shrink-0" />
                        <span className="text-gray-700">{member.experience} Experience</span>
                      </div>
                    )}
                    <div className="flex items-center space-x-3 text-sm">
                      <Phone className="h-4 w-4 text-blue-600 flex-shrink-0" />
                      <a href={`tel:+91${member.mobile}`} className="text-gray-700 hover:text-blue-600 transition-colors duration-200">
                        +91 {member.mobile}
                      </a>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Team Strength */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              Our Team Strength
            </h2>
            <p className="text-lg text-gray-600">
              Skilled professionals dedicated to excellence
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { number: '50+', label: 'Total Team Members' },
              { number: '20+', label: 'Licensed Electricians' },
              { number: '15+', label: 'Project Engineers' },
              { number: '10+', label: 'Support Staff' },
            ].map((stat, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow duration-300">
                <CardContent className="pt-8 pb-8">
                  <div className="text-4xl font-bold text-blue-600 mb-2">{stat.number}</div>
                  <div className="text-gray-600">{stat.label}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Tools & Machinery */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              Tools & Machinery
            </h2>
            <p className="text-lg text-gray-600">
              Equipped with modern tools and equipment for efficient work
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {tools.map((tool, index) => (
              <div
                key={index}
                className="bg-white rounded-lg p-6 shadow-md hover:shadow-lg transition-shadow duration-300 flex items-center space-x-4 border border-gray-200"
              >
                <div className="w-2 h-12 bg-blue-600 rounded"></div>
                <p className="text-gray-800 font-medium">{tool}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Join Our Team */}
      <section className="py-16 bg-blue-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Join Our Growing Team
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            We're always looking for talented professionals to join us
          </p>
          <a
            href="/contact"
            className="inline-flex items-center justify-center px-8 py-3 bg-white text-blue-600 hover:bg-gray-100 font-medium rounded-md transition-colors duration-200"
          >
            Send Your Resume
          </a>
        </div>
      </section>
    </div>
  );
};

export default Team;
