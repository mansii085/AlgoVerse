import React from 'react';
import { Link } from 'react-router-dom';
import type { Problem } from '../types';

interface ProblemCardProps {
  problem: Problem;
}

const difficultyColors = {
  Easy: {
    bg: 'bg-green-100 dark:bg-green-900/50',
    text: 'text-green-600 dark:text-green-400'
  },
  Medium: {
    bg: 'bg-yellow-100 dark:bg-yellow-900/50',
    text: 'text-yellow-600 dark:text-yellow-400'
  },
  Hard: {
    bg: 'bg-red-100 dark:bg-red-900/50',
    text: 'text-red-600 dark:text-red-400'
  }
};

const ProblemCard: React.FC<ProblemCardProps> = ({ problem }) => {
  const colors = difficultyColors[problem.difficulty];
  
  return (
    <Link
      to={`/problem/${problem.id}`}
      className="flex flex-col justify-between rounded-xl bg-background-light dark:bg-gray-800 shadow-soft p-5 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 group"
    >
      <div>
        <p className="text-primary text-sm font-medium mb-2">{problem.category}</p>
        <p className="text-text-light dark:text-text-dark text-lg font-bold mb-2 group-hover:text-primary transition-colors">
          {problem.title}
        </p>
        <div className="flex flex-wrap gap-2 mt-3">
          {problem.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="text-xs px-2.5 py-1 rounded-full bg-gray-100 dark:bg-gray-700 text-subtext-light dark:text-subtext-dark"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
      <div className="flex items-center justify-between mt-4">
        <span className={`${colors.bg} ${colors.text} text-xs font-semibold px-2.5 py-0.5 rounded-full`}>
          {problem.difficulty}
        </span>
        {problem.solved && (
          <span className="material-symbols-outlined text-accent text-xl">
            check_circle
          </span>
        )}
        <span className="material-symbols-outlined text-subtext-light dark:text-subtext-dark group-hover:text-primary group-hover:translate-x-1 transition-all text-2xl ml-auto">
          arrow_forward
        </span>
      </div>
    </Link>
  );
};

export default ProblemCard;
