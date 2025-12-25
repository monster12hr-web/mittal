import { Card, CardContent } from '../components/ui/card';
import { Zap, Sun, Lightbulb, Construction, Wrench, Cable } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: <Zap className="h-10 w-10" />,
      title: 'HT/LT Panels & Transformers',
      description: 'Installation and maintenance of high tension and low tension panels, distribution transformers, and power substations.',
      image: 'https://images.unsplash.com/photo-1544724569-5f546fd6f2b5?q=85'
    },
    {
      icon: <Lightbulb className="h-10 w-10" />,
      title: 'Street & Decorative Lighting',
      description: 'Complete street lighting solutions, decorative poles, LED lighting systems, and smart city lighting projects.',
      image: 'https://images.unsplash.com/photo-1641927854144-3c2c11371272?q=85'
    },
    {
      icon: <Sun className="h-10 w-10" />,
      title: 'Solar Power Plants',
      description: 'Design, installation, and maintenance of solar power generation systems for residential, commercial, and industrial use.',
      image: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?q=85'
    },
    {
      icon: <Construction className="h-10 w-10" />,
      title: 'Smart City Projects',
      description: 'Modern electrical infrastructure for smart cities including intelligent lighting, power distribution, and monitoring systems.',
      image: 'https://images.unsplash.com/photo-1650658357305-d796f94ccfba?q=85'
    },
    {
      icon: <Cable className="h-10 w-10" />,
      title: 'Overhead Lines & AB Cables',
      description: 'Installation of 33/11 KV overhead lines, AB cable supply, laying, and testing for power transmission and distribution.',
      image: 'https://images.unsplash.com/photo-1613665813446-82a78c468a1d?q=85'
    },
    {
      icon: <Wrench className="h-10 w-10" />,
      title: 'Electrical Maintenance',
      description: 'Comprehensive electrical maintenance, repair services, fault detection, and preventive maintenance programs.',
      image: 'https://images.unsplash.com/photo-1558054665-fbe00cd7d920?q=85'
    },
  ];

  const additionalServices = [
    'Indoor & Outdoor Electrical Works',
    'Facade Lighting Installation',
    'High Mast Lighting Installation',
    'Flood Lights & LED Lighting',
    'Electrical Testing & Commissioning',
    'Power Distribution Systems',
    '24/7 Emergency Services',
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-slate-900 py-20 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Our Services</h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Comprehensive electrical solutions for government and private projects
            </p>
          </div>
        </div>
      </section>

      {/* Main Services */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              What We Offer
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Professional electrical services with 20+ years of experience
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Card key={index} className="overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                <div
                  className="h-48 bg-cover bg-center"
                  style={{ backgroundImage: `url(${service.image})` }}
                />
                <CardContent className="p-6">
                  <div className="inline-flex items-center justify-center w-14 h-14 bg-blue-100 text-blue-600 rounded-full mb-4">
                    {service.icon}
                  </div>
                  <h3 className="text-xl font-semibold mb-3 text-slate-900">{service.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{service.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Services */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              Additional Services
            </h2>
            <p className="text-lg text-gray-600">
              We also specialize in
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {additionalServices.map((service, index) => (
              <div
                key={index}
                className="bg-white rounded-lg p-6 shadow-md hover:shadow-lg transition-shadow duration-300 flex items-center space-x-4"
              >
                <div className="w-2 h-12 bg-blue-600 rounded"></div>
                <p className="text-gray-800 font-medium">{service}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Why Choose Our Services?
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: 'Certified Professionals', desc: 'Experienced and licensed electricians' },
              { title: 'Quality Materials', desc: 'Use of premium electrical components' },
              { title: 'Safety First', desc: 'Strict adherence to safety standards' },
              { title: 'Timely Completion', desc: 'Projects delivered on schedule' },
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-lg p-6 hover:bg-opacity-20 transition-all duration-300">
                  <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                  <p className="text-blue-100">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-slate-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Need Electrical Services?
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Contact us today for a free consultation and quote
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:+918630183785"
              className="inline-flex items-center justify-center px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-md transition-colors duration-200"
            >
              Call: +91 8630183785
            </a>
            <a
              href="/contact"
              className="inline-flex items-center justify-center px-8 py-3 bg-yellow-500 hover:bg-yellow-600 text-slate-900 font-medium rounded-md transition-colors duration-200"
            >
              Request a Quote
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
