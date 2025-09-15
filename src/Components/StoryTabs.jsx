import React, { useState } from "react";

const tabs = [
    { label: "Word Explorer", key: "wordExplorer" },
    { label: "Story Adventure", key: "storyAdventure" },
    { label: "Brain Quest", key: "brainQuest" },
];

const StoryTabs = ({ story }) => {
    const [activeTab, setActiveTab] = useState("wordExplorer");

    return (
        <div className="w-full max-w-6xl mx-auto">
            {/* Tab Buttons */}
            <div className="flex justify-center gap-6 mb-8">
                {tabs.map(tab => (
                    <button
                        key={tab.key}
                        onClick={() => setActiveTab(tab.key)}
                        className={`px-8 py-3 rounded-full font-semibold shadow-lg transition text-lg
              ${activeTab === tab.key
                                ? "bg-gradient-to-r from-blue-500 to-purple-600 text-white scale-105"
                                : "bg-gray-700 text-gray-300 hover:bg-gray-600"}`}
                    >
                        {tab.label}
                    </button>
                ))}
            </div>

            {/* Tab Content */}
            <div className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 rounded-2xl p-8 shadow-2xl min-h-[600px] text-white">

                {/* Word Explorer */}
                {activeTab === "wordExplorer" && (
                    <div>
                        <h3 className="text-2xl font-bold mb-6 text-cyan-400">Word Explorer</h3>
                        {story.Wordexplore?.length ? (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

                                {/* Left: Main Word Card */}
                                <div className="bg-gradient-to-br from-indigo-700 to-purple-800 rounded-2xl p-6 shadow-xl flex flex-col justify-between">
                                    <h4 className="text-3xl font-bold text-white mb-3">
                                        {story.Wordexplore[0].Noun}
                                        <span className="ml-2 text-sm text-gray-300">(Noun)</span>
                                    </h4>
                                    <p className="text-gray-200 mb-2">{story.Wordexplore[0].Storyttext}</p>
                                    <p className="italic text-gray-400 mb-4">
                                        {story.Wordexplore[0].Storyitext}
                                    </p>
                                    <div className="mb-2">
                                        <span className="font-semibold text-green-300">Synonyms:</span>{" "}
                                        {story.Wordexplore[0].Synonyms}
                                    </div>
                                    <div className="mb-4">
                                        <span className="font-semibold text-red-300">Antonyms:</span>{" "}
                                        {story.Wordexplore[0].Antonyms}
                                    </div>
                                    {story.Wordexplore[0].Storyimage?.length > 0 && (
                                        <img
                                            src={`https://ik.imagekit.io/dev24/${story.Wordexplore[0].Storyimage[0]}`}
                                            alt={story.Wordexplore[0].Noun}
                                            className="rounded-xl shadow-lg w-full object-cover"
                                        />
                                    )}
                                </div>

                                {/* Right: Stacked Word Cards */}
                                <div className="flex flex-col gap-6">
                                    {story.Wordexplore.slice(1).map(word => (
                                        <div
                                            key={word._id}
                                            className="bg-gradient-to-tr from-blue-700 to-indigo-800 rounded-2xl p-4 shadow-lg hover:scale-105 transition"
                                        >
                                            {word.Storyimage?.length > 0 && (
                                                <img
                                                    src={`https://ik.imagekit.io/dev24/${word.Storyimage[0]}`}
                                                    alt={word.Noun}
                                                    className="rounded-lg mb-3 w-full h-32 object-cover"
                                                />
                                            )}
                                            <div className="text-center">
                                                <p className="text-lg font-semibold text-white">{word.Noun}</p>
                                                <p className="text-xs text-gray-300 mt-1">{word.Storyttext}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ) : (
                            <div>No vocabulary available.</div>
                        )}
                    </div>
                )}




                {/* Story Adventure */}
                {activeTab === "storyAdventure" && (
                    <div>
                        <h3 className="text-2xl font-bold mb-6 text-pink-400">Story Adventure</h3>
                        {story.Storyadvenure?.content?.length ? (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                {story.Storyadvenure.content.map(part => (
                                    <div
                                        key={part._id}
                                        className="bg-gradient-to-tr from-purple-700 to-indigo-800 p-5 rounded-xl shadow-md hover:scale-[1.02] transition"
                                    >
                                        {part.Storyimage?.length > 0 && (
                                            <img
                                                src={`https://ik.imagekit.io/dev24/${part.Storyimage[0]}`}
                                                alt="story"
                                                className="mb-4 rounded-lg w-full h-48 object-cover"
                                            />
                                        )}
                                        {part.Paragraph.map((p, idx) => (
                                            <p key={idx} className="mb-2">{p}</p>
                                        ))}
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div>No story available.</div>
                        )}
                    </div>
                )}

                {/* Brain Quest */}
                {activeTab === "brainQuest" && (
                    <div>
                        <h3 className="text-2xl font-bold mb-6 text-yellow-400">Brain Quest</h3>
                        {story.Brainquest?.length ? (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                {story.Brainquest.map(q => (
                                    <div
                                        key={q._id}
                                        className="bg-gradient-to-tr from-indigo-600 to-blue-700 p-6 rounded-xl shadow-lg hover:scale-[1.02] transition"
                                    >
                                        <div className="font-bold mb-3 text-lg">{q.Question}</div>
                                        <ul className="space-y-2 mb-4">
                                            {q.Option.map((opt, i) => (
                                                <li
                                                    key={i}
                                                    className="bg-gray-800 px-3 py-2 rounded-lg hover:bg-gray-700 cursor-pointer"
                                                >
                                                    {opt}
                                                </li>
                                            ))}
                                        </ul>
                                        <div className="text-green-300 font-semibold">
                                            ✅ Answer: {q.Answer}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div>No quiz available.</div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};

export default StoryTabs;
