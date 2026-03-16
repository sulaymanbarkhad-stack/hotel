import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchBookings } from '../../features/bookings/bookingSlice';
import { fetchRooms } from '../../features/rooms/roomSlice';
import { BarChart3, TrendingUp, Users, DollarSign } from 'lucide-react';
import { Link } from 'react-router-dom';

const AdminDashboard = () => {
    const dispatch = useDispatch();
    const { bookings } = useSelector((state) => state.bookings);
    const { rooms } = useSelector((state) => state.rooms);

    useEffect(() => {
        dispatch(fetchBookings());
        dispatch(fetchRooms());
    }, [dispatch]);

    // Calculate stats
    const totalBookings = bookings.length;
    const totalRevenue = bookings.reduce((sum, booking) => sum + (booking.totalPrice || 0), 0);
    const occupancyRate = rooms.length > 0
        ? Math.round((bookings.filter(b => b.status === 'checked-in').length / rooms.length) * 100)
        : 0;

    const stats = [
        { label: 'Total Revenue', value: `$${totalRevenue.toLocaleString()}`, icon: DollarSign, color: 'text-green-600', bg: 'bg-green-100' },
        { label: 'Total Bookings', value: totalBookings, icon: BarChart3, color: 'text-blue-600', bg: 'bg-blue-100' },
        { label: 'Occupancy Rate', value: `${occupancyRate}%`, icon: Users, color: 'text-purple-600', bg: 'bg-purple-100' },
    ];

    return (
        <div className="space-y-8">
            <div className="flex justify-between items-center">
                <h1 className="text-2xl font-bold text-gray-900">Dashboard Overview</h1>
                <Link to="/admin/rooms" className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700">
                    Manage Rooms
                </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {stats.map((stat, index) => {
                    const Icon = stat.icon;
                    return (
                        <div key={index} className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 flex items-center">
                            <div className={`p-3 rounded-full ${stat.bg} mr-4`}>
                                <Icon className={stat.color} size={24} />
                            </div>
                            <div>
                                <p className="text-sm font-medium text-gray-500">{stat.label}</p>
                                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                            </div>
                        </div>
                    );
                })}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                    <h2 className="text-lg font-bold mb-4 flex items-center">
                        <TrendingUpClassName className="mr-2" size={20} /> Recent Activity
                    </h2>
                    <div className="space-y-4">
                        {bookings.slice(0, 5).map(booking => (
                            <div key={booking.id} className="flex justify-between items-center py-2 border-b border-gray-50 last:border-0">
                                <div>
                                    <p className="font-medium text-gray-800">{booking.guestName}</p>
                                    <p className="text-xs text-gray-500">{booking.dates}</p>
                                </div>
                                <span className={`px-2 py-1 rounded text-xs capitalize ${booking.status === 'confirmed' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'
                                    }`}>
                                    {booking.status}
                                </span>
                            </div>
                        ))}
                        {bookings.length === 0 && <p className="text-gray-500">No recent activity</p>}
                    </div>
                </div>
            </div>
        </div>
    );
};

// Fix for icon import inside component
const TrendingUpClassName = ({ className, size }) => <TrendingUp className={className} size={size} />;
export default AdminDashboard;
