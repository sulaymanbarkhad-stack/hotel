import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchRooms } from '../features/rooms/roomSlice';
import RoomCard from '../components/ui/RoomCard';
import { Loader2 } from 'lucide-react';

const Rooms = () => {
    const dispatch = useDispatch();
    const { rooms, status, error } = useSelector((state) => state.rooms);

    useEffect(() => {
        if (status === 'idle') {
            dispatch(fetchRooms());
        }
    }, [status, dispatch]);

    if (status === 'loading') {
        return (
            <div className="min-h-[50vh] flex items-center justify-center">
                <Loader2 className="animate-spin text-blue-600" size={48} />
            </div>
        );
    }

    if (status === 'failed') {
        return (
            <div className="min-h-[50vh] flex items-center justify-center text-red-600">
                Error: {error}
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="text-center mb-12">
                <h1 className="text-4xl font-bold text-gray-900 mb-4">Our Accommodations</h1>
                <p className="text-xl text-gray-600">Find your perfect sanctuary.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {rooms.map((room) => (
                    <RoomCard key={room.id} room={room} />
                ))}
            </div>
        </div>
    );
};

export default Rooms;
