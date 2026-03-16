import { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchRooms } from '../features/rooms/roomSlice';
import BookingForm from '../components/BookingForm';
import { Loader2, ArrowLeft, Wifi, Tv, Wind, Coffee, CheckCircle } from 'lucide-react';

const RoomDetails = () => {
    const { id } = useParams();
    const dispatch = useDispatch();
    const { rooms, status } = useSelector((state) => state.rooms);

    const room = rooms.find(r => r.id === parseInt(id) || r.id === id);

    useEffect(() => {
        if (status === 'idle') {
            dispatch(fetchRooms());
        }
    }, [status, dispatch]);

    if (status === 'loading' && !room) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <Loader2 className="animate-spin text-blue-600" size={48} />
            </div>
        );
    }

    if (!room) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Room not found</h2>
                <Link to="/rooms" className="text-blue-600 hover:underline flex items-center">
                    <ArrowLeft className="mr-2" /> Back to Rooms
                </Link>
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <Link to="/rooms" className="text-gray-500 hover:text-blue-600 flex items-center mb-8 w-fit">
                <ArrowLeft className="mr-2" size={20} /> Back to Rooms
            </Link>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                {/* Left Column: Image & Details */}
                <div className="lg:col-span-2 space-y-8">
                    <div className="rounded-2xl overflow-hidden shadow-lg h-[400px]">
                        <img
                            src={room.image}
                            alt={room.title}
                            className="w-full h-full object-cover"
                        />
                    </div>

                    <div>
                        <div className="flex justify-between items-start mb-4">
                            <div>
                                <span className="text-sm font-semibold text-blue-600 uppercase tracking-wider">{room.type}</span>
                                <h1 className="text-4xl font-bold text-gray-900 mt-2">{room.title}</h1>
                            </div>
                            <div className="text-right">
                                <span className="text-3xl font-bold text-blue-600">${room.price}</span>
                                <span className="text-gray-500">/night</span>
                            </div>
                        </div>

                        <p className="text-gray-600 text-lg leading-relaxed mb-8">
                            Experience the ultimate comfort in our {room.title}. Designed for relaxation and luxury,
                            this room offers stunning views and premium amenities to ensure your stay is unforgettable.
                        </p>

                        <h3 className="text-xl font-bold mb-4">Amenities</h3>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                            {room.amenities.map((amenity, idx) => (
                                <div key={idx} className="flex items-center text-gray-700 bg-gray-50 p-3 rounded-lg">
                                    {amenity === 'Wifi' && <Wifi className="mr-3 text-blue-500" size={20} />}
                                    {amenity === 'TV' && <Tv className="mr-3 text-blue-500" size={20} />}
                                    {amenity === 'AC' && <Wind className="mr-3 text-blue-500" size={20} />}
                                    {amenity !== 'Wifi' && amenity !== 'TV' && amenity !== 'AC' && <CheckCircle className="mr-3 text-blue-500" size={20} />}
                                    <span className="font-medium">{amenity}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Right Column: Booking Form */}
                <div className="lg:col-span-1">
                    <div className="sticky top-24">
                        <BookingForm roomId={room.id} roomPrice={room.price} />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default RoomDetails;
