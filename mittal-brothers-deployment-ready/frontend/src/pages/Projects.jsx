import { useState } from 'react';
import { Card } from '../components/ui/card';

const Projects = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'All Projects' },
    { id: 'solar', name: 'Solar' },
    { id: 'lighting', name: 'Lighting' },
    { id: 'substation', name: 'Substations' },
    { id: 'infrastructure', name: 'Infrastructure' },
  ];

  const projects = [
    {
      title: 'Street Lighting Project',
      category: 'lighting',
      location: 'Haridwar, Uttarakhand',
      image: 'https://images.unsplash.com/photo-1669615654916-f927f01309ac'
    },
    {
      title: 'Electrical Panel Installation',
      category: 'substation',
      location: 'Muzaffarnagar, UP',
      image: 'https://images.unsplash.com/photo-1607631697491-61972eecf928'
    },
    {
      title: 'Industrial Power System',
      category: 'infrastructure',
      location: 'Roorkee, Uttarakhand',
      image: 'https://images.unsplash.com/photo-1759692071712-adc78a8516c8'
    },
    {
      title: 'Solar Panel Installation',
      category: 'solar',
      location: 'Dehradun, Uttarakhand',
      image: 'https://images.unsplash.com/photo-1668097613572-40b7c11c8727'
    },
    {
      title: 'Electrical Wiring Project',
      category: 'infrastructure',
      location: 'Haridwar, Uttarakhand',
      image: 'https://images.unsplash.com/photo-1751486289947-4f5f5961b3aa'
    },
    {
      title: 'Solar Power Plant',
      category: 'solar',
      location: 'Saharanpur, UP',
      image: 'https://images.unsplash.com/photo-1668578841382-90d7099ee848'
    },
    {
      title: 'Power Transmission Lines',
      category: 'infrastructure',
      location: 'Muzaffarnagar, UP',
      image: 'https://images.unsplash.com/photo-1659534198700-b52e206d8516'
    },
    {
      title: 'Transformer Installation',
      category: 'substation',
      location: 'Haridwar, Uttarakhand',
      image: 'https://images.unsplash.com/photo-1759830337357-29c472b6746c'
    },
  ];

  const filteredProjects = selectedCategory === 'all'
    ? projects
    : projects.filter(project => project.category === selectedCategory);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-slate-900 py-20 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Our Projects</h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Showcasing our expertise through successfully completed electrical projects
            </p>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-6 py-2 rounded-full font-medium transition-all duration-200 ${
                  selectedCategory === category.id
                    ? 'bg-blue-600 text-white shadow-lg'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, index) => (
              <Card
                key={index}
                className="overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
              >
                <div
                  className="h-64 bg-cover bg-center"
                  style={{ backgroundImage: `url(${project.image})` }}
                />
                <div className="p-6">
                  <h3 className="text-xl font-bold text-slate-900 mb-2">{project.title}</h3>
                  <p className="text-gray-600 text-sm">{project.location}</p>
                </div>
              </Card>
            ))}
          </div>

          {filteredProjects.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">No projects found in this category.</p>
            </div>
          )}
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Our Track Record
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { number: '500+', label: 'Completed Projects' },
              { number: '50+', label: 'Government Projects' },
              { number: '100+', label: 'Solar Installations' },
              { number: '200+', label: 'Lighting Projects' },
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl md:text-5xl font-bold mb-2">{stat.number}</div>
                <div className="text-sm md:text-base text-blue-100">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-slate-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Start Your Project With Us
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Let's discuss how we can bring your electrical project to life
          </p>
          <a
            href="/contact"
            className="inline-flex items-center justify-center px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-md transition-colors duration-200"
          >
            Contact Us Today
          </a>
        </div>
      </section>
    </div>
  );
};

export default Projects;
