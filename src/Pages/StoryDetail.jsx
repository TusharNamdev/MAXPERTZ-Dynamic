
import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import StoryTabs from "../Components/StoryTabs";

const StoryDetail = () => {
  const { id } = useParams();
  const [story, setStory] = useState(null);

  useEffect(() => {
    fetch(`https://mxpertztestapi.onrender.com/api/sciencefiction/${id}`)
      .then(res => res.json())
      .then(data => setStory(data));
  }, [id]);

  if (!story) {
    return <div className="text-center pt-40 text-lg text-gray-300">Loading...</div>;
  }

//   const imageUrl = story.Image?.length
//     ? `https://ik.imagekit.io/dev24/${story.Image[0]}`
//     : "https://via.placeholder.com/300x200?text=No+Image";

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-950 via-indigo-900 to-purple-900 flex flex-col items-center py-10 px-2">
      <div className="w-full max-w-4xl bg-white rounded-xl shadow-xl pb-8 px-4">
        <div className="flex items-center mt-6 mb-4">
          <Link to="/" className="text-blue-700 underline mr-4">← Back</Link>
          <h2 className="text-2xl font-bold flex-1 text-center">{story.Title}</h2>
        </div>
        <div className="flex flex-col md:flex-row gap-6">
          {/* <img
            src={imageUrl}
            alt={story.Title}
            className="rounded-lg w-full md:w-60 h-44 object-cover shadow"
          /> */}
          <StoryTabs story={story} />
        </div>
      </div>
    </div>
  );
};

export default StoryDetail;
