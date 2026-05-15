import React, { useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { categories } from '../data/categories';
import { problems } from '../data/problems';
import ProblemCard from '../components/ProblemCard';

function Category() {
  const { categoryId } = useParams<{ categoryId: string }>();
  
  // If no categoryId, show all categories
  if (!categoryId) {
    return (
      <div className='bg-background-light dark:bg-background-dark min-h-screen py-10 px-4 md:px-10 lg:px-20 xl:px-40'>
        <div className='max-w-7xl mx-auto'>
          <div className='mb-10'>
            <h1 className='text-4xl md:text-5xl font-black text-primary dark:text-primary mb-4'>
              All Categories
            </h1>
            <p className='text-lg text-subtext-light dark:text-subtext-dark'>
              Browse all Data Structures and Algorithms categories
            </p>
          </div>
          
          <div className='grid grid-cols-1 md:grid-cols-2 gap-8'>
            {categories.map((category) => (
              <Link
                key={category.id}
                to={`/category/${category.id}`}
                className='flex flex-col gap-4 p-6 rounded-xl bg-background-light dark:bg-gray-800 shadow-soft hover:shadow-lg transition-all duration-300 hover:-translate-y-1 group border border-gray-200 dark:border-gray-700'
              >
                <div className='flex items-center gap-4'>
                  <span 
                    className="material-symbols-outlined text-5xl transition-transform duration-300 group-hover:scale-110"
                    style={{ color: category.color }}
                  >
                    {category.icon}
                  </span>
                  <div className='flex-1'>
                    <h2 className='text-2xl font-bold text-text-light dark:text-text-dark mb-2 group-hover:text-primary transition-colors'>
                      {category.name}
                    </h2>
                    <p className='text-sm text-subtext-light dark:text-subtext-dark'>
                      {category.problemTypes.length} problem types available
                    </p>
                  </div>
                  <span className="material-symbols-outlined text-primary group-hover:translate-x-2 transition-transform text-3xl">
                    arrow_forward
                  </span>
                </div>
                <p className='text-subtext-light dark:text-subtext-dark'>
                  {category.description}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </div>
    );
  }
  
  // Show specific category details
  const category = categories.find(cat => cat.id === categoryId);
  
  // Get all problems for this category
  const categoryProblems = useMemo(() => {
    if (!category) return [];
    
    // Map category ID to category name in problems data
    const categoryNameMap: { [key: string]: string[] } = {
      'dynamic-programming': ['Dynamic Programming'],
      'graphs': ['Graphs', 'Graph'],
      'arrays-hashing': ['Arrays & Hashing', 'Arrays', 'Hashing'],
      'linked-lists': ['Linked Lists', 'Linked List'],
      'trees': ['Trees', 'Tree'],
      'strings': ['Strings', 'String']
    };
    
    const categoryNames = categoryNameMap[categoryId] || [category.name];
    
    return problems.filter(problem => 
      categoryNames.some(name => 
        problem.category?.toLowerCase().includes(name.toLowerCase()) ||
        problem.tags?.some(tag => tag.toLowerCase().includes(name.toLowerCase()))
      )
    );
  }, [category, categoryId]);
  
  if (!category) {
    return (
      <div className='bg-background-light dark:bg-background-dark min-h-screen py-20 px-4'>
        <div className='max-w-4xl mx-auto text-center'>
          <h1 className='text-4xl font-bold mb-4 text-text-light dark:text-text-dark'>
            Category Not Found
          </h1>
          <p className='text-subtext-light dark:text-subtext-dark mb-8'>
            The category you're looking for doesn't exist.
          </p>
          <Link
            to='/category'
            className='inline-flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors'
          >
            <span className="material-symbols-outlined">arrow_back</span>
            Back to Categories
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className='bg-background-light dark:bg-background-dark min-h-screen py-10 px-4 md:px-10 lg:px-20 xl:px-40'>
      <div className='max-w-7xl mx-auto'>
        {/* Breadcrumb */}
        <div className='flex items-center gap-2 mb-6 text-sm'>
          <Link to='/' className='text-subtext-light dark:text-subtext-dark hover:text-primary'>
            Home
          </Link>
          <span className='material-symbols-outlined text-gray-400 text-sm'>chevron_right</span>
          <Link to='/category' className='text-subtext-light dark:text-subtext-dark hover:text-primary'>
            Categories
          </Link>
          <span className='material-symbols-outlined text-gray-400 text-sm'>chevron_right</span>
          <span className='text-text-light dark:text-text-dark font-medium'>{category.name}</span>
        </div>

        {/* Category Header */}
        <div className='mb-10'>
          <div className='flex items-center gap-4 mb-4'>
            <span 
              className="material-symbols-outlined text-6xl"
              style={{ color: category.color }}
            >
              {category.icon}
            </span>
            <div>
              <h1 className='text-4xl md:text-5xl font-black text-primary dark:text-primary'>
                {category.name}
              </h1>
              <p className='text-lg text-subtext-light dark:text-subtext-dark mt-2'>
                {categoryProblems.length} problems available
              </p>
            </div>
          </div>
          <p className='text-lg text-subtext-light dark:text-subtext-dark'>
            {category.description}
          </p>
        </div>

        {/* View All Problems Button */}
        <div className='mb-8'>
          <Link
            to={`/problems?categoryName=${encodeURIComponent(category.name)}`}
            className='inline-flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors shadow-md hover:shadow-lg'
          >
            <span className='material-symbols-outlined'>view_list</span>
            View All {categoryProblems.length} Problems
          </Link>
        </div>

        {/* Problem Types Grid */}
        <div className='mb-12'>
          <h2 className='text-2xl font-bold text-text-light dark:text-text-dark mb-6'>Problem Types</h2>
          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
            {category.problemTypes.map((problemType) => (
              <Link
                key={problemType.id}
                to={`/problems?category=${categoryId}&type=${problemType.id}`}
                className='flex flex-col justify-between gap-4 rounded-lg bg-background-light dark:bg-gray-800/50 p-6 shadow-soft transition-all hover:shadow-lg hover:-translate-y-1 cursor-pointer border border-gray-200 dark:border-gray-700 group'
              >
                <div>
                  <h3 className='text-xl font-bold text-text-light dark:text-text-dark mb-2 group-hover:text-primary transition-colors'>
                    {problemType.name}
                  </h3>
                  <p className='text-subtext-light dark:text-subtext-dark text-sm'>
                    {problemType.description}
                  </p>
                </div>
                <div className='flex justify-between items-center mt-4'>
                  <span className='text-sm text-subtext-light dark:text-subtext-dark'>
                    {problemType.problemCount} problems
                  </span>
                  <span className='material-symbols-outlined text-primary group-hover:translate-x-1 transition-transform'>
                    arrow_forward
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* All Problems for this Category */}
        <div>
          <h2 className='text-2xl font-bold text-text-light dark:text-text-dark mb-6'>All {category.name} Problems</h2>
          {categoryProblems.length > 0 ? (
            <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'>
              {categoryProblems.map((problem) => (
                <ProblemCard key={problem.id} problem={problem} />
              ))}
            </div>
          ) : (
            <div className='text-center py-16 bg-background-light dark:bg-gray-800 rounded-xl'>
              <span className='material-symbols-outlined text-6xl text-subtext-light dark:text-subtext-dark mb-4'>
                search_off
              </span>
              <p className='text-xl text-subtext-light dark:text-subtext-dark'>
                No problems found for this category yet.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Category;