import React, { useState } from 'react';

interface Props {
  onFail: () => void;
}

export const DrillSection: React.FC<Props> = ({ onFail }) => {
  const [answer, setAnswer] = useState('');
  const [errorCount, setErrorCount] = useState(0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (answer === '47') {
      alert('정답입니다! 훌륭합니다. 절차적 유창성을 획득했습니다.');
      setAnswer('');
      setErrorCount(0);
    } else {
      const newErrorCount = errorCount + 1;
      setErrorCount(newErrorCount);
      if (newErrorCount >= 2) {
        onFail();
      } else {
        alert('틀렸습니다. 다시 한번 계산해보세요.');
        setAnswer('');
      }
    }
  };

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ 
        fontFamily: "'Outfit', sans-serif", 
        fontSize: '4rem', 
        display: 'inline-flex', 
        flexDirection: 'column', 
        alignItems: 'flex-end',
        background: 'var(--surface-color)',
        padding: '2rem 4rem',
        borderRadius: '16px',
        boxShadow: '0 8px 32px rgba(0,0,0,0.2)',
        marginBottom: '2rem',
        lineHeight: 1.2
      }}>
        <div style={{ display: 'flex', gap: '1.5rem', letterSpacing: '0.5rem' }}>
          <span>2</span>
          <span>8</span>
        </div>
        <div style={{ display: 'flex', gap: '1.5rem', letterSpacing: '0.5rem', borderBottom: '4px solid var(--text-primary)', paddingBottom: '0.5rem', marginBottom: '1rem' }}>
          <span style={{ marginRight: '1rem', fontSize: '3rem', alignSelf: 'center' }}>+</span>
          <span>1</span>
          <span>9</span>
        </div>
      </div>

      <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
        <input 
          type="number" 
          value={answer}
          onChange={(e) => setAnswer(e.target.value)}
          placeholder="정답"
          style={{
            background: 'rgba(0,0,0,0.2)',
            border: '2px solid var(--primary-accent)',
            color: 'var(--text-primary)',
            padding: '1rem',
            fontSize: '2rem',
            borderRadius: '8px',
            width: '180px',
            textAlign: 'center',
            fontFamily: "'Outfit', sans-serif",
            outline: 'none'
          }}
          autoFocus
        />
        <button type="submit" className="btn btn-primary" style={{ fontSize: '1.2rem', padding: '1rem 2rem', height: '100%' }}>제출</button>
      </form>
      
      {errorCount > 0 && (
        <div style={{ color: 'var(--danger)', marginTop: '1.5rem', background: 'rgba(239, 68, 68, 0.1)', padding: '1rem', borderRadius: '8px', border: '1px solid rgba(239, 68, 68, 0.3)' }}>
          ⚠️ 오답 횟수: <strong>{errorCount}</strong> / 2 
          <p style={{ fontSize: '0.9rem', marginTop: '0.5rem' }}>2회 오답 시 개념 학습(구체적 조작)으로 강제 이동됩니다.</p>
        </div>
      )}
    </div>
  );
};
