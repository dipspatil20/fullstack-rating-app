import React, { useState, useEffect } from 'react';
import axios from 'axios';

const StoreOwnerDashboard = () => {
    const [ratings, setRatings] = useState([]);
    const [averageRating, setAverageRating] = useState(0);

    useEffect(() => {
        // You would typically get the storeId associated with the logged-in store owner
        const storeId = 1; // Hardcoding for this example
        const fetchRatings = async () => {
            const res = await axios.get(`/api/ratings/store/${storeId}`);
            setRatings(res.data);

            if (res.data.length > 0) {
                const total = res.data.reduce((acc, curr) => acc + curr.rating, 0);
                setAverageRating(total / res.data.length);
            }
        };
        fetchRatings();
    }, []);

    return (
        <div>
            <h2>Store Dashboard</h2>
            <h3>Average Rating: {averageRating.toFixed(2)}</h3>
            <h4>User Ratings</h4>
            <ul>
                {ratings.map((rating, index) => (
                    <li key={index}>
                        {rating.name}: {rating.rating} stars
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default StoreOwnerDashboard;