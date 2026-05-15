import { useState, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { problemsWithSolutions } from '../data/solutions';
import VideoSolutionModal from '../components/VideoSolutionModal';

export default function ProblemDetail() {
  const { problemId } = useParams<{ problemId: string }>();
  const [selectedLanguage, setSelectedLanguage] = useState<string>('javascript');
  const [showVideoModal, setShowVideoModal] = useState(false);

  const problem = useMemo(() => {
    return problemsWithSolutions.find(p => p.id === problemId);
  }, [problemId]);

  if (!problem) {
    return (
      <div className="min-h-screen bg-gray-950 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-white mb-4">Problem Not Found</h1>
          <Link to="/problems" className="text-blue-400 hover:text-blue-300">
            ← Back to Problems
          </Link>
        </div>
      </div>
    );
  }

  const difficultyColors = {
    Easy: 'text-green-400 bg-green-400/10 border-green-400/30',
    Medium: 'text-yellow-400 bg-yellow-400/10 border-yellow-400/30',
    Hard: 'text-red-400 bg-red-400/10 border-red-400/30'
  };

  const selectedSolution = problem.solutions?.find((s: any) => s.language === selectedLanguage);

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      {/* Header */}
      <div className="border-b border-gray-800 bg-gray-900/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between mb-4">
            <Link to="/problems" className="text-gray-400 hover:text-white flex items-center gap-2">
              ← Back to Problems
            </Link>
            <div className="flex items-center gap-3">
              {problem.youtubeQuery && (
                <button
                  onClick={() => setShowVideoModal(true)}
                  className="flex items-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-700 rounded-lg transition-colors"
                >
                  <span className="material-symbols-outlined">play_circle</span>
                  <span className="font-medium">See Video Solutions</span>
                </button>
              )}
              <button className="flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-700 rounded-lg transition-colors">
                <span className="material-symbols-outlined">check_circle</span>
                <span className="font-medium">Mark Solved</span>
              </button>
            </div>
          </div>

          <h1 className="text-3xl font-bold mb-3">{problem.title}</h1>

          <div className="flex items-center gap-4 flex-wrap">
            <span className={`px-3 py-1 rounded-full text-sm font-medium border ${difficultyColors[problem.difficulty as keyof typeof difficultyColors]}`}>
              {problem.difficulty}
            </span>
            <span className="px-3 py-1 rounded-full text-sm font-medium bg-blue-400/10 text-blue-400 border border-blue-400/30">
              {problem.category}
            </span>
            {problem.acceptance && (
              <span className="flex items-center gap-1 text-sm text-gray-400">
                <span className="material-symbols-outlined text-sm">trending_up</span>
                {problem.acceptance} Acceptance
              </span>
            )}
            {problem.frequency && (
              <span className="flex items-center gap-1 text-sm text-gray-400">
                <span className="material-symbols-outlined text-sm">schedule</span>
                {problem.frequency} Frequency
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Problem Description */}
          <div className="lg:col-span-2 space-y-8">
            {/* Description */}
            <section className="bg-gray-900 rounded-xl p-6 border border-gray-800">
              <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                <span className="material-symbols-outlined text-blue-400">menu_book</span>
                Problem Description
              </h2>
              <p className="text-gray-300 leading-relaxed whitespace-pre-line">{problem.description}</p>
            </section>

            {/* Examples */}
            {problem.examples && problem.examples.length > 0 && (
              <section className="bg-gray-900 rounded-xl p-6 border border-gray-800">
                <h2 className="text-xl font-bold mb-4">Examples</h2>
                <div className="space-y-4">
                  {problem.examples.map((example: any, idx: number) => (
                    <div key={idx} className="bg-gray-800 rounded-lg p-4">
                      <p className="text-sm text-gray-400 mb-2">Example {idx + 1}:</p>
                      <div className="space-y-2">
                        <div>
                          <span className="text-blue-400 font-mono text-sm">Input:</span>
                          <code className="block mt-1 text-gray-300 font-mono text-sm bg-gray-950 p-2 rounded">
                            {example.input}
                          </code>
                        </div>
                        <div>
                          <span className="text-green-400 font-mono text-sm">Output:</span>
                          <code className="block mt-1 text-gray-300 font-mono text-sm bg-gray-950 p-2 rounded">
                            {example.output}
                          </code>
                        </div>
                        {example.explanation && (
                          <p className="text-sm text-gray-400 mt-2">
                            <span className="font-semibold">Explanation:</span> {example.explanation}
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Constraints */}
            {problem.constraints && problem.constraints.length > 0 && (
              <section className="bg-gray-900 rounded-xl p-6 border border-gray-800">
                <h2 className="text-xl font-bold mb-4">Constraints</h2>
                <ul className="space-y-2">
                  {problem.constraints.map((constraint: string, idx: number) => (
                    <li key={idx} className="text-gray-300 flex items-start gap-2">
                      <span className="text-blue-400 mt-1">•</span>
                      <span className="font-mono text-sm">{constraint}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* Solution Code */}
            {problem.solutions && problem.solutions.length > 0 && (
              <section className="bg-gray-900 rounded-xl p-6 border border-gray-800">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-bold flex items-center gap-2">
                    <span className="material-symbols-outlined text-green-400">code</span>
                    Solution
                  </h2>
                  <select
                    value={selectedLanguage}
                    onChange={(e) => setSelectedLanguage(e.target.value)}
                    className="px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    {problem.solutions.map((sol: any) => (
                      <option key={sol.language} value={sol.language}>
                        {sol.language.charAt(0).toUpperCase() + sol.language.slice(1)}
                      </option>
                    ))}
                  </select>
                </div>

                {selectedSolution && (
                  <div className="space-y-4">
                    <pre className="bg-gray-950 rounded-lg p-4 overflow-x-auto border border-gray-800">
                      <code className="text-sm text-gray-300 font-mono">
                        {selectedSolution.code}
                      </code>
                    </pre>
                    <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-4">
                      <p className="text-sm text-blue-200">
                        <span className="font-semibold">Explanation:</span> {selectedSolution.explanation}
                      </p>
                    </div>
                  </div>
                )}
              </section>
            )}

            {/* Intuition & Approaches */}
            {problem.notes && (
              <>
                <section className="bg-gray-900 rounded-xl p-6 border border-gray-800">
                  <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                    <span className="material-symbols-outlined text-yellow-400">lightbulb</span>
                    Intuition
                  </h2>
                  <p className="text-gray-300 leading-relaxed">{problem.notes.intuition}</p>
                </section>

                {problem.notes.approaches && problem.notes.approaches.length > 0 && (
                  <section className="bg-gray-900 rounded-xl p-6 border border-gray-800">
                    <h2 className="text-xl font-bold mb-4">Approaches</h2>
                    <div className="space-y-6">
                      {problem.notes.approaches.map((approach: any, idx: number) => (
                        <div key={idx} className="border-l-4 border-blue-500 pl-4">
                          <h3 className="font-bold text-lg mb-2">{approach.title}</h3>
                          <p className="text-gray-300 mb-3">{approach.description}</p>
                          <div className="grid grid-cols-2 gap-3 mb-3">
                            <div className="bg-gray-800 rounded-lg p-3">
                              <p className="text-xs text-gray-400 mb-1">Time Complexity</p>
                              <p className="font-mono text-green-400">{approach.timeComplexity}</p>
                            </div>
                            <div className="bg-gray-800 rounded-lg p-3">
                              <p className="text-xs text-gray-400 mb-1">Space Complexity</p>
                              <p className="font-mono text-blue-400">{approach.spaceComplexity}</p>
                            </div>
                          </div>
                          <div className="space-y-2">
                            {approach.steps.map((step: string, stepIdx: number) => (
                              <p key={stepIdx} className="text-sm text-gray-400 flex items-start gap-2">
                                <span className="text-blue-400">{stepIdx + 1}.</span>
                                <span>{step}</span>
                              </p>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </section>
                )}

                {problem.notes.keyPoints && problem.notes.keyPoints.length > 0 && (
                  <section className="bg-gray-900 rounded-xl p-6 border border-gray-800">
                    <h2 className="text-xl font-bold mb-4">Key Points</h2>
                    <ul className="space-y-2">
                      {problem.notes.keyPoints.map((point: string, idx: number) => (
                        <li key={idx} className="text-gray-300 flex items-start gap-2">
                          <span className="material-symbols-outlined text-green-400 flex-shrink-0 mt-0.5">check_circle</span>
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </section>
                )}

                {problem.notes.commonMistakes && problem.notes.commonMistakes.length > 0 && (
                  <section className="bg-gray-900 rounded-xl p-6 border border-gray-800">
                    <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                      <span className="material-symbols-outlined text-red-400">error</span>
                      Common Mistakes
                    </h2>
                    <ul className="space-y-2">
                      {problem.notes.commonMistakes.map((mistake: string, idx: number) => (
                        <li key={idx} className="text-gray-300 flex items-start gap-2">
                          <span className="text-red-400 flex-shrink-0 mt-0.5">⚠</span>
                          <span>{mistake}</span>
                        </li>
                      ))}
                    </ul>
                  </section>
                )}

                {problem.notes.relatedProblems && problem.notes.relatedProblems.length > 0 && (
                  <section className="bg-gray-900 rounded-xl p-6 border border-gray-800">
                    <h2 className="text-xl font-bold mb-4">Related Problems</h2>
                    <div className="flex flex-wrap gap-2">
                      {problem.notes.relatedProblems.map((related: string, idx: number) => (
                        <span key={idx} className="px-3 py-1 bg-gray-800 rounded-lg text-sm text-gray-300 hover:bg-gray-700 cursor-pointer">
                          {related}
                        </span>
                      ))}
                    </div>
                  </section>
                )}
              </>
            )}
          </div>

          {/* Right Column - Metadata */}
          <div className="space-y-6">
            {/* Tags */}
            {problem.tags && problem.tags.length > 0 && (
              <div className="bg-gray-900 rounded-xl p-6 border border-gray-800">
                <h3 className="font-bold mb-3">Tags</h3>
                <div className="flex flex-wrap gap-2">
                  {problem.tags.map((tag: string, idx: number) => (
                    <span key={idx} className="px-3 py-1 bg-gray-800 rounded-full text-xs text-gray-300">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Companies */}
            {problem.companies && problem.companies.length > 0 && (
              <div className="bg-gray-900 rounded-xl p-6 border border-gray-800">
                <h3 className="font-bold mb-3 flex items-center gap-2">
                  <span className="material-symbols-outlined text-purple-400">business</span>
                  Asked By
                </h3>
                <div className="flex flex-wrap gap-2">
                  {problem.companies.map((company: string, idx: number) => (
                    <span key={idx} className="px-3 py-1 bg-purple-500/10 border border-purple-500/30 rounded-lg text-sm text-purple-300 capitalize">
                      {company}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Video Solution Modal */}
      {problem.youtubeQuery && (
        <VideoSolutionModal
          isOpen={showVideoModal}
          onClose={() => setShowVideoModal(false)}
          problemId={problem.id}
          problemTitle={problem.title}
          youtubeQuery={problem.youtubeQuery}
        />
      )}
    </div>
  );
}
