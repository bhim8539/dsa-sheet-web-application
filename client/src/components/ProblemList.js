import React from 'react';
import axios from 'axios';

const ProblemList = ({ topic, progress, onUpdateProgress }) => {
  const [problems, setProblems] = React.useState([]);

  React.useEffect(() => {
    fetchProblems();
  }, [topic]);

  const fetchProblems = async () => {
    const res = await axios.get(`http://localhost:5000/api/problems?topicId=${topic._id}`);
    setProblems(res.data);
  };

  const handleCheckbox = async (problemId) => {
    const completed = !progress[problemId];
    try {
      await onUpdateProgress(problemId, completed);
    } catch (err) {
      console.error('Error updating progress', err);
      alert('Could not update progress: ' + (err?.response?.data?.message || err.message || 'Unknown')); 
    }
  };

  return (
    <div className="problem-list">
      <h2>{topic.name} Problems</h2>
      {problems.map(problem => {
        const difficultyText = problem.difficulty || 'Unknown';
        const difficultyClass = difficultyText.toLowerCase();
        const checked = !!progress[problem._id];

        return (
          <div key={problem._id} className="problem">
            <input
              type="checkbox"
              checked={checked}
              onChange={() => handleCheckbox(problem._id)}
            />
            <span className={`difficulty ${difficultyClass}`}>{difficultyText}</span>
            <h4>{problem.title}</h4>
            <p>{problem.description}</p>
            <div className="links">
              {problem.youtubeLink && <a href={problem.youtubeLink} target="_blank">YouTube</a>}
              {problem.codeforcesLink && <a href={problem.codeforcesLink} target="_blank">Codeforces</a>}
              {problem.articleLink && <a href={problem.articleLink} target="_blank">Article</a>}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default ProblemList;