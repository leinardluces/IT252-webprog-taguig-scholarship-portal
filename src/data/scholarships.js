import newsImage from '../assets/news-1.png'
import pdfIcon from '../assets/icon-pdf.svg'

export const announcements = [
  { id: 'submission', title: 'Schedule of Submission', date: 'September 16, 2026', image: newsImage, href: '#announcements', source: 'https://www.facebook.com/share/p/1AHsT9NATX/' },
]

export const documents = [
  { id: 'merit', title: 'Merit Requirements', date: 'August 26, 2027' },
  { id: 'apply', title: 'How to Apply', date: 'August 26, 2027' },
  { id: 'type', title: 'Scholarship Type', date: 'August 26, 2027' },
].map((item) => ({ ...item, image: pdfIcon, href: '#submission-requirements' }))

export const checklist = [
  { id: 'enrollment', title: 'Enrollment Form', text: 'Certified true copy of your current enrollment or registration form.' },
  { id: 'grades', title: 'Certificate of Grades', text: 'Certified true copy of your previous semester’s grades with school seal and signature.' },
  { id: 'id', title: 'Valid Identification', text: 'Photocopy of a valid school or government ID (front and back, with name and signature).' },
]

export const notifications = [
  { id: 'review', title: 'Application Under Review', text: 'Your scholarship application is being reviewed. We’ll notify you once there’s an update.', date: '10:00 AM' },
  { id: 'schedule', title: 'Submission Schedule Available', text: 'Check your assigned submission date by barangay. Submit your requirements from 8 AM to 3 PM.', date: 'September 18, 2025', important: true, href: '#submission-requirements' },
  { id: 'announcement', title: 'Scholarship Announcement', text: 'The submission schedule for SY 2026–2027 will be announced this week. Prepare your requirements!', date: 'September 16, 2025', important: true, href: '#announcements' },
]

export const payments = [
  { id: '0926100', amount: 15000, date: 'August 6, 2026' },
  { id: '0837264', amount: 15000, date: 'December 6, 2025' },
]
