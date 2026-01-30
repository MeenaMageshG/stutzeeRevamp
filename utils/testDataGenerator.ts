/**
 * Utility to generate unique test data
 */

export function generateUniqueEmail(prefix: string = 'organiser'): string {
  const timestamp = Date.now();
  const random = Math.floor(Math.random() * 10000);
  return `${prefix}_${timestamp}_${random}@stutzee.com`;
}

export function generateUniquePhone(): string {
  // Generate 10-digit phone number starting with 9
  const random = Math.floor(Math.random() * 1000000000);
  const phone = 9000000000 + random;
  return phone.toString();
}

export function generateTestOrganiserData() {
  const timestamp = Date.now();
  return {
    name: `TestOrganiser_${timestamp}`,
    email: generateUniqueEmail('organiser'),
    phone: generateUniquePhone(),
    organisation: `Test Org ${timestamp}`,
    password: 'SecurePass@123',
    confirmPassword: 'SecurePass@123',
  };
}

export function generateTestEventData() {
  const timestamp = Date.now();
  const eventDate = new Date();
  eventDate.setDate(eventDate.getDate() + 7);
  const formattedDate = eventDate.toISOString().split('T')[0];

  return {
    name: `TestEvent_${timestamp}`,
    description: 'This is a test event created via automation',
    date: formattedDate,
    time: '10:00',
    location: 'Test Location, City, Country',
    category: 'Conference',
    status: 'Active',
  };
}
