import React from 'react';
import { Link } from 'react-router-dom';

function About() {
  const features = [
    {
      icon: 'timeline',
      title: 'Structured Learning Path',
      description: 'Follow a carefully curated path from fundamentals to advanced algorithms.'
    },
    {
      icon: 'category',
      title: 'Organized by Category',
      description: 'Problems grouped by data structures and algorithm types for focused practice.'
    },
    {
      icon: 'lightbulb',
      title: 'Detailed Solutions',
      description: 'Learn from comprehensive explanations and multiple solution approaches.'
    },
    {
      icon: 'trending_up',
      title: 'Track Progress',
      description: 'Monitor your improvement with detailed statistics and achievement tracking.'
    },
    {
      icon: 'code',
      title: 'Multiple Languages',
      description: 'Practice in your preferred programming language with full support.'
    },
    {
      icon: 'groups',
      title: 'Community Driven',
      description: 'Learn from and contribute to a growing community of developers.'
    }
  ];

  const skills = [
    { name: 'JavaScript', icon: 'code' },
    { name: 'Python', icon: 'code' },
    { name: 'Java', icon: 'code' },
    { name: 'C++', icon: 'code' },
    { name: 'React', icon: 'integration_instructions' },
    { name: 'TypeScript', icon: 'code' },
    { name: 'Algorithms', icon: 'psychology' },
    { name: 'Data Structures', icon: 'account_tree' }
  ];

  return (
    <div className='bg-background-light dark:bg-background-dark min-h-screen'>
      {/* Hero Section */}
      <div className='bg-gradient-to-br from-primary/10 to-accent/10 py-20 px-4'>
        <div className='max-w-4xl mx-auto text-center'>
          <h1 className='text-4xl md:text-5xl font-black text-primary dark:text-primary mb-6'>
            About AlgoVerse
          </h1>
          <p className='text-lg text-text-light dark:text-text-dark leading-relaxed max-w-3xl mx-auto'>
            AlgoVerse is a comprehensive platform designed to help developers master Data Structures and Algorithms 
            through a structured, organized approach. We believe that effective learning comes from understanding 
            patterns and building knowledge progressively.
          </p>
        </div>
      </div>

      {/* Mission Section */}
      <div className='py-16 px-4 md:px-10 lg:px-20 xl:px-40'>
        <div className='max-w-6xl mx-auto'>
          <div className='grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-20'>
            <div>
              <h2 className='text-3xl font-bold text-text-light dark:text-text-dark mb-6'>
                Our Mission
              </h2>
              <p className='text-subtext-light dark:text-subtext-dark leading-relaxed mb-4'>
                We're on a mission to make algorithm learning accessible, structured, and enjoyable for everyone. 
                Whether you're preparing for technical interviews, competing in coding challenges, or simply 
                strengthening your problem-solving skills, AlgoVerse provides the tools and structure you need.
              </p>
              <p className='text-subtext-light dark:text-subtext-dark leading-relaxed'>
                Our platform organizes problems by category and type, allowing you to focus on specific patterns 
                and gradually build your expertise from fundamentals to advanced techniques.
              </p>
            </div>
            <div className='bg-gradient-to-br from-primary/20 to-accent/20 rounded-xl p-8 text-center'>
              <div className='flex flex-col items-center gap-6'>
                <span className='material-symbols-outlined text-8xl text-primary'>
                  emoji_objects
                </span>
                <h3 className='text-2xl font-bold text-text-light dark:text-text-dark'>
                  Learn by Doing
                </h3>
                <p className='text-subtext-light dark:text-subtext-dark'>
                  Practice is the key to mastery. Solve problems, learn patterns, and build confidence.
                </p>
              </div>
            </div>
          </div>

          {/* Features Grid */}
          <div className='mb-20'>
            <h2 className='text-3xl font-bold text-text-light dark:text-text-dark mb-10 text-center'>
              Platform Features
            </h2>
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'>
              {features.map((feature, index) => (
                <div
                  key={index}
                  className='bg-background-light dark:bg-gray-800 p-6 rounded-xl shadow-soft border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-shadow'
                >
                  <span
                    className='material-symbols-outlined text-4xl mb-4 text-primary'
                  >
                    {feature.icon}
                  </span>
                  <h3 className='text-xl font-bold text-text-light dark:text-text-dark mb-2'>
                    {feature.title}
                  </h3>
                  <p className='text-subtext-light dark:text-subtext-dark text-sm'>
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Technologies Section */}
          <div className='bg-background-light dark:bg-gray-800 rounded-xl shadow-soft p-8 md:p-12 border border-gray-200 dark:border-gray-700 mb-20'>
            <div className='text-center mb-8'>
              <h2 className='text-3xl font-bold text-text-light dark:text-text-dark mb-4'>
                Supported Technologies
              </h2>
              <p className='text-subtext-light dark:text-subtext-dark'>
                Practice with your favorite programming languages and frameworks
              </p>
            </div>
            <div className='flex flex-wrap justify-center gap-3'>
              {skills.map((skill, index) => (
                <div
                  key={index}
                  className='flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 dark:bg-primary/20 hover:bg-primary/20 dark:hover:bg-primary/30 transition-colors'
                >
                  <span className='material-symbols-outlined text-primary text-lg'>
                    {skill.icon}
                  </span>
                  <span className='text-primary font-medium'>{skill.name}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Stats Section */}
          <div className='grid grid-cols-1 md:grid-cols-3 gap-8 mb-20'>
            <div className='text-center p-8 bg-gradient-to-br from-primary/10 to-primary/5 rounded-xl'>
              <div className='text-4xl font-black text-primary mb-2'>500+</div>
              <div className='text-subtext-light dark:text-subtext-dark'>Problems</div>
            </div>
            <div className='text-center p-8 bg-gradient-to-br from-accent/10 to-accent/5 rounded-xl'>
              <div className='text-4xl font-black text-accent mb-2'>15+</div>
              <div className='text-subtext-light dark:text-subtext-dark'>Categories</div>
            </div>
            <div className='text-center p-8 bg-gradient-to-br from-purple-500/10 to-purple-500/5 rounded-xl'>
              <div className='text-4xl font-black text-purple-500 mb-2'>100+</div>
              <div className='text-subtext-light dark:text-subtext-dark'>Problem Types</div>
            </div>
          </div>

          {/* CTA Section */}
          <div className='text-center bg-gradient-to-br from-primary to-primary/80 rounded-xl p-12 text-white'>
            <h2 className='text-3xl font-bold mb-4'>Ready to Start Learning?</h2>
            <p className='text-lg mb-8 opacity-90'>
              Begin your journey to mastering algorithms today
            </p>
            <div className='flex gap-4 justify-center flex-wrap'>
              <Link
                to='/category'
                className='px-8 py-3 bg-white text-primary rounded-lg hover:bg-gray-100 transition-colors font-medium inline-flex items-center gap-2'
              >
                Browse Categories
                <span className='material-symbols-outlined'>arrow_forward</span>
              </Link>
              <Link
                to='/problems'
                className='px-8 py-3 bg-transparent border-2 border-white text-white rounded-lg hover:bg-white/10 transition-colors font-medium inline-flex items-center gap-2'
              >
                View All Problems
                <span className='material-symbols-outlined'>list</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;