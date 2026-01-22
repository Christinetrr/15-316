import { useState } from 'react';
import './VoicePracticeGuide.css';

export default function VoicePracticeGuide() {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className={`voice-guide ${isExpanded ? 'expanded' : ''}`}>
      <button className="guide-toggle" onClick={() => setIsExpanded(!isExpanded)}>
        <span className="guide-icon">💬</span>
        <span className="guide-title">Voice Practice Tips</span>
        <span className="guide-arrow">{isExpanded ? '▼' : '▶'}</span>
      </button>
      {isExpanded && (
        <div className="guide-content">
          <div className="tip-item">
            <strong>🎯 Explain Your Approach</strong>
            <p>Start by explaining your overall strategy before coding. "I'll use a hash map to track..."</p>
          </div>
          <div className="tip-item">
            <strong>💭 Think Out Loud</strong>
            <p>Voice your thought process as you code. "I'm checking if this condition is true..."</p>
          </div>
          <div className="tip-item">
            <strong>🔍 Discuss Trade-offs</strong>
            <p>Mention time/space complexity and why you chose this approach over alternatives.</p>
          </div>
          <div className="tip-item">
            <strong>✅ Verify Your Solution</strong>
            <p>Walk through your code and explain how it handles edge cases.</p>
          </div>
        </div>
      )}
    </div>
  );
}

