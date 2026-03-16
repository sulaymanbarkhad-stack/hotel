import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchBookings, updateBookingStatus } from '../../features/bookings/bookingSlice';
import { fetchRooms } from '../../features/rooms/roomSlice';
import { Loader2, CheckCircle, XCircle, Clock, LogIn, LogOut } from 'lucide-react';
import clsx from 'clsx';

const ReceptionDashboard = () => {
    const dispatch = useDispatch();
    const { bookings, status: bookingStatus } = useSelector((state) => state.bookings);
    const { rooms } = useSelector((state) => state.rooms);

    useEffect(() => {
        dispatch(fetchBookings());
        dispatch(fetchRooms());
    }, [dispatch]);

    const handleStatusUpdate = (id, newStatus) => {
        dispatch(updateBookingStatus({ id, status: newStatus }));
    };

    const getStatusColor = (status) => {
        switch (status) {
            case 'confirmed': return 'text-green-600 bg-green-50';
            case 'checked-in': return 'text-blue-600 bg-blue-50';
            case 'checked-out': return 'text-gray-600 bg-gray-50';
            case 'cancelled': return 'text-red-600 bg-red-50';
            default: return 'text-yellow-600 bg-yellow-50';
        }
    };

    const getStatusIcon = (status) => {
        switch (status) {
            case 'confirmed': return <CheckCircle size={16} />;
            case 'checked-in': return <LogIn size={16} />;
            case 'checked-out': return <LogOut size={16} />;
            case 'cancelled': return <XCircle size={16} />;
            default: return <Clock size={16} />;
        }
    };

    // Availability Logic
    const today = new Date().toISOString().split('T')[0];
    // Simple logic: Room is occupied if there is a booking that is 'checked-in' OR ('confirmed' and dates include today - simplified to just status for now)
    const occupiedRoomIds = bookings
        .filter(b => b.status === 'checked-in')
        .map(b => b.roomId);

    const availableRoomsCount = rooms.length - occupiedRoomIds.length;

    if (bookingStatus === 'loading') {
        return <div className="flex justify-center p-12"><Loader2 className="animate-spin text-blue-600" /></div>;
    }

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-2xl font-bold text-gray-900">Reception Dashboard</h1>
                <div className="bg-white px-4 py-2 rounded-lg shadow-sm border border-gray-200">
                    <span className="text-sm text-gray-500 mr-2">Today's Availability:</span>
                    <span className="font-bold text-green-600">{availableRoomsCount} / {rooms.length} Rooms</span>
                </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                <div className="px-6 py-4 border-b border-gray-200">
                    <h2 className="text-lg font-semibold text-gray-800">Recent Bookings</h2>
                </div>

                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Guest</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Room</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Dates</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {bookings.map((booking) => {
                                const room = rooms.find(r => r.id === booking.roomId);
                                return (
                                    <tr key={booking.id}>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="text-sm font-medium text-gray-900">{booking.guestName}</div>
                                            <div className="text-xs text-gray-500">ID: #{booking.id}</div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="text-sm text-gray-900">{room?.title || 'Unknown Room'}</div>
                                            <div className="text-xs text-gray-500">{room?.type}</div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                            {booking.dates}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className={clsx(
                                                'px-2 inline-flex text-xs leading-5 font-semibold rounded-full items-center gap-1',
                                                getStatusColor(booking.status)
                                            )}>
                                                {getStatusIcon(booking.status)}
                                                {booking.status.replace('-', ' ')}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                                            {booking.status === 'confirmed' && (
                                                <button
                                                    onClick={() => handleStatusUpdate(booking.id, 'checked-in')}
                                                    className="text-blue-600 hover:text-blue-900 bg-blue-50 px-3 py-1 rounded transition-colors"
                                                >
                                                    Check In
                                                </button>
                                            )}
                                            {booking.status === 'checked-in' && (
                                                <button
                                                    onClick={() => handleStatusUpdate(booking.id, 'checked-out')}
                                                    className="text-orange-600 hover:text-orange-900 bg-orange-50 px-3 py-1 rounded transition-colors"
                                                >
                                                    Check Out
                                                </button>
                                            )}
                                            {booking.status === 'checked-out' && (
                                                <span className="text-gray-400">Completed</span>
                                            )}
                                        </td>
                                    </tr>
                                );
                            })}
                            {bookings.length === 0 && (
                                <tr>
                                    <td colSpan="5" className="px-6 py-12 text-center text-gray-500">
                                        No bookings found.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};
export default ReceptionDashboard;
