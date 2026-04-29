import React from 'react'

const CategoryBadge = ({category}) => {
  const colors = {
    Work: "bg-blue-100 text-blue-800",
    Personal: "bg-purple-100 text-purple-800",
    Study: "bg-green-100 text-green-800",
  };
  return (
    <span
      className={`text-xs font-medium px-2 py-1 rounded-full ${colors[category]}`}
    >
      {category}
    </span>
  );
}

export default CategoryBadge