import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';

const Products = () => {
  const categories = [
    {
      title: 'Wires & Cables',
      description: 'High-quality electrical wires, cables, and conductors',
      image: 'https://images.unsplash.com/photo-1563068261-13ebbdf16aa3?q=85',
      products: ['PVC Insulated Wires', 'Multi-core Cables', 'Armored Cables', 'Flexible Cables', 'LT/HT Cables']
    },
    {
      title: 'Switches & MCBs',
      description: 'Switches, circuit breakers, and protection devices',
      image: 'https://images.unsplash.com/photo-1759830337357-29c472b6746c?q=85',
      products: ['Modular Switches', 'MCBs & RCCBs', 'Distribution Boards', 'Isolators', 'Change Over Switches']
    },
    {
      title: 'LED Lights & Fixtures',
      description: 'Energy-efficient lighting solutions',
      image: 'https://images.unsplash.com/photo-1759562082240-c1c30da0a284?q=85',
      products: ['LED Bulbs', 'LED Tube Lights', 'Panel Lights', 'Street Lights', 'Flood Lights']
    },
    {
      title: 'Electrical Accessories',
      description: 'Complete range of electrical accessories',
      image: 'https://images.pexels.com/photos/3615721/pexels-photo-3615721.jpeg',
      products: ['Sockets & Plugs', 'Junction Boxes', 'Conduits & Pipes', 'Cable Trays', 'Electrical Tapes']
    },
  ];

  const brands = [
    'Havells', 'Philips', 'Polycab', 'Finolex', 'Anchor', 'Legrand', 'Schneider', 'Syska'
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-slate-900 py-20 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Electrical Products & Supplies</h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Quality electrical products from trusted brands for all your needs
            </p>
          </div>
        </div>
      </section>

      {/* Product Categories */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              Product Categories
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Browse our extensive range of electrical supplies
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {categories.map((category, index) => (
              <Card key={index} className="overflow-hidden hover:shadow-xl transition-all duration-300">
                <div className="grid grid-cols-1 md:grid-cols-2">
                  <div
                    className="h-64 md:h-auto bg-cover bg-center"
                    style={{ backgroundImage: `url(${category.image})` }}
                  />
                  <CardContent className="p-6 flex flex-col justify-center">
                    <h3 className="text-2xl font-bold text-slate-900 mb-2">{category.title}</h3>
                    <p className="text-gray-600 mb-4">{category.description}</p>
                    <ul className="space-y-2">
                      {category.products.map((product, idx) => (
                        <li key={idx} className="flex items-center text-sm text-gray-700">
                          <span className="w-1.5 h-1.5 bg-blue-600 rounded-full mr-2"></span>
                          {product}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Brands Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              Trusted Brands We Supply
            </h2>
            <p className="text-lg text-gray-600">
              Authorized dealers of leading electrical brands
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-4">
            {brands.map((brand, index) => (
              <Badge
                key={index}
                variant="outline"
                className="px-6 py-3 text-lg border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white transition-colors duration-200"
              >
                {brand}
              </Badge>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              Why Buy From Us?
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: 'Genuine Products', desc: 'All products are 100% genuine and certified' },
              { title: 'Competitive Prices', desc: 'Best market prices with bulk discounts' },
              { title: 'Quality Assurance', desc: 'Products come with manufacturer warranty' },
              { title: 'Fast Delivery', desc: 'Quick delivery across Haridwar and nearby areas' },
            ].map((feature, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow duration-300">
                <CardContent className="pt-8 pb-8">
                  <h3 className="text-xl font-semibold mb-2 text-slate-900">{feature.title}</h3>
                  <p className="text-gray-600">{feature.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-blue-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Looking for Specific Products?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Contact us for product availability, pricing, and bulk orders
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:+918630183785"
              className="inline-flex items-center justify-center px-8 py-3 bg-white text-blue-600 hover:bg-gray-100 font-medium rounded-md transition-colors duration-200"
            >
              Call Us
            </a>
            <a
              href="/contact"
              className="inline-flex items-center justify-center px-8 py-3 bg-yellow-500 hover:bg-yellow-600 text-slate-900 font-medium rounded-md transition-colors duration-200"
            >
              Send Inquiry
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Products;
