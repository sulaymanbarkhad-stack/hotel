import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Wifi, Tv, Wind, Check } from 'lucide-react';

const RoomCard = ({ room }) => {
    const { id, title, type, price, image, amenities, isAvailable } = room;

    return (
        <motion.div
            whileHover={{ y: -5 }}
            className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow border border-gray-100"
        >
            <div className="relative h-48 overflow-hidden">
                <img
                    src={image}
                    alt={title}
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-semibold text-blue-600">
                    ${price}/night
                </div>
            </div>

            <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                    <div>
                        <span className="text-xs font-medium text-blue-500 uppercase tracking-wide">{type}</span>
                        <h3 className="text-xl font-bold text-gray-900 mt-1">{title}</h3>
                    </div>
                </div>

                <div className="flex flex-wrap gap-2 mb-6">
                    {amenities.slice(0, 3).map((amenity, index) => (
                        <span key={index} className="inline-flex items-center text-xs text-gray-500 bg-gray-50 px-2 py-1 rounded">
                            {amenity === 'Wifi' && <Wifi size={12} className="mr-1" />}
                            {amenity === 'TV' && <Tv size={12} className="mr-1" />}
                            {amenity === 'AC' && <Wind size={12} className="mr-1" />}
                            {amenity}
                        </span>
                    ))}
                    {amenities.length > 3 && (
                        <span className="text-xs text-gray-400 self-center">+{amenities.length - 3} more</span>
                    )}
                </div>

                <div className="flex items-center justify-between mt-auto">
                    <Link
                        to={`/rooms/${id}`}
                        className="w-full text-center bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg font-medium transition-colors"
                    >
                        View Details
                    </Link>
                </div>
            </div>
        </motion.div>
    );
};

export default RoomCard;
