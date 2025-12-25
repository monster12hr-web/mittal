// Mock data and functions for frontend-only implementation

export const mockSubmitContactForm = async (formData) => {
  // Simulate API call delay
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  // Store in localStorage for demo purposes
  const contacts = JSON.parse(localStorage.getItem('contacts') || '[]');
  contacts.push({
    ...formData,
    id: Date.now(),
    timestamp: new Date().toISOString(),
    type: 'contact'
  });
  localStorage.setItem('contacts', JSON.stringify(contacts));
  
  return { success: true, message: 'Contact form submitted successfully' };
};

export const mockSubmitQuoteRequest = async (formData) => {
  // Simulate API call delay
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  // Store in localStorage for demo purposes
  const quotes = JSON.parse(localStorage.getItem('quotes') || '[]');
  quotes.push({
    ...formData,
    id: Date.now(),
    timestamp: new Date().toISOString(),
    type: 'quote'
  });
  localStorage.setItem('quotes', JSON.stringify(quotes));
  
  return { success: true, message: 'Quote request submitted successfully' };
};

// Helper to get all submissions (for admin/testing purposes)
export const getAllSubmissions = () => {
  const contacts = JSON.parse(localStorage.getItem('contacts') || '[]');
  const quotes = JSON.parse(localStorage.getItem('quotes') || '[]');
  return { contacts, quotes };
};
