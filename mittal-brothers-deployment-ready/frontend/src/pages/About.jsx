import { Card, CardContent } from '../components/ui/card';
import { Target, Eye, Award, Shield } from 'lucide-react';

const About = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-slate-900 py-20 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">About Mittal & Brothers</h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Trusted A-Class Electrical Government Contractor Since 1999
            </p>
          </div>
        </div>
      </section>

      {/* Company Overview */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
                Over 20 Years of Excellence
              </h2>
              <div className="space-y-4 text-gray-700 leading-relaxed">
                <p>
                  Established in 1999, <strong>Mittal & Brothers</strong> has been at the forefront of electrical contracting and supplies in India. As an A-Class Government Electrical Contractor, we have built a reputation for delivering quality, safety, and reliability.
                </p>
                <p>
                  Our expertise spans small to large-scale electrical infrastructure projects across cities and towns. We handle everything from supply and installation to testing, commissioning, and maintenance with precision and professionalism.
                </p>
                <p>
                  With over two decades of experience, we have successfully completed numerous government and private projects, establishing ourselves as a trusted partner in the electrical industry.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-6">
              <Card className="text-center hover:shadow-lg transition-shadow duration-300">
                <CardContent className="pt-8 pb-8">
                  <div className="text-4xl font-bold text-blue-600 mb-2">1999</div>
                  <div className="text-gray-600">Established</div>
                </CardContent>
              </Card>
              <Card className="text-center hover:shadow-lg transition-shadow duration-300">
                <CardContent className="pt-8 pb-8">
                  <div className="text-4xl font-bold text-blue-600 mb-2">500+</div>
                  <div className="text-gray-600">Projects</div>
                </CardContent>
              </Card>
              <Card className="text-center hover:shadow-lg transition-shadow duration-300">
                <CardContent className="pt-8 pb-8">
                  <div className="text-4xl font-bold text-blue-600 mb-2">A-Class</div>
                  <div className="text-gray-600">Govt Contractor</div>
                </CardContent>
              </Card>
              <Card className="text-center hover:shadow-lg transition-shadow duration-300">
                <CardContent className="pt-8 pb-8">
                  <div className="text-4xl font-bold text-blue-600 mb-2">100%</div>
                  <div className="text-gray-600">Client Satisfaction</div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              Our Mission & Vision
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card className="hover:shadow-xl transition-shadow duration-300">
              <CardContent className="p-8">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 text-blue-600 rounded-full mb-6">
                  <Eye className="h-8 w-8" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-4">Our Vision</h3>
                <p className="text-gray-700 leading-relaxed">
                  To be recognized as a leading Contract company in Nation, through our services as per customer satisfaction.
                </p>
              </CardContent>
            </Card>
            <Card className="hover:shadow-xl transition-shadow duration-300">
              <CardContent className="p-8">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-yellow-100 text-yellow-600 rounded-full mb-6">
                  <Target className="h-8 w-8" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-4">Our Mission</h3>
                <p className="text-gray-700 leading-relaxed">
                  To be a Company committed to deliver task on time as per customer needs.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Goals Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              Our Goals
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              The objectives that drive our commitment to excellence
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: <Award className="h-8 w-8" />, title: 'Goal #1', description: 'Provide & develop strong leadership with Integrity.' },
              { icon: <Shield className="h-8 w-8" />, title: 'Goal #2', description: 'To respect the well-being of our workers & protect the environment.' },
              { icon: <Target className="h-8 w-8" />, title: 'Goal #3', description: 'Quality, Satisfaction, Teamwork & Effective communication.' },
            ].map((goal, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow duration-300">
                <CardContent className="pt-8 pb-8">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 text-blue-600 rounded-full mb-4">
                    {goal.icon}
                  </div>
                  <h3 className="text-xl font-semibold mb-2 text-slate-900">{goal.title}</h3>
                  <p className="text-gray-600">{goal.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Expertise Areas */}
      <section className="py-20 bg-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Our Expertise
            </h2>
            <p className="text-xl text-blue-100">
              Comprehensive electrical solutions across multiple domains
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              'Supply & Installation',
              'Testing & Commissioning',
              'Maintenance & Repair',
              'Government Projects',
              'Private Infrastructure',
              'Smart City Solutions',
            ].map((item, index) => (
              <div key={index} className="bg-white bg-opacity-10 backdrop-blur-sm rounded-lg p-6 hover:bg-opacity-20 transition-all duration-300">
                <p className="text-lg font-medium">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Banking Partners & Sister Concerns */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Banking Partners */}
            <div>
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold text-slate-900 mb-4">
                  Banking Partners
                </h2>
              </div>
              <div className="space-y-4">
                {[
                  'Punjab National Bank (PNB)',
                  'State Bank of India (SBI)',
                  'Central Bank of India',
                ].map((bank, index) => (
                  <Card key={index} className="hover:shadow-lg transition-shadow duration-300">
                    <CardContent className="p-6 flex items-center">
                      <div className="w-2 h-12 bg-blue-600 rounded mr-4"></div>
                      <p className="text-gray-800 font-medium">{bank}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Sister Concerns */}
            <div>
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold text-slate-900 mb-4">
                  Sister Concerns
                </h2>
              </div>
              <div className="space-y-4">
                <Card className="hover:shadow-lg transition-shadow duration-300">
                  <CardContent className="p-6">
                    <div className="flex items-start">
                      <div className="w-2 h-12 bg-yellow-500 rounded mr-4"></div>
                      <div>
                        <p className="text-gray-800 font-semibold">M/s Gleamway Lights Solution</p>
                        <p className="text-gray-600 text-sm">Dehradun, Uttarakhand</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                <Card className="hover:shadow-lg transition-shadow duration-300">
                  <CardContent className="p-6">
                    <div className="flex items-start">
                      <div className="w-2 h-12 bg-yellow-500 rounded mr-4"></div>
                      <div>
                        <p className="text-gray-800 font-semibold">M/s Maanvik Contractor</p>
                        <p className="text-gray-600 text-sm">Muzaffarnagar, Uttar Pradesh</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
