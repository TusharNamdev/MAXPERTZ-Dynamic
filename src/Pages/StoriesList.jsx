
import React, { useEffect, useState } from "react";
import StoryCard from "../Components/StoryCard";
import { useNavigate } from "react-router-dom";

const StoriesList = () => {
    const [stories, setStories] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        fetch("https://mxpertztestapi.onrender.com/api/sciencefiction")
            .then(res => res.json())
            .then(data => setStories(data));
    }, []);

    return (
        <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-blue-900 to-cyan-800 py-10 px-4">
            <div className="max-w-6xl mx-auto text-center mb-10">
                <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">Science Fiction Stories</h1>
                <div className="flex flex-wrap justify-center gap-4 mt-6">
                    <button className="bg-blue-600 px-4 py-2 rounded-full text-white font-semibold shadow">New</button>
                    <button className="bg-yellow-500 px-4 py-2 rounded-full text-white font-semibold shadow">In Progress</button>
                    <button className="bg-green-500 px-4 py-2 rounded-full text-white font-semibold shadow">Completed</button>
                    <button className="bg-purple-400 px-4 py-2 rounded-full text-white font-semibold shadow">Clear All</button>
                </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 max-w-6xl mx-auto">
                {stories.map(story => (
                    <StoryCard
                        key={story._id}
                        story={story}
                        onClick={() => navigate(`/stories/${story._id}`)}
                    />
                ))}
            </div>
        </div>
    );
};

export default StoriesList;
