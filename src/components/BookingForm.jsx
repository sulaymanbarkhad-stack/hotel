import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { createBooking } from '../features/bookings/bookingSlice';
import { motion } from 'framer-motion';

const BookingForm = ({ roomId, roomPrice, onSuccess }) => {
    const dispatch = useDispatch();
    const { user, isAuthenticated } = useSelector((state) => state.auth);

    const [formData, setFormData] = useState({
        guestName: user?.username || '',
        dates: '',
    });

    const [status, setStatus] = useState('idle'); // idle, submitting, success

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!isAuthenticated) {
            alert('Please login to book a room');
            return;
        }

        setStatus('submitting');

        // Create booking object
        const booking = {
            roomId,
            guestName: formData.guestName,
            dates: formData.dates,
            status: 'confirmed', // Mock auto-confirmation
            totalPrice: roomPrice // Simplified calculation
        };

        try {
            await dispatch(createBooking(booking)).unwrap();
            setStatus('success');
            if (onSuccess) onSuccess();
        } catch (err) {
            alert('Failed to book room');
            setStatus('idle');
        }
    };

    if (status === 'success') {
        return (
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="bg-green-50 p-6 rounded-xl text-center"
            >
                <h3 className="text-xl font-bold text-green-800 mb-2">Booking Confirmed!</h3>
                <p className="text-green-600">Thank you for choosing Hormuud Hotel.</p>
            </motion.div>
        );
    }

    return (
        <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
            <h3 className="text-xl font-bold mb-4">Book This Room</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                    <input
                        type="text"
                        required
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        value={formData.guestName}
                        onChange={(e) => setFormData({ ...formData, guestName: e.target.value })}
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Dates</label>
                    <input
                        type="text"
                        placeholder="e.g. 2024-02-10 to 2024-02-12"
                        required
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        value={formData.dates}
                        onChange={(e) => setFormData({ ...formData, dates: e.target.value })}
                    />
                    <p className="text-xs text-gray-500 mt-1">Format: YYYY-MM-DD to YYYY-MM-DD</p>
                </div>

                <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-lg transition-colors disabled:opacity-50"
                >
                    {status === 'submitting' ? 'Processing...' : 'Confirm Booking'}
                </button>
            </form>
        </div>
    );
};

export default BookingForm;
