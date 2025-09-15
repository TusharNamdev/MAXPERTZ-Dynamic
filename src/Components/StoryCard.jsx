import React from "react";

const statusColors = {
  "New": "bg-blue-500",
  "In Progress": "bg-yellow-500",
  "Completed": "bg-green-500",
  "Published": "bg-purple-500" 
};

const StoryCard = ({ story, onClick }) => {
  const imageUrl = story.Image?.length
    ? `https://ik.imagekit.io/dev24/${story.Image[0]}`
    : "https://via.placeholder.com/300x200?text=No+Image";

  return (
    <div
      className="bg-white rounded-xl overflow-hidden shadow-lg cursor-pointer hover:scale-105 transition"
      onClick={onClick}
    >
      <img
        src={imageUrl}
        alt={story.Title}
        className="w-full h-44 object-cover"
      />
      <div className="p-4">
        <div className="text-lg font-semibold mb-2">{story.Title}</div>
        <span
          className={`inline-block px-3 py-1 rounded-full text-sm text-white ${statusColors[story.Status] || "bg-gray-500"}`}
        >
          {story.Status}
        </span>
      </div>
    </div>
  );
};

export default StoryCard;
