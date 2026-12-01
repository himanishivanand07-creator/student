export const defaultStudent = {
  fullName: 'Aarav Sharma',
  email: 'aarav.sharma@example.com',
  phone: '9876543210',
  rollNumber: '1MV23CS042',
  course: 'B.Tech Computer Science',
  semester: 'Semester 4',
  city: 'Bengaluru',
  state: 'Karnataka',
  pincode: '560064',
  address: '14, 3rd Cross, Jayanagar',
  abcId: '',
}

export const statesAndCities = {
  'Andhra Pradesh': ['Amaravati', 'Visakhapatnam', 'Vijayawada'],
  'Delhi NCR': ['New Delhi', 'Noida', 'Gurugram'],
  Karnataka: ['Bengaluru', 'Mysuru', 'Mangaluru'],
  Kerala: ['Kochi', 'Thiruvananthapuram', 'Kozhikode'],
  Maharashtra: ['Mumbai', 'Pune', 'Nagpur'],
  'Tamil Nadu': ['Chennai', 'Coimbatore', 'Madurai'],
  Telangana: ['Hyderabad', 'Warangal', 'Karimnagar'],
  'Uttar Pradesh': ['Lucknow', 'Noida', 'Varanasi'],
  'West Bengal': ['Kolkata', 'Howrah', 'Durgapur'],
}

export const branches = [
  'B.Tech Computer Science',
  'B.Tech Electronics & Communication',
  'B.Sc. Data Science',
  'BCA',
  'B.Com',
]

export const semesters = Array.from({ length: 8 }, (_, index) => `Semester ${index + 1}`)
