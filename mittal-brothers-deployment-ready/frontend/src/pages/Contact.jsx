import { useState } from 'react';
import axios from 'axios';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Label } from '../components/ui/label';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';
import { toast } from 'sonner';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Contact = () => {
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const [quoteForm, setQuoteForm] = useState({
    name: '',
    email: '',
    phone: '',
    projectType: '',
    location: '',
    details: ''
  });

  const [isSubmittingContact, setIsSubmittingContact] = useState(false);
  const [isSubmittingQuote, setIsSubmittingQuote] = useState(false);

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    setIsSubmittingContact(true);
    try {
      const response = await axios.post(`${API}/contact`, contactForm);
      if (response.data.success) {
        toast.success('Message sent successfully! We\'ll contact you soon.');
        setContactForm({ name: '', email: '', phone: '', message: '' });
      }
    } catch (error) {
      console.error('Contact form error:', error);
      toast.error('Failed to send message. Please try again.');
    } finally {
      setIsSubmittingContact(false);
    }
  };

  const handleQuoteSubmit = async (e) => {
    e.preventDefault();
    setIsSubmittingQuote(true);
    try {
      const response = await axios.post(`${API}/quote`, quoteForm);
      if (response.data.success) {
        toast.success('Quote request submitted! We\'ll get back to you soon.');
        setQuoteForm({ name: '', email: '', phone: '', projectType: '', location: '', details: '' });
      }
    } catch (error) {
      console.error('Quote form error:', error);
      toast.error('Failed to submit request. Please try again.');
    } finally {
      setIsSubmittingQuote(false);
    }
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-slate-900 py-20 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Contact Us</h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Get in touch with us for all your electrical needs
            </p>
          </div>
        </div>
      </section>

      {/* Contact Info */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            <Card className="hover:shadow-lg transition-shadow duration-300">
              <CardContent className="pt-6 pb-6 text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-blue-100 text-blue-600 rounded-full mb-4">
                  <Phone className="h-6 w-6" />
                </div>
                <h3 className="font-semibold text-slate-900 mb-2">Phone</h3>
                <a href="tel:+918630183785" className="text-blue-600 hover:underline block text-sm">
                  +91 8630183785
                </a>
                <a href="tel:+919411178718" className="text-blue-600 hover:underline block text-sm">
                  +91 9411178718
                </a>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow duration-300">
              <CardContent className="pt-6 pb-6 text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-blue-100 text-blue-600 rounded-full mb-4">
                  <Mail className="h-6 w-6" />
                </div>
                <h3 className="font-semibold text-slate-900 mb-2">Email</h3>
                <a href="mailto:mittalelectricals2010@gmail.com" className="text-blue-600 hover:underline text-sm">
                  mittalelectricals2010@gmail.com
                </a>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow duration-300">
              <CardContent className="pt-6 pb-6 text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-blue-100 text-blue-600 rounded-full mb-4">
                  <MapPin className="h-6 w-6" />
                </div>
                <h3 className="font-semibold text-slate-900 mb-2">Office</h3>
                <p className="text-gray-600 text-sm">
                  Office No. 05, Bhatia Complex<br />
                  Haridwar (UK) - 249401
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow duration-300">
              <CardContent className="pt-6 pb-6 text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-blue-100 text-blue-600 rounded-full mb-4">
                  <Clock className="h-6 w-6" />
                </div>
                <h3 className="font-semibold text-slate-900 mb-2">Working Hours</h3>
                <p className="text-gray-600 text-sm">
                  Open All Days<br />
                  10:00 AM - 8:00 PM
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Forms */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Contact Form */}
            <Card>
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold text-slate-900 mb-6">Send us a Message</h2>
                <form onSubmit={handleContactSubmit} className="space-y-4">
                  <div>
                    <Label htmlFor="contact-name">Name *</Label>
                    <Input
                      id="contact-name"
                      type="text"
                      required
                      value={contactForm.name}
                      onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <Label htmlFor="contact-email">Email *</Label>
                    <Input
                      id="contact-email"
                      type="email"
                      required
                      value={contactForm.email}
                      onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                      placeholder="your.email@example.com"
                    />
                  </div>
                  <div>
                    <Label htmlFor="contact-phone">Phone *</Label>
                    <Input
                      id="contact-phone"
                      type="tel"
                      required
                      value={contactForm.phone}
                      onChange={(e) => setContactForm({ ...contactForm, phone: e.target.value })}
                      placeholder="+91 1234567890"
                    />
                  </div>
                  <div>
                    <Label htmlFor="contact-message">Message *</Label>
                    <Textarea
                      id="contact-message"
                      required
                      value={contactForm.message}
                      onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                      placeholder="How can we help you?"
                      rows={4}
                    />
                  </div>
                  <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700" disabled={isSubmittingContact}>
                    {isSubmittingContact ? 'Sending...' : 'Send Message'}
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Quote Request Form */}
            <Card>
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold text-slate-900 mb-6">Request a Quote</h2>
                <form onSubmit={handleQuoteSubmit} className="space-y-4">
                  <div>
                    <Label htmlFor="quote-name">Name *</Label>
                    <Input
                      id="quote-name"
                      type="text"
                      required
                      value={quoteForm.name}
                      onChange={(e) => setQuoteForm({ ...quoteForm, name: e.target.value })}
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <Label htmlFor="quote-email">Email *</Label>
                    <Input
                      id="quote-email"
                      type="email"
                      required
                      value={quoteForm.email}
                      onChange={(e) => setQuoteForm({ ...quoteForm, email: e.target.value })}
                      placeholder="your.email@example.com"
                    />
                  </div>
                  <div>
                    <Label htmlFor="quote-phone">Phone *</Label>
                    <Input
                      id="quote-phone"
                      type="tel"
                      required
                      value={quoteForm.phone}
                      onChange={(e) => setQuoteForm({ ...quoteForm, phone: e.target.value })}
                      placeholder="+91 1234567890"
                    />
                  </div>
                  <div>
                    <Label htmlFor="quote-project">Project Type *</Label>
                    <Input
                      id="quote-project"
                      type="text"
                      required
                      value={quoteForm.projectType}
                      onChange={(e) => setQuoteForm({ ...quoteForm, projectType: e.target.value })}
                      placeholder="e.g., Street Lighting, Solar Installation"
                    />
                  </div>
                  <div>
                    <Label htmlFor="quote-location">Location *</Label>
                    <Input
                      id="quote-location"
                      type="text"
                      required
                      value={quoteForm.location}
                      onChange={(e) => setQuoteForm({ ...quoteForm, location: e.target.value })}
                      placeholder="Project location"
                    />
                  </div>
                  <div>
                    <Label htmlFor="quote-details">Project Details</Label>
                    <Textarea
                      id="quote-details"
                      value={quoteForm.details}
                      onChange={(e) => setQuoteForm({ ...quoteForm, details: e.target.value })}
                      placeholder="Provide project details..."
                      rows={3}
                    />
                  </div>
                  <Button type="submit" className="w-full bg-yellow-500 hover:bg-yellow-600 text-slate-900" disabled={isSubmittingQuote}>
                    {isSubmittingQuote ? 'Submitting...' : 'Get Quote'}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">Find Us</h2>
          <div className="rounded-lg overflow-hidden shadow-lg">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3465.9876543210!2d78.1642!3d29.9457!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjnCsDU2JzQ0LjUiTiA3OMKwMDknNTEuMSJF!5e0!3m2!1sen!2sin!4v1234567890"
              width="100%"
              height="450"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Mittal & Brothers Location"
            ></iframe>
          </div>
          <div className="mt-8 space-y-4">
            <Card className="hover:shadow-lg transition-shadow duration-300">
              <CardContent className="p-6">
                <div className="flex items-start space-x-4">
                  <div className="w-2 h-16 bg-blue-600 rounded flex-shrink-0"></div>
                  <div>
                    <p className="text-gray-900 font-bold mb-2">Head Office</p>
                    <p className="text-gray-700">2007/1st Floor, Katra Lacchu Singh, Bhagirath Palace, Delhi - 110006</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="hover:shadow-lg transition-shadow duration-300">
              <CardContent className="p-6">
                <div className="flex items-start space-x-4">
                  <div className="w-2 h-16 bg-blue-600 rounded flex-shrink-0"></div>
                  <div>
                    <p className="text-gray-900 font-bold mb-2">R.O. Office (Haridwar)</p>
                    <p className="text-gray-700">Office No. 05, Bhatia Complex, Near Vishal Mega Mart, Haridwar (UK) - 249401</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="hover:shadow-lg transition-shadow duration-300">
              <CardContent className="p-6">
                <div className="flex items-start space-x-4">
                  <div className="w-2 h-16 bg-blue-600 rounded flex-shrink-0"></div>
                  <div>
                    <p className="text-gray-900 font-bold mb-2">Branch Office (Muzaffarnagar)</p>
                    <p className="text-gray-700">Lane No. 5, Adarsh Colony, Jansath, Muzaffarnagar (UP) - 251314</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
