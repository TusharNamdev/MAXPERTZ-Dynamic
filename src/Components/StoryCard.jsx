import React from "react";

const statusColors = {
  "New": "bg-blue-500",
  "In Progress": "bg-yellow-500",
  "Completed": "bg-green-500",
  "Published": "bg-purple-500"
};

const StoryCard = ({ story, onClick }) => {
  // If card has no essential data, don't render it
  if (!story?.Title && !story?.Status && (!story?.Image || story.Image.length === 0)) {
    return null;
  }

  const imageUrl = story.Image?.length
    ? `https://ik.imagekit.io/dev24/${story.Image[0]}`
    : null;

  return (
    <div
      className="bg-white rounded-xl overflow-hidden shadow-lg cursor-pointer hover:scale-105 transition"
      onClick={onClick}
    >
      {imageUrl && (
        <img
          src={imageUrl}
          alt={story.Title || "Story Image"}
          className="w-full h-44 object-cover"
        />
      )}
      <div className="p-4">
        {story.Title && (
          <div className="text-lg font-semibold mb-2">{story.Title}</div>
        )}
        {story.Status && (
          <span
            className={`inline-block px-3 py-1 rounded-full text-sm text-white ${
              statusColors[story.Status] || "bg-gray-500"
            }`}
          >
            {story.Status}
          </span>
        )}
      </div>
    </div>
  );
};

export default StoryCard;
