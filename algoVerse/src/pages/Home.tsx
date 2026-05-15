import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import InteractiveGridBackground from '../components/InteractiveGridBackground';
import CategoryCard from '../components/CategoryCard';
import ProblemCard from '../components/ProblemCard';
import { categories } from '../data/categories';
import { problems } from '../data/problems';
import { problemsWithSolutions } from '../data/solutions';

function Home() {
  const [stats, setStats] = useState({
    totalProblems: 0,
    categoriesCount: 0,
    solvedProblems: 0
  });

  useEffect(() => {
    setStats({
      totalProblems: problemsWithSolutions.length,
      categoriesCount: categories.length,
      solvedProblems: problemsWithSolutions.filter(p => p.solved).length
    });
  }, []);

  // Get featured categories (first 6)
  const featuredCategories = categories.slice(0, 6);
  
  // Get popular problems based on frequency (Very High first, then High)
  const getPopularProblems = () => {
    const frequencyWeight = {
      'Very High': 3,
      'High': 2,
      'Medium': 1,
      'Low': 0
    };

    return [...problemsWithSolutions]
      .sort((a, b) => {
        const weightA = frequencyWeight[a.frequency as keyof typeof frequencyWeight] || 0;
        const weightB = frequencyWeight[b.frequency as keyof typeof frequencyWeight] || 0;
        
        if (weightB !== weightA) return weightB - weightA;
        
        // Secondary sort by acceptance rate
        const acceptanceA = parseFloat(a.acceptance.replace('%', ''));
        const acceptanceB = parseFloat(b.acceptance.replace('%', ''));
        return acceptanceB - acceptanceA;
      })
      .slice(0, 9);
  };

  const popularProblems = getPopularProblems();

  return (
    <>
      <div className='bg-background-light dark:bg-background-dark text-text-light dark:text-text-dark font-sans min-h-screen relative'>
        <InteractiveGridBackground
          gridSize={30}
          gridColor="#6b7280"
          revealRadius={200}
        />

        {/* Hero Section */}
        <div className='py-16 px-4 relative z-10'>
          <div className='flex flex-col items-center justify-center text-center p-4'>
            <h1 className='text-4xl sm:text-5xl md:text-6xl font-black tracking-tighter text-text-light dark:text-text-dark mb-4'>
              AlgoVerse
            </h1>
            <h2 className='text-lg sm:text-xl text-subtext-light dark:text-subtext-dark max-w-2xl'>
              A structured path to mastering Data Structures and Algorithms.
            </h2>
          </div>
        </div>

        {/* Statistics Section */}
        <div className='px-4 md:px-10 lg:px-20 xl:px-40 py-10 relative z-10'>
          <div className='max-w-7xl mx-auto'>
            <div className='grid grid-cols-1 md:grid-cols-3 gap-6 mb-10'>
              <div className='bg-gradient-to-br from-blue-500 to-blue-600 dark:from-blue-600 dark:to-blue-700 rounded-xl p-6 shadow-lg'>
                <div className='flex items-center justify-between'>
                  <div>
                    <p className='text-blue-100 text-sm font-medium'>Total Problems</p>
                    <p className='text-white text-4xl font-bold mt-2'>{stats.totalProblems}</p>
                  </div>
                  <span className='material-symbols-outlined text-5xl text-blue-200'>code</span>
                </div>
              </div>
              <div className='bg-gradient-to-br from-green-500 to-green-600 dark:from-green-600 dark:to-green-700 rounded-xl p-6 shadow-lg'>
                <div className='flex items-center justify-between'>
                  <div>
                    <p className='text-green-100 text-sm font-medium'>Categories</p>
                    <p className='text-white text-4xl font-bold mt-2'>{stats.categoriesCount}</p>
                  </div>
                  <span className='material-symbols-outlined text-5xl text-green-200'>category</span>
                </div>
              </div>
              <div className='bg-gradient-to-br from-purple-500 to-purple-600 dark:from-purple-600 dark:to-purple-700 rounded-xl p-6 shadow-lg'>
                <div className='flex items-center justify-between'>
                  <div>
                    <p className='text-purple-100 text-sm font-medium'>Completion Rate</p>
                    <p className='text-white text-4xl font-bold mt-2'>{Math.round((stats.solvedProblems / stats.totalProblems) * 100) || 0}%</p>
                  </div>
                  <span className='material-symbols-outlined text-5xl text-purple-200'>trending_up</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions Section */}
        <div className='px-4 md:px-10 lg:px-20 xl:px-40 py-6 relative z-10'>
          <div className='max-w-7xl mx-auto'>
            <div className='grid grid-cols-1 md:grid-cols-4 gap-4'>
              <Link
                to='/problems'
                className='flex items-center gap-3 p-4 bg-background-light dark:bg-gray-800 rounded-lg hover:shadow-lg transition-all duration-300 hover:-translate-y-1 group'
              >
                <span className='material-symbols-outlined text-3xl text-blue-500 group-hover:scale-110 transition-transform'>
                  list_alt
                </span>
                <div>
                  <p className='text-text-light dark:text-text-dark font-semibold'>All Problems</p>
                  <p className='text-xs text-subtext-light dark:text-subtext-dark'>Browse {stats.totalProblems}+ problems</p>
                </div>
              </Link>
              <Link
                to='/category'
                className='flex items-center gap-3 p-4 bg-background-light dark:bg-gray-800 rounded-lg hover:shadow-lg transition-all duration-300 hover:-translate-y-1 group'
              >
                <span className='material-symbols-outlined text-3xl text-green-500 group-hover:scale-110 transition-transform'>
                  grid_view
                </span>
                <div>
                  <p className='text-text-light dark:text-text-dark font-semibold'>Categories</p>
                  <p className='text-xs text-subtext-light dark:text-subtext-dark'>Explore by topic</p>
                </div>
              </Link>
              <Link
                to='/interview'
                className='flex items-center gap-3 p-4 bg-background-light dark:bg-gray-800 rounded-lg hover:shadow-lg transition-all duration-300 hover:-translate-y-1 group'
              >
                <span className='material-symbols-outlined text-3xl text-orange-500 group-hover:scale-110 transition-transform'>
                  work
                </span>
                <div>
                  <p className='text-text-light dark:text-text-dark font-semibold'>Interview Prep</p>
                  <p className='text-xs text-subtext-light dark:text-subtext-dark'>Company questions</p>
                </div>
              </Link>
              <Link
                to='/about'
                className='flex items-center gap-3 p-4 bg-background-light dark:bg-gray-800 rounded-lg hover:shadow-lg transition-all duration-300 hover:-translate-y-1 group'
              >
                <span className='material-symbols-outlined text-3xl text-purple-500 group-hover:scale-110 transition-transform'>
                  info
                </span>
                <div>
                  <p className='text-text-light dark:text-text-dark font-semibold'>About</p>
                  <p className='text-xs text-subtext-light dark:text-subtext-dark'>Learn more</p>
                </div>
              </Link>
            </div>
          </div>
        </div>

        {/* Featured Categories Section */}
        <div className='px-4 md:px-10 lg:px-20 xl:px-40 py-10 relative z-10'>
          <div className='max-w-7xl mx-auto'>
            <div className='flex items-center justify-between mb-8'>
              <h2 className='text-3xl font-bold text-text-light dark:text-text-dark'>
                Featured Categories
              </h2>
              <Link 
                to='/category'
                className='flex items-center gap-1 text-primary hover:text-blue-600 transition-colors'
              >
                <span className='text-sm font-medium'>View All</span>
                <span className='material-symbols-outlined text-lg'>arrow_forward</span>
              </Link>
            </div>
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
              {featuredCategories.map((category) => (
                <CategoryCard key={category.id} category={category} />
              ))}
            </div>
          </div>
        </div>

        {/* Most Popular Problems Section */}
        <div className='px-4 md:px-10 lg:px-20 xl:px-40 py-10 relative z-10'>
          <div className='max-w-7xl mx-auto'>
            <div className='flex items-center justify-between mb-8'>
              <div>
                <h2 className='text-3xl font-bold text-text-light dark:text-text-dark'>
                  🔥 Most Popular Problems
                </h2>
                <p className='text-sm text-subtext-light dark:text-subtext-dark mt-2'>
                  Top interview questions sorted by frequency and acceptance rate
                </p>
              </div>
              <Link 
                to='/problems'
                className='flex items-center gap-1 text-primary hover:text-blue-600 transition-colors'
              >
                <span className='text-sm font-medium'>View All</span>
                <span className='material-symbols-outlined text-lg'>arrow_forward</span>
              </Link>
            </div>
            <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'>
              {popularProblems.map((problem) => (
                <ProblemCard key={problem.id} problem={problem} />
              ))}
            </div>
          </div>
        </div>

        {/* Learning Path Section */}
        <div className='px-4 md:px-10 lg:px-20 xl:px-40 py-10 relative z-10'>
          <div className='max-w-7xl mx-auto'>
            <div className='flex items-center justify-between mb-8'>
              <h2 className='text-3xl font-bold text-text-light dark:text-text-dark'>
                🎯 Recommended Learning Path
              </h2>
              <Link 
                to='/study-flow'
                className='flex items-center gap-1 text-primary hover:text-blue-600 transition-colors'
              >
                <span className='text-sm font-medium'>View Full Roadmap</span>
                <span className='material-symbols-outlined text-lg'>map</span>
              </Link>
            </div>
            <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
              <div className='bg-gradient-to-br from-blue-50 to-blue-100 dark:from-gray-800 dark:to-gray-700 rounded-xl p-6 border-l-4 border-blue-500'>
                <div className='flex items-start gap-4'>
                  <span className='material-symbols-outlined text-4xl text-blue-600 dark:text-blue-400'>
                    school
                  </span>
                  <div>
                    <h3 className='text-xl font-bold text-text-light dark:text-text-dark mb-2'>
                      Beginner Track
                    </h3>
                    <p className='text-sm text-subtext-light dark:text-subtext-dark mb-4'>
                      Start with fundamentals: Arrays, Strings, Hash Tables, and Two Pointers
                    </p>
                    <Link 
                      to='/category/arrays'
                      className='inline-flex items-center gap-1 text-blue-600 dark:text-blue-400 font-medium hover:underline'
                    >
                      Start Learning
                      <span className='material-symbols-outlined text-sm'>arrow_forward</span>
                    </Link>
                  </div>
                </div>
              </div>
              <div className='bg-gradient-to-br from-green-50 to-green-100 dark:from-gray-800 dark:to-gray-700 rounded-xl p-6 border-l-4 border-green-500'>
                <div className='flex items-start gap-4'>
                  <span className='material-symbols-outlined text-4xl text-green-600 dark:text-green-400'>
                    rocket_launch
                  </span>
                  <div>
                    <h3 className='text-xl font-bold text-text-light dark:text-text-dark mb-2'>
                      Advanced Track
                    </h3>
                    <p className='text-sm text-subtext-light dark:text-subtext-dark mb-4'>
                      Master complex topics: Dynamic Programming, Graphs, Trees, and System Design
                    </p>
                    <Link 
                      to='/category/dynamic-programming'
                      className='inline-flex items-center gap-1 text-green-600 dark:text-green-400 font-medium hover:underline'
                    >
                      Advance Your Skills
                      <span className='material-symbols-outlined text-sm'>arrow_forward</span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
            {/* Study Flow Banner */}
            <div className='mt-6 bg-gradient-to-r from-purple-500 to-pink-500 dark:from-purple-600 dark:to-pink-600 rounded-xl p-6 text-center'>
              <div className='flex flex-col md:flex-row items-center justify-between gap-4'>
                <div className='flex items-center gap-4'>
                  <span className='material-symbols-outlined text-5xl text-white'>
                    route
                  </span>
                  <div className='text-left'>
                    <h3 className='text-xl font-bold text-white mb-1'>
                      Not Sure Where to Start?
                    </h3>
                    <p className='text-purple-100 text-sm'>
                      Follow our complete DSA roadmap with 16 levels from beginner to expert
                    </p>
                  </div>
                </div>
                <Link
                  to='/study-flow'
                  className='px-6 py-3 bg-white text-purple-600 font-semibold rounded-lg hover:bg-gray-100 transition-all duration-300 hover:scale-105 whitespace-nowrap inline-flex items-center gap-2'
                >
                  View Study Flow
                  <span className='material-symbols-outlined'>arrow_forward</span>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Features Section */}
        <div className='px-4 md:px-10 lg:px-20 xl:px-40 py-10 relative z-10'>
          <div className='max-w-7xl mx-auto'>
            <h2 className='text-3xl font-bold mb-8 text-center text-text-light dark:text-text-dark'>
              Why Choose AlgoVerse?
            </h2>
            <div className='grid grid-cols-1 md:grid-cols-3 gap-6'>
              <div className='bg-background-light dark:bg-gray-800 rounded-xl p-6 text-center'>
                <div className='flex justify-center mb-4'>
                  <div className='p-4 bg-blue-100 dark:bg-blue-900/30 rounded-full'>
                    <span className='material-symbols-outlined text-4xl text-blue-600 dark:text-blue-400'>
                      video_library
                    </span>
                  </div>
                </div>
                <h3 className='text-xl font-bold text-text-light dark:text-text-dark mb-2'>
                  Video Solutions
                </h3>
                <p className='text-sm text-subtext-light dark:text-subtext-dark'>
                  Watch expert explanations for every problem with curated YouTube tutorials
                </p>
              </div>
              <div className='bg-background-light dark:bg-gray-800 rounded-xl p-6 text-center'>
                <div className='flex justify-center mb-4'>
                  <div className='p-4 bg-green-100 dark:bg-green-900/30 rounded-full'>
                    <span className='material-symbols-outlined text-4xl text-green-600 dark:text-green-400'>
                      code_blocks
                    </span>
                  </div>
                </div>
                <h3 className='text-xl font-bold text-text-light dark:text-text-dark mb-2'>
                  Multiple Solutions
                </h3>
                <p className='text-sm text-subtext-light dark:text-subtext-dark'>
                  Compare different approaches in Python, JavaScript, Java, and C++
                </p>
              </div>
              <div className='bg-background-light dark:bg-gray-800 rounded-xl p-6 text-center'>
                <div className='flex justify-center mb-4'>
                  <div className='p-4 bg-purple-100 dark:bg-purple-900/30 rounded-full'>
                    <span className='material-symbols-outlined text-4xl text-purple-600 dark:text-purple-400'>
                      business_center
                    </span>
                  </div>
                </div>
                <h3 className='text-xl font-bold text-text-light dark:text-text-dark mb-2'>
                  Interview Focus
                </h3>
                <p className='text-sm text-subtext-light dark:text-subtext-dark'>
                  Problems from top companies: Google, Amazon, Microsoft, Facebook, and more
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className='px-4 py-16 relative z-10'>
          <div className='max-w-4xl mx-auto'>
            <div className='bg-gradient-to-r from-primary to-blue-600 dark:from-blue-600 dark:to-blue-800 rounded-2xl p-8 md:p-12 text-center shadow-xl'>
              <h2 className='text-3xl md:text-4xl font-bold mb-4 text-white'>
                Ready to Master Algorithms?
              </h2>
              <p className='text-blue-100 mb-8 text-lg'>
                Join thousands of developers preparing for technical interviews
              </p>
              <div className='flex flex-col sm:flex-row gap-4 justify-center'>
                <Link
                  to='/problems'
                  className='px-8 py-3 bg-white text-primary font-semibold rounded-lg hover:bg-gray-100 transition-all duration-300 hover:scale-105 shadow-lg'
                >
                  Start Solving
                </Link>
                <Link
                  to='/category'
                  className='px-8 py-3 bg-transparent border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-primary transition-all duration-300 hover:scale-105'
                >
                  Explore Categories
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Home;