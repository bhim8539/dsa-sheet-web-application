import React, { useState } from 'react';
import ProblemList from './ProblemList';

const TopicList = ({ topics, progress, onUpdateProgress }) => {
  const [selectedTopic, setSelectedTopic] = useState(null);

  return (
    <div className="topic-list">
      {topics.map(topic => (
        <div key={topic._id} className="topic" onClick={() => setSelectedTopic(topic)}>
          <h3>{topic.name}</h3>
          <p>{topic.description}</p>
        </div>
      ))}
      {selectedTopic && (
        <ProblemList topic={selectedTopic} progress={progress} onUpdateProgress={onUpdateProgress} />
      )}
    </div>
  );
};

export default TopicList;