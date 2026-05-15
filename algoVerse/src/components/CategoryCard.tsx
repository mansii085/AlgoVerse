import React from 'react';
import { Link } from 'react-router-dom';
import type { Category as CategoryType } from '../types';

interface CategoryCardProps {
  category: CategoryType;
}

const CategoryCard: React.FC<CategoryCardProps> = ({ category }) => {
  return (
    <Link
      to={`/category/${category.id}`}
      className="flex flex-col gap-4 p-6 rounded-xl bg-background-light dark:bg-gray-800 shadow-soft hover:shadow-lg transition-all duration-300 hover:-translate-y-1 cursor-pointer group"
    >
      <span 
        className="material-symbols-outlined text-4xl transition-transform duration-300 group-hover:scale-110"
        style={{ color: category.color }}
      >
        {category.icon}
      </span>
      <div>
        <p className="text-text-light dark:text-text-dark text-xl font-bold mb-2">
          {category.name}
        </p>
        <p className="text-subtext-light dark:text-subtext-dark text-sm">
          {category.description}
        </p>
      </div>
      <div className="mt-auto flex items-center justify-between">
        <span className="text-sm text-subtext-light dark:text-subtext-dark">
          {category.problemTypes.length} problem types
        </span>
        <span className="material-symbols-outlined text-primary group-hover:translate-x-1 transition-transform">
          arrow_forward
        </span>
      </div>
    </Link>
  );
};

export default CategoryCard;
