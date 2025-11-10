import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Booking from './models/Booking.js';
import Room from './models/Room.js';
import Customer from './models/Customer.js';
import Staff from './models/Staff.js';
import Inventory from './models/Inventory.js';
import Payment from './models/Payment.js';
import Feedback from './models/Feedback.js';
import Admin from './models/Admin.js';

dotenv.config();

const generateTransactionId = () => {
  return `TXN-${Date.now()}-${Math.random().toString(36).substring(2, 10).toUpperCase()}`;
};

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/hotel-kai');
    console.log('✅ Connected to MongoDB');

    // Clear existing data
    await Booking.deleteMany({});
    await Room.deleteMany({});
    await Customer.deleteMany({});
    await Staff.deleteMany({});
    await Inventory.deleteMany({});
    await Payment.deleteMany({});
    await Feedback.deleteMany({});
    console.log('🗑️  Cleared existing data');

    // Create Rooms
    const rooms = await Room.insertMany([
      {
        name: 'Ocean Villa 101',
        type: 'Overwater Villa',
        price: 850,
        status: 'Booked',
        capacity: 2,
        amenities: ['WiFi', 'Ocean View', 'Spa', 'Coffee'],
        description: 'Luxurious overwater villa with direct ocean access',
        image_url: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&q=80',
      },
      {
        name: 'Beach Suite 201',
        type: 'Beachfront Suite',
        price: 650,
        status: 'Available',
        capacity: 4,
        amenities: ['WiFi', 'Ocean View', 'Coffee', 'Capacity'],
        description: 'Spacious beachfront suite with private terrace',
        image_url: 'https://images.unsplash.com/photo-1540541338287-41700207dee6?w=800&q=80',
      },
      {
        name: 'Garden Villa 301',
        type: 'Garden Villa',
        price: 450,
        status: 'Available',
        capacity: 2,
        amenities: ['WiFi', 'Coffee'],
        description: 'Tranquil garden villa surrounded by tropical foliage',
        image_url: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=800&q=80',
      },
      {
        name: 'Presidential Suite 401',
        type: 'Presidential Suite',
        price: 1500,
        status: 'Booked',
        capacity: 6,
        amenities: ['WiFi', 'Ocean View', 'Spa', 'Coffee', 'Capacity'],
        description: 'Ultimate luxury with panoramic ocean views',
        image_url: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&q=80',
      },
      {
        name: 'Deluxe Ocean View 501',
        type: 'Deluxe Room',
        price: 550,
        status: 'Available',
        capacity: 2,
        amenities: ['WiFi', 'Ocean View'],
        description: 'Comfortable room with stunning ocean views',
        image_url: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80',
      },
      {
        name: 'Family Villa 601',
        type: 'Family Villa',
        price: 950,
        status: 'Available',
        capacity: 6,
        amenities: ['WiFi', 'Ocean View', 'Capacity'],
        description: 'Perfect for families with multiple bedrooms',
        image_url: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=800&q=80',
      },
    ]);
    console.log(`✅ Created ${rooms.length} rooms`);

    // Create Customers
    const customers = await Customer.insertMany([
      {
        full_name: 'Sarah Johnson',
        email: 'sarah.johnson@email.com',
        phone: '+1-555-0101',
        nationality: 'United States',
        membership: 'Platinum',
        total_stays: 12,
        total_spent: 12500,
        currency: 'USD',
      },
      {
        full_name: 'Mohammed Al-Rashid',
        email: 'm.alrashid@email.com',
        phone: '+971-50-1234567',
        nationality: 'United Arab Emirates',
        membership: 'Gold',
        total_stays: 8,
        total_spent: 8500,
        currency: 'USD',
      },
      {
        full_name: 'Emma Thompson',
        email: 'emma.thompson@email.com',
        phone: '+44-20-7946-0958',
        nationality: 'United Kingdom',
        membership: 'Gold',
        total_stays: 6,
        total_spent: 6200,
        currency: 'GBP',
      },
      {
        full_name: 'Hiroshi Tanaka',
        email: 'h.tanaka@email.com',
        phone: '+81-3-1234-5678',
        nationality: 'Japan',
        membership: 'Silver',
        total_stays: 4,
        total_spent: 4200,
        currency: 'JPY',
      },
      {
        full_name: 'Priya Sharma',
        email: 'priya.sharma@email.com',
        phone: '+91-11-2345-6789',
        nationality: 'India',
        membership: 'Silver',
        total_stays: 3,
        total_spent: 2800,
        currency: 'INR',
      },
      {
        full_name: 'Jean Dubois',
        email: 'j.dubois@email.com',
        phone: '+33-1-2345-6789',
        nationality: 'France',
        membership: 'Regular',
        total_stays: 2,
        total_spent: 1800,
        currency: 'EUR',
      },
      {
        full_name: 'Michael Chen',
        email: 'm.chen@email.com',
        phone: '+86-10-1234-5678',
        nationality: 'China',
        membership: 'Gold',
        total_stays: 5,
        total_spent: 5500,
        currency: 'USD',
      },
      {
        full_name: 'Isabella Rodriguez',
        email: 'i.rodriguez@email.com',
        phone: '+34-91-123-4567',
        nationality: 'Spain',
        membership: 'Regular',
        total_stays: 1,
        total_spent: 950,
        currency: 'EUR',
      },
    ]);
    console.log(`✅ Created ${customers.length} customers`);

    // Create Staff
    const staff = await Staff.insertMany([
      {
        full_name: 'Ahmed Hassan',
        email: 'ahmed.hassan@kaimaldives.com',
        phone: '+960-792-1234',
        role: 'General Manager',
        department: 'Management',
        nationality: 'Maldives',
        location: 'Male, Maldives',
        status: 'Active',
      },
      {
        full_name: 'Sophie Laurent',
        email: 'sophie.laurent@kaimaldives.com',
        phone: '+960-792-1235',
        role: 'Guest Relations Manager',
        department: 'Guest Relations',
        nationality: 'France',
        location: 'Resort',
        status: 'Active',
      },
      {
        full_name: 'Raj Patel',
        email: 'raj.patel@kaimaldives.com',
        phone: '+960-792-1236',
        role: 'Head Chef',
        department: 'Culinary',
        nationality: 'India',
        location: 'Resort',
        status: 'Active',
      },
      {
        full_name: 'Maria Santos',
        email: 'maria.santos@kaimaldives.com',
        phone: '+960-792-1237',
        role: 'Spa Director',
        department: 'Spa & Wellness',
        nationality: 'Philippines',
        location: 'Resort',
        status: 'Active',
      },
      {
        full_name: 'David Kim',
        email: 'david.kim@kaimaldives.com',
        phone: '+960-792-1238',
        role: 'Front Desk Supervisor',
        department: 'Front Desk',
        nationality: 'South Korea',
        location: 'Resort',
        status: 'Active',
      },
      {
        full_name: 'Fatima Ali',
        email: 'fatima.ali@kaimaldives.com',
        phone: '+960-792-1239',
        role: 'Housekeeping Manager',
        department: 'Housekeeping',
        nationality: 'Maldives',
        location: 'Resort',
        status: 'Active',
      },
      {
        full_name: 'James Wilson',
        email: 'james.wilson@kaimaldives.com',
        phone: '+960-792-1240',
        role: 'Maintenance Supervisor',
        department: 'Maintenance',
        nationality: 'Australia',
        location: 'Resort',
        status: 'Active',
      },
    ]);
    console.log(`✅ Created ${staff.length} staff members`);

    // Create Bookings
    const bookings = await Booking.insertMany([
      {
        guest_name: 'Sarah Johnson',
        country: 'United States',
        room_name: 'Ocean Villa 101',
        check_in: new Date('2025-01-15'),
        check_out: new Date('2025-01-22'),
        status: 'Checked-In',
        total_amount: 5950,
        currency: 'USD',
      },
      {
        guest_name: 'Mohammed Al-Rashid',
        country: 'United Arab Emirates',
        room_name: 'Presidential Suite 401',
        check_in: new Date('2025-01-20'),
        check_out: new Date('2025-01-27'),
        status: 'Confirmed',
        total_amount: 10500,
        currency: 'USD',
      },
      {
        guest_name: 'Emma Thompson',
        country: 'United Kingdom',
        room_name: 'Beach Suite 201',
        check_in: new Date('2025-02-01'),
        check_out: new Date('2025-02-08'),
        status: 'Pending',
        total_amount: 4550,
        currency: 'GBP',
      },
      {
        guest_name: 'Hiroshi Tanaka',
        country: 'Japan',
        room_name: 'Garden Villa 301',
        check_in: new Date('2025-01-10'),
        check_out: new Date('2025-01-15'),
        status: 'Checked-Out',
        total_amount: 2250,
        currency: 'JPY',
      },
    ]);
    console.log(`✅ Created ${bookings.length} bookings`);

    // Create Payments
    const payments = await Payment.insertMany([
      {
        transaction_id: generateTransactionId(),
        guest_name: 'Sarah Johnson',
        amount: 5950,
        currency: 'USD',
        payment_method: 'Credit Card',
        card_provider: 'Visa',
        status: 'Paid',
        booking_id: bookings[0]._id,
      },
      {
        transaction_id: generateTransactionId(),
        guest_name: 'Mohammed Al-Rashid',
        amount: 10500,
        currency: 'USD',
        payment_method: 'Credit Card',
        card_provider: 'Mastercard',
        status: 'Paid',
        booking_id: bookings[1]._id,
      },
      {
        transaction_id: generateTransactionId(),
        guest_name: 'Emma Thompson',
        amount: 4550,
        currency: 'GBP',
        payment_method: 'Bank Transfer',
        status: 'Pending',
        booking_id: bookings[2]._id,
      },
      {
        transaction_id: generateTransactionId(),
        guest_name: 'Hiroshi Tanaka',
        amount: 2250,
        currency: 'JPY',
        payment_method: 'Credit Card',
        card_provider: 'JCB',
        status: 'Paid',
        booking_id: bookings[3]._id,
      },
    ]);
    console.log(`✅ Created ${payments.length} payments`);

    // Create Inventory
    const inventory = await Inventory.insertMany([
      {
        item_name: 'Towels',
        category: 'Linen',
        quantity: 450,
        unit: 'pieces',
        status: 'Sufficient',
        min_threshold: 200,
        supplier: 'Luxury Linens Co.',
        cost_per_unit: 15,
      },
      {
        item_name: 'Shampoo',
        category: 'Toiletries',
        quantity: 120,
        unit: 'bottles',
        status: 'Stable',
        min_threshold: 50,
        supplier: 'Premium Care Supplies',
        cost_per_unit: 8,
      },
      {
        item_name: 'Coffee Beans',
        category: 'Food & Beverage',
        quantity: 35,
        unit: 'kg',
        status: 'Low',
        min_threshold: 40,
        supplier: 'Maldives Coffee Importers',
        cost_per_unit: 25,
      },
      {
        item_name: 'Wine Bottles',
        category: 'Beverage',
        quantity: 8,
        unit: 'bottles',
        status: 'Critical',
        min_threshold: 20,
        supplier: 'International Wine Distributors',
        cost_per_unit: 45,
      },
      {
        item_name: 'Bed Sheets',
        category: 'Linen',
        quantity: 180,
        unit: 'sets',
        status: 'Stable',
        min_threshold: 100,
        supplier: 'Luxury Linens Co.',
        cost_per_unit: 35,
      },
      {
        item_name: 'Soap Bars',
        category: 'Toiletries',
        quantity: 250,
        unit: 'pieces',
        status: 'Sufficient',
        min_threshold: 150,
        supplier: 'Premium Care Supplies',
        cost_per_unit: 3,
      },
    ]);
    console.log(`✅ Created ${inventory.length} inventory items`);

    // Create Feedback
    const feedbacks = await Feedback.insertMany([
      {
        guest_name: 'Sarah Johnson',
        country: 'United States',
        rating: 5,
        comment: 'Absolutely stunning! The overwater villa exceeded all expectations. The service was impeccable.',
        category: 'Overall',
      },
      {
        guest_name: 'Hiroshi Tanaka',
        country: 'Japan',
        rating: 4,
        comment: 'Beautiful location and very clean rooms. The spa experience was wonderful.',
        category: 'Service',
      },
      {
        guest_name: 'Emma Thompson',
        country: 'United Kingdom',
        rating: 5,
        comment: 'Best vacation ever! The staff went above and beyond. Highly recommend.',
        category: 'Overall',
        response: 'Thank you for your wonderful feedback! We are delighted you enjoyed your stay.',
      },
      {
        guest_name: 'Mohammed Al-Rashid',
        country: 'United Arab Emirates',
        rating: 5,
        comment: 'Luxury at its finest. The presidential suite was magnificent.',
        category: 'Room',
      },
      {
        guest_name: 'Priya Sharma',
        country: 'India',
        rating: 4,
        comment: 'Great food and excellent service. The beach was pristine.',
        category: 'Food',
      },
      {
        guest_name: 'Michael Chen',
        country: 'China',
        rating: 5,
        comment: 'Perfect honeymoon destination. Everything was perfect!',
        category: 'Overall',
      },
    ]);
    console.log(`✅ Created ${feedbacks.length} feedback entries`);

    // Create default admin
    const existingAdmin = await Admin.findOne({ email: 'admin@kaimaldives.com' });
    if (!existingAdmin) {
      await Admin.create({
        name: 'Admin User',
        email: 'admin@kaimaldives.com',
        password: 'admin123',
        role: 'admin',
      });
      console.log('✅ Created default admin (admin@kaimaldives.com / admin123)');
    }

    console.log('\n🎉 Seeding completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding error:', error);
    process.exit(1);
  }
};

seedData();


