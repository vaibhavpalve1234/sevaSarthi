import { Router } from 'express';
import { ServiceController } from '../controllers/ServiceController';
import { BookingController } from '../controllers/BookingController';
import { MarketService } from '../services/MarketService';
import { BookingManager } from '../services/BookingManager';
import { SupabaseServiceRepository } from '../repositories/SupabaseServiceRepository';
import { SupabaseBookingRepository } from '../repositories/SupabaseBookingRepository';

const router = Router();

// Dependency Injection Setup
const serviceRepository = new SupabaseServiceRepository();
const bookingRepository = new SupabaseBookingRepository();

const marketService = new MarketService(serviceRepository);
const bookingManager = new BookingManager(bookingRepository);

const serviceController = new ServiceController(marketService);
const bookingController = new BookingController(bookingManager);

// Route Definitions
router.get('/services', serviceController.getAllServices);
router.get('/bookings', bookingController.getBookings);
router.post('/bookings', bookingController.createBooking);
router.patch('/bookings/:id/status', bookingController.updateStatus);

export default router;
