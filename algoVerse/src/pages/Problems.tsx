import React, { useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import ProblemCard from '../components/ProblemCard';
import { problems } from '../data/problems';
import { categories } from '../data/categories';

function Problems() {
  const [searchParams] = useSearchParams();
  const categoryFilter = searchParams.get('category');
  const typeFilter = searchParams.get('type');
  const categoryNameFilter = searchParams.get('categoryName');
  
  const [searchQuery, setSearchQuery] = useState('');
  const [difficultyFilter, setDifficultyFilter] = useState<string>('All');
  const [selectedTag, setSelectedTag] = useState<string>('All');

  // Filter problems
  const filteredProblems = problems.filter((problem) => {
      // Search filter
      if (searchQuery && !problem.title.toLowerCase().includes(searchQuery.toLowerCase())) {
        return false;
      }
      
      // Difficulty filter
      if (difficultyFilter !== 'All' && problem.difficulty !== difficultyFilter) {
        return false;
      }
      
      // Tag/Category filter from dropdown - check if problem has this tag
      if (selectedTag !== 'All') {
        const hasTag = problem.tags?.some(tag => 
          tag.toLowerCase() === selectedTag.toLowerCase()
        );
        if (!hasTag) {
          return false;
        }
      }
      
      // Category name filter (from category page "View All" button)
      if (categoryNameFilter) {
        const categoryNameMap: { [key: string]: string[] } = {
          'Dynamic Programming': ['Dynamic Programming'],
          'Graphs': ['Graphs', 'Graph'],
          'Arrays & Hashing': ['Arrays & Hashing', 'Arrays', 'Hashing'],
          'Linked Lists': ['Linked Lists', 'Linked List'],
          'Trees': ['Trees', 'Tree'],
          'Strings': ['Strings', 'String']
        };
        
        const matchNames = categoryNameMap[categoryNameFilter] || [categoryNameFilter];
        const matches = matchNames.some(name => 
          problem.category?.toLowerCase().includes(name.toLowerCase()) ||
          problem.tags?.some(tag => tag.toLowerCase().includes(name.toLowerCase()))
        );
        
        if (!matches) {
          return false;
        }
      }
      
      // URL category filter (from navigation)
      if (categoryFilter && !problem.tags?.some(tag => 
        tag.toLowerCase().includes(categoryFilter.toLowerCase())
      )) {
        return false;
      }
      
      // URL type filter (from navigation)
      if (typeFilter && !problem.tags?.some(tag => 
        tag.toLowerCase().includes(typeFilter.toLowerCase())
      )) {
        return false;
      }
      
      return true;
    });

  // Get unique tags from all problems for the filter dropdown
  const allTags = new Set<string>();
  problems.forEach(problem => {
    problem.tags?.forEach(tag => allTags.add(tag));
  });
  const uniqueTags = ['All', ...Array.from(allTags).sort()];

  return (
    <div className='bg-background-light dark:bg-background-dark min-h-screen py-10 px-4 md:px-10 lg:px-20 xl:px-40'>
      <div className='max-w-7xl mx-auto'>
        {/* Breadcrumb */}
        {(categoryFilter || typeFilter) && (
          <div className='flex items-center gap-2 mb-6 text-sm flex-wrap'>
            <Link to='/' className='text-subtext-light dark:text-subtext-dark hover:text-primary'>
              Home
            </Link>
            <span className='material-symbols-outlined text-gray-400 text-sm'>chevron_right</span>
            <Link to='/category' className='text-subtext-light dark:text-subtext-dark hover:text-primary'>
              Categories
            </Link>
            {categoryFilter && (
              <>
                <span className='material-symbols-outlined text-gray-400 text-sm'>chevron_right</span>
                <Link to={`/category/${categoryFilter}`} className='text-subtext-light dark:text-subtext-dark hover:text-primary'>
                  {categories.find(c => c.id === categoryFilter)?.name}
                </Link>
              </>
            )}
            {typeFilter && (
              <>
                <span className='material-symbols-outlined text-gray-400 text-sm'>chevron_right</span>
                <span className='text-text-light dark:text-text-dark font-medium'>{typeFilter}</span>
              </>
            )}
          </div>
        )}

        {/* Header */}
        <div className='mb-8'>
          <h1 className='text-4xl md:text-5xl font-black text-primary dark:text-primary mb-4'>
            {categoryNameFilter || typeFilter || 'All Problems'}
          </h1>
          <p className='text-lg text-subtext-light dark:text-subtext-dark'>
            {filteredProblems.length} problems available
          </p>
        </div>

        {/* Filters */}
        <div className='bg-background-light dark:bg-gray-800 rounded-xl shadow-soft p-6 mb-8 border border-gray-200 dark:border-gray-700'>
          <div className='grid grid-cols-1 md:grid-cols-3 gap-4'>
            {/* Search */}
            <div className='relative'>
              <span className='material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-subtext-light dark:text-subtext-dark'>
                search
              </span>
              <input
                type='text'
                placeholder='Search problems...'
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className='w-full pl-10 pr-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-background-light dark:bg-gray-700 text-text-light dark:text-text-dark focus:outline-none focus:ring-2 focus:ring-primary'
              />
            </div>

            {/* Difficulty Filter */}
            <select
              value={difficultyFilter}
              onChange={(e) => setDifficultyFilter(e.target.value)}
              className='px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-background-light dark:bg-gray-700 text-text-light dark:text-text-dark focus:outline-none focus:ring-2 focus:ring-primary cursor-pointer'
            >
              <option value="All">All Difficulties</option>
              <option value="Easy">Easy</option>
              <option value="Medium">Medium</option>
              <option value="Hard">Hard</option>
            </select>

            {/* Tag/Category Filter */}
            <select
              value={selectedTag}
              onChange={(e) => setSelectedTag(e.target.value)}
              className='px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-background-light dark:bg-gray-700 text-text-light dark:text-text-dark focus:outline-none focus:ring-2 focus:ring-primary cursor-pointer'
            >
              <option value="All">All Topics</option>
              {uniqueTags.filter(tag => tag !== 'All').map((tag) => (
                <option key={tag} value={tag}>{tag}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Problems Grid */}
        {filteredProblems.length > 0 ? (
          <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'>
            {filteredProblems.map((problem) => (
              <ProblemCard key={problem.id} problem={problem} />
            ))}
          </div>
        ) : (
          <div className='text-center py-16'>
            <span className='material-symbols-outlined text-6xl text-subtext-light dark:text-subtext-dark mb-4'>
              search_off
            </span>
            <p className='text-xl text-subtext-light dark:text-subtext-dark'>
              No problems found matching your filters.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Problems;