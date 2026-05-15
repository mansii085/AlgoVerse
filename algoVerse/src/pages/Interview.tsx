import { useState } from 'react';
import { problems } from '../data/problems';
import { topCompanies } from '../data/companies';
import { getCompanyProblems } from '../data/companyProblems';
import ProblemCard from '../components/ProblemCard';
import CompanyStats from '../components/CompanyStats';

function Interview() {
  const [selectedCompany, setSelectedCompany] = useState<string>('all');
  const [expandedCompany, setExpandedCompany] = useState<string | null>(null);

  // Get most frequently asked problems
  const topInterviewProblems = problems
    .filter(p => p.frequency === 'Very High' || p.frequency === 'High')
    .sort((a, b) => {
      const freqOrder = { 'Very High': 0, 'High': 1, 'Medium': 2, 'Low': 3 };
      return freqOrder[a.frequency || 'Low'] - freqOrder[b.frequency || 'Low'];
    });

  // Filter problems by company
  const companyFilteredProblems = selectedCompany === 'all' 
    ? topInterviewProblems 
    : getCompanyProblems(selectedCompany, problems);

  return (
    <div className='bg-background-light dark:bg-background-dark min-h-screen py-10 px-4 md:px-10 lg:px-20 xl:px-40'>
      <div className='max-w-7xl mx-auto'>
        {/* Header */}
        <div className='mb-10'>
          <h1 className='text-4xl md:text-5xl font-black text-primary dark:text-primary mb-4'>
            Interview Preparation
          </h1>
          <p className='text-lg text-subtext-light dark:text-subtext-dark'>
            Master the most frequently asked interview questions from top tech companies
          </p>
        </div>

        {/* Stats Cards */}
        <div className='grid grid-cols-1 md:grid-cols-3 gap-6 mb-10'>
          <div className='bg-gradient-to-br from-primary/10 to-primary/5 rounded-xl p-6 border border-primary/20'>
            <div className='flex items-center gap-3 mb-2'>
              <span className='material-symbols-outlined text-3xl text-primary'>trending_up</span>
              <div>
                <div className='text-3xl font-black text-primary'>
                  {topInterviewProblems.length}
                </div>
                <div className='text-sm text-subtext-light dark:text-subtext-dark'>High-Frequency Problems</div>
              </div>
            </div>
          </div>

          <div className='bg-gradient-to-br from-accent/10 to-accent/5 rounded-xl p-6 border border-accent/20'>
            <div className='flex items-center gap-3 mb-2'>
              <span className='material-symbols-outlined text-3xl text-accent'>business</span>
              <div>
                <div className='text-3xl font-black text-accent'>{topCompanies.length}</div>
                <div className='text-sm text-subtext-light dark:text-subtext-dark'>Top Companies</div>
              </div>
            </div>
          </div>

          <div className='bg-gradient-to-br from-purple-500/10 to-purple-500/5 rounded-xl p-6 border border-purple-500/20'>
            <div className='flex items-center gap-3 mb-2'>
              <span className='material-symbols-outlined text-3xl text-purple-500'>code</span>
              <div>
                <div className='text-3xl font-black text-purple-500'>4+</div>
                <div className='text-sm text-subtext-light dark:text-subtext-dark'>Languages Supported</div>
              </div>
            </div>
          </div>
        </div>

        {/* Top Companies Section */}
        <div className='mb-10'>
          <h2 className='text-2xl font-bold text-text-light dark:text-text-dark mb-6 flex items-center gap-2'>
            <span className='material-symbols-outlined text-primary'>apartment</span>
            Browse by Company
          </h2>
          
          <div className='flex gap-3 mb-6 overflow-x-auto pb-2'>
            <button
              onClick={() => setSelectedCompany('all')}
              className={`px-4 py-2 rounded-lg font-medium whitespace-nowrap transition-colors ${
                selectedCompany === 'all'
                  ? 'bg-primary text-white'
                  : 'bg-gray-200 dark:bg-gray-700 text-text-light dark:text-text-dark hover:bg-gray-300 dark:hover:bg-gray-600'
              }`}
            >
              All Companies
            </button>
            {topCompanies.slice(0, 8).map((company) => (
              <button
                key={company.id}
                onClick={() => setSelectedCompany(company.id)}
                className={`px-4 py-2 rounded-lg font-medium whitespace-nowrap transition-colors ${
                  selectedCompany === company.id
                    ? 'bg-primary text-white'
                    : 'bg-gray-200 dark:bg-gray-700 text-text-light dark:text-text-dark hover:bg-gray-300 dark:hover:bg-gray-600'
                }`}
              >
                {company.name}
              </button>
            ))}
          </div>

          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
            {topCompanies.slice(0, 6).map((company) => {
              const companyProblemsCount = getCompanyProblems(company.id, problems).length;
              return (
                <div
                  key={company.id}
                  className='bg-background-light dark:bg-gray-800 rounded-xl p-6 shadow-soft border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-all cursor-pointer'
                  onClick={() => setExpandedCompany(expandedCompany === company.id ? null : company.id)}
                >
                  <div className='flex items-start justify-between mb-2'>
                    <h3 className='text-xl font-bold text-text-light dark:text-text-dark'>
                      {company.name}
                    </h3>
                    <span className='material-symbols-outlined text-subtext-light dark:text-subtext-dark'>
                      {expandedCompany === company.id ? 'expand_less' : 'expand_more'}
                    </span>
                  </div>
                  <p className='text-sm text-subtext-light dark:text-subtext-dark mb-4'>
                    {company.description}
                  </p>
                  <div className='flex items-center justify-between'>
                    <span className='text-primary font-semibold'>
                      {companyProblemsCount} curated problems
                    </span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedCompany(company.id);
                      }}
                      className='text-primary hover:underline text-sm font-medium'
                    >
                      View Problems →
                    </button>
                  </div>
                  
                  {/* Expanded Company Details */}
                  {expandedCompany === company.id && (
                    <div className='mt-4 pt-4 border-t border-gray-200 dark:border-gray-600'>
                      <h4 className='font-semibold text-text-light dark:text-text-dark mb-2'>
                        Top Asked Problems:
                      </h4>
                      <div className='space-y-2'>
                        {getCompanyProblems(company.id, problems).slice(0, 5).map((problem) => (
                          <div key={problem.id} className='flex items-center justify-between text-sm'>
                            <span className='text-text-light dark:text-text-dark truncate flex-1'>
                              {problem.title}
                            </span>
                            <span className={`ml-2 px-2 py-0.5 rounded text-xs font-medium ${
                              problem.difficulty === 'Easy' ? 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300' :
                              problem.difficulty === 'Medium' ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300' :
                              'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300'
                            }`}>
                              {problem.difficulty}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Interview Patterns Section */}
        <div className='mb-10'>
          <h2 className='text-2xl font-bold text-text-light dark:text-text-dark mb-6 flex items-center gap-2'>
            <span className='material-symbols-outlined text-accent'>pattern</span>
            Common Interview Patterns
          </h2>
          
          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4'>
            {[
              { name: 'Two Pointers', count: 15, icon: 'compare_arrows' },
              { name: 'Sliding Window', count: 12, icon: 'view_carousel' },
              { name: 'Fast & Slow Pointers', count: 8, icon: 'speed' },
              { name: 'Binary Search', count: 18, icon: 'search' },
              { name: 'DFS/BFS', count: 20, icon: 'account_tree' },
              { name: 'Dynamic Programming', count: 25, icon: 'functions' },
              { name: 'Backtracking', count: 14, icon: 'undo' },
              { name: 'Greedy', count: 16, icon: 'trending_up' }
            ].map((pattern) => (
              <div
                key={pattern.name}
                className='bg-background-light dark:bg-gray-800 rounded-lg p-4 shadow-soft border border-gray-200 dark:border-gray-700 hover:border-primary transition-colors cursor-pointer'
              >
                <span className='material-symbols-outlined text-2xl text-primary mb-2'>{pattern.icon}</span>
                <h4 className='font-bold text-text-light dark:text-text-dark mb-1'>{pattern.name}</h4>
                <p className='text-sm text-subtext-light dark:text-subtext-dark'>{pattern.count} problems</p>
              </div>
            ))}
          </div>
        </div>

        {/* Most Asked Problems */}
        <div>
          <h2 className='text-2xl font-bold text-text-light dark:text-text-dark mb-6 flex items-center gap-2'>
            <span className='material-symbols-outlined text-primary'>local_fire_department</span>
            {selectedCompany === 'all' 
              ? 'Most Frequently Asked' 
              : `${topCompanies.find(c => c.id === selectedCompany)?.name || ''} Problems`}
          </h2>
          
          {/* Company Info Banner */}
          {selectedCompany !== 'all' && (
            <div className='mb-6 bg-gradient-to-r from-primary/10 to-accent/10 rounded-lg p-6 border border-primary/20'>
              <div className='flex items-start gap-4'>
                <span className='material-symbols-outlined text-4xl text-primary'>apartment</span>
                <div className='flex-1'>
                  <h3 className='text-xl font-bold text-text-light dark:text-text-dark mb-2'>
                    {topCompanies.find(c => c.id === selectedCompany)?.name}
                  </h3>
                  <p className='text-subtext-light dark:text-subtext-dark mb-3'>
                    {topCompanies.find(c => c.id === selectedCompany)?.description}
                  </p>
                  <div className='flex flex-wrap gap-4 text-sm'>
                    <div className='flex items-center gap-1'>
                      <span className='material-symbols-outlined text-sm text-primary'>quiz</span>
                      <span className='text-text-light dark:text-text-dark'>
                        <strong>{companyFilteredProblems.length}</strong> curated problems
                      </span>
                    </div>
                    <div className='flex items-center gap-1'>
                      <span className='material-symbols-outlined text-sm text-accent'>code</span>
                      <span className='text-text-light dark:text-text-dark'>
                        Solutions in <strong>4 languages</strong>
                      </span>
                    </div>
                    <div className='flex items-center gap-1'>
                      <span className='material-symbols-outlined text-sm text-green-500'>description</span>
                      <span className='text-text-light dark:text-text-dark'>
                        <strong>Detailed approaches</strong> & notes
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
          
          {/* Company Stats Sidebar for Selected Company */}
          {selectedCompany !== 'all' && topCompanies.find(c => c.id === selectedCompany) && (
            <div className='mb-6'>
              <CompanyStats 
                company={topCompanies.find(c => c.id === selectedCompany)!} 
                problems={problems}
              />
            </div>
          )}
          
          {companyFilteredProblems.length > 0 ? (
            <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'>
              {companyFilteredProblems.map((problem) => (
                <div key={problem.id} className='relative'>
                  {problem.frequency === 'Very High' && (
                    <div className='absolute -top-2 -right-2 z-10'>
                      <span className='bg-red-500 text-white text-xs px-2 py-1 rounded-full flex items-center gap-1'>
                        <span className='material-symbols-outlined text-xs'>local_fire_department</span>
                        Hot
                      </span>
                    </div>
                  )}
                  <ProblemCard problem={problem} />
                </div>
              ))}
            </div>
          ) : (
            <div className='text-center py-10'>
              <p className='text-subtext-light dark:text-subtext-dark'>
                No problems found for this company.
              </p>
            </div>
          )}
        </div>

        {/* Tips Section */}
        <div className='mt-12 bg-gradient-to-br from-primary/10 to-accent/10 rounded-xl p-8'>
          <h2 className='text-2xl font-bold text-text-light dark:text-text-dark mb-4 flex items-center gap-2'>
            <span className='material-symbols-outlined text-accent'>tips_and_updates</span>
            Interview Preparation Tips
          </h2>
          <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
            {[
              'Practice problems daily for consistency',
              'Focus on understanding patterns, not memorizing solutions',
              'Start with easy problems and gradually increase difficulty',
              'Time yourself to simulate real interview pressure',
              'Always analyze time and space complexity',
              'Explain your thought process while coding',
              'Review and learn from mistakes',
              'Mock interviews help build confidence'
            ].map((tip, idx) => (
              <div key={idx} className='flex items-start gap-2'>
                <span className='material-symbols-outlined text-accent mt-0.5'>check_circle</span>
                <span className='text-text-light dark:text-text-dark'>{tip}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Interview;
