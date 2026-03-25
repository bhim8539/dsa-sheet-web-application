import React, { useState, useEffect } from 'react';
import axios from 'axios';
import TopicList from './TopicList';

const DSASheet = ({ onLogout }) => {
  const [topics, setTopics] = useState([]);
  const [progress, setProgress] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      setError('');
      try {
        await fetchTopics();
        await fetchProgress();
      } catch (err) {
        console.error('Fetch error', err);
        setError(err?.message || 'Unable to load data');
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  const authHeaders = () => {
    const token = localStorage.getItem('token');
    return token ? { headers: { Authorization: `Bearer ${token}` } } : {};
  };

  const fetchTopics = async () => {
    const res = await axios.get('http://localhost:5000/api/topics');
    setTopics(res.data);
  };

  const fetchProgress = async () => {
    const res = await axios.get('http://localhost:5000/api/progress', authHeaders());
    const progressMap = {};
    res.data.forEach(p => progressMap[p.problemId] = p.completed);
    setProgress(progressMap);
  };

  const updateProgress = async (problemId, completed) => {
    await axios.patch(`http://localhost:5000/api/progress/${problemId}`, { completed }, authHeaders());
    setProgress({ ...progress, [problemId]: completed });
  };

  if (loading) {
    return (
      <div className="dsa-sheet">
        <header>
          <h1>DSA Sheet</h1>
          <button onClick={onLogout}>Logout</button>
        </header>
        <p>Loading topics...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="dsa-sheet">
        <header>
          <h1>DSA Sheet</h1>
          <button onClick={onLogout}>Logout</button>
        </header>
        <p style={{ color: 'red' }}>{error}</p>
      </div>
    );
  }

  return (
    <div className="dsa-sheet">
      <header>
        <h1>DSA Sheet</h1>
        <button onClick={onLogout}>Logout</button>
      </header>
      {topics.length === 0 ? (
        <p>No topics found. Ensure the DB has data in `topics` collection.</p>
      ) : (
        <TopicList topics={topics} progress={progress} onUpdateProgress={updateProgress} />
      )}
    </div>
  );
};

export default DSASheet;