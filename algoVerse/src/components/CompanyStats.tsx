import type { Problem, Company } from '../types';
import { getCompanyProblems } from '../data/companyProblems';

interface CompanyStatsProps {
  company: Company;
  problems: Problem[];
}

function CompanyStats({ company, problems }: CompanyStatsProps) {
  const companyProblems = getCompanyProblems(company.id, problems);
  
  const stats = {
    total: companyProblems.length,
    easy: companyProblems.filter(p => p.difficulty === 'Easy').length,
    medium: companyProblems.filter(p => p.difficulty === 'Medium').length,
    hard: companyProblems.filter(p => p.difficulty === 'Hard').length,
    veryHigh: companyProblems.filter(p => p.frequency === 'Very High').length,
    high: companyProblems.filter(p => p.frequency === 'High').length
  };

  // Get unique categories
  const categories = [...new Set(companyProblems.map(p => p.category))];

  return (
    <div className='bg-background-light dark:bg-gray-800 rounded-xl p-6 shadow-soft border border-gray-200 dark:border-gray-700'>
      <div className='flex items-center gap-3 mb-4'>
        <span className='material-symbols-outlined text-3xl text-primary'>analytics</span>
        <div>
          <h3 className='text-xl font-bold text-text-light dark:text-text-dark'>
            {company.name} Statistics
          </h3>
          <p className='text-sm text-subtext-light dark:text-subtext-dark'>
            Curated problem breakdown
          </p>
        </div>
      </div>

      {/* Difficulty Distribution */}
      <div className='mb-6'>
        <h4 className='font-semibold text-text-light dark:text-text-dark mb-3 flex items-center gap-2'>
          <span className='material-symbols-outlined text-sm'>equalizer</span>
          Difficulty Distribution
        </h4>
        <div className='space-y-2'>
          <div className='flex items-center gap-3'>
            <div className='w-16 text-sm font-medium text-green-600 dark:text-green-400'>Easy</div>
            <div className='flex-1 bg-gray-200 dark:bg-gray-700 rounded-full h-2 overflow-hidden'>
              <div 
                className='bg-green-500 h-full rounded-full transition-all'
                style={{ width: `${(stats.easy / stats.total) * 100}%` }}
              />
            </div>
            <div className='w-12 text-sm text-text-light dark:text-text-dark text-right'>
              {stats.easy}
            </div>
          </div>
          <div className='flex items-center gap-3'>
            <div className='w-16 text-sm font-medium text-yellow-600 dark:text-yellow-400'>Medium</div>
            <div className='flex-1 bg-gray-200 dark:bg-gray-700 rounded-full h-2 overflow-hidden'>
              <div 
                className='bg-yellow-500 h-full rounded-full transition-all'
                style={{ width: `${(stats.medium / stats.total) * 100}%` }}
              />
            </div>
            <div className='w-12 text-sm text-text-light dark:text-text-dark text-right'>
              {stats.medium}
            </div>
          </div>
          <div className='flex items-center gap-3'>
            <div className='w-16 text-sm font-medium text-red-600 dark:text-red-400'>Hard</div>
            <div className='flex-1 bg-gray-200 dark:bg-gray-700 rounded-full h-2 overflow-hidden'>
              <div 
                className='bg-red-500 h-full rounded-full transition-all'
                style={{ width: `${(stats.hard / stats.total) * 100}%` }}
              />
            </div>
            <div className='w-12 text-sm text-text-light dark:text-text-dark text-right'>
              {stats.hard}
            </div>
          </div>
        </div>
      </div>

      {/* Frequency Distribution */}
      <div className='mb-6'>
        <h4 className='font-semibold text-text-light dark:text-text-dark mb-3 flex items-center gap-2'>
          <span className='material-symbols-outlined text-sm'>local_fire_department</span>
          Frequency Analysis
        </h4>
        <div className='grid grid-cols-2 gap-3'>
          <div className='bg-red-50 dark:bg-red-900/20 rounded-lg p-3'>
            <div className='text-2xl font-bold text-red-600 dark:text-red-400'>{stats.veryHigh}</div>
            <div className='text-xs text-subtext-light dark:text-subtext-dark'>Very High</div>
          </div>
          <div className='bg-orange-50 dark:bg-orange-900/20 rounded-lg p-3'>
            <div className='text-2xl font-bold text-orange-600 dark:text-orange-400'>{stats.high}</div>
            <div className='text-xs text-subtext-light dark:text-subtext-dark'>High</div>
          </div>
        </div>
      </div>

      {/* Top Categories */}
      <div>
        <h4 className='font-semibold text-text-light dark:text-text-dark mb-3 flex items-center gap-2'>
          <span className='material-symbols-outlined text-sm'>category</span>
          Top Categories
        </h4>
        <div className='flex flex-wrap gap-2'>
          {categories.slice(0, 5).map(category => (
            <span
              key={category}
              className='px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-medium'
            >
              {category}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default CompanyStats;
