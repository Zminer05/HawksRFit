import React from "react";

const WorkoutCreatorSelectionScreen: React.FC = () => {
  const muscleGroups = [
    { id: 1, image: "/images/img1.jpg", label: "Item 1" },
    { id: 2, image: "/images/img2.jpg", label: "Item 2" },
    { id: 3, image: "/images/img3.jpg", label: "Item 3" },
    { id: 4, image: "/images/img4.jpg", label: "Item 4" },
    { id: 5, image: "/images/img5.jpg", label: "Item 5" },
    { id: 6, image: "/images/img6.jpg", label: "Item 6" },
    { id: 7, image: "/images/img7.jpg", label: "Item 7" },
    { id: 8, image: "/images/img8.jpg", label: "Item 8" },
    { id: 9, image: "/images/img9.jpg", label: "Item 9" },
    { id: 10, image: "/images/img10.jpg", label: "Item 10" },
    { id: 11, image: "/images/img11.jpg", label: "Item 11" },
    { id: 12, image: "/images/img12.jpg", label: "Item 12" },
  ];

  const handleClick = (id: number) => {
    console.log(`Clicked item ${id}`);
    // Later you can navigate here
    // navigate(`/page/${id}`);
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="grid grid-cols-6 grid-rows-2 gap-6 p-8">
        {muscleGroups.map((item) => (
          <button
            key={item.id}
            onClick={() => handleClick(item.id)}
            className="w-32 h-32 bg-white rounded-2xl shadow-md overflow-hidden 
                       hover:scale-105 hover:shadow-xl 
                       transition-all duration-200 flex flex-col"
          >
            <img
              src={item.image}
              alt={item.label}
              className="w-full h-24 object-cover"
            />
            <div className="flex-1 flex items-center justify-center text-sm font-semibold">
              {item.label}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default WorkoutCreatorSelectionScreen;
