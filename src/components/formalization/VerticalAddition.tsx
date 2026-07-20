import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

interface Props {
  carried: boolean;
  isManualMode: boolean;
  onManualComplete: () => void;
}

export const VerticalAddition: React.FC<Props> = ({ carried, isManualMode, onManualComplete }) => {
  const [carryInput, setCarryInput] = useState('');
  const [resultInput, setResultInput] = useState('');

  // Check if manual formalization is correct
  useEffect(() => {
    if (isManualMode && carried && carryInput === '1' && resultInput === '47') {
      onManualComplete();
    }
  }, [carryInput, resultInput, carried, isManualMode, onManualComplete]);

  // Reset inputs when problem resets
  useEffect(() => {
    if (!carried) {
      setCarryInput('');
      setResultInput('');
    }
  }, [carried]);

  return (
    <div style={{ 
      fontFamily: "'Outfit', sans-serif", 
      fontSize: '4rem', 
      display: 'inline-flex', 
      flexDirection: 'column', 
      alignItems: 'flex-end',
      background: 'var(--bg-color)',
      padding: '2rem 4rem',
      borderRadius: '16px',
      boxShadow: 'inset 0 2px 4px 0 rgba(0, 0, 0, 0.06)',
      position: 'relative',
      lineHeight: 1.2
    }}>
      {/* Carry over indicator */}
      <div style={{ 
        position: 'absolute', 
        top: '1rem', 
        left: '3rem', 
        height: '3rem',
        display: 'flex',
        alignItems: 'center'
      }}>
        {!isManualMode ? (
          carried && (
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.5, color: 'var(--secondary-accent)' }}
              animate={{ opacity: 1, y: 0, scale: 1, color: 'var(--success)' }}
              transition={{ type: 'spring', bounce: 0.5 }}
              style={{ fontSize: '2rem', fontWeight: '800' }}
            >
              1
            </motion.div>
          )
        ) : (
          <input 
            type="text" 
            maxLength={1}
            value={carryInput}
            onChange={(e) => setCarryInput(e.target.value)}
            disabled={!carried}
            placeholder={carried ? "?" : ""}
            style={{
              width: '40px',
              height: '40px',
              fontSize: '2rem',
              textAlign: 'center',
              background: 'transparent',
              border: carried ? (carryInput === '1' ? '2px solid var(--success)' : '2px dashed var(--warning)') : 'none',
              color: 'var(--success)',
              fontWeight: '800',
              outline: 'none',
              borderRadius: '4px'
            }}
          />
        )}
      </div>

      <div style={{ display: 'flex', gap: '1.5rem', letterSpacing: '0.5rem', color: carried && !isManualMode ? 'rgba(255,255,255,0.5)' : 'var(--text-primary)', transition: 'color 0.5s' }}>
        <span>2</span>
        <span style={{ color: carried && !isManualMode ? 'rgba(255,255,255,0.5)' : 'var(--secondary-accent)' }}>8</span>
      </div>
      <div style={{ display: 'flex', gap: '1.5rem', letterSpacing: '0.5rem', borderBottom: '4px solid var(--text-primary)', paddingBottom: '0.5rem', marginBottom: '1rem', color: carried && !isManualMode ? 'rgba(255,255,255,0.5)' : 'var(--text-primary)', transition: 'color 0.5s' }}>
        <span style={{ marginRight: '1rem', fontSize: '3rem', alignSelf: 'center' }}>+</span>
        <span>1</span>
        <span style={{ color: carried && !isManualMode ? 'rgba(255,255,255,0.5)' : 'var(--secondary-accent)' }}>9</span>
      </div>
      
      {/* Result */}
      <div style={{ display: 'flex', gap: '1.5rem', letterSpacing: '0.5rem', minHeight: '4rem' }}>
        {!isManualMode ? (
          <>
            <motion.span 
              initial={{ opacity: 0 }} 
              animate={{ opacity: carried ? 1 : 0 }}
              style={{ color: 'var(--primary-accent)' }}
            >
              4
            </motion.span>
            <motion.span 
              initial={{ opacity: 0 }} 
              animate={{ opacity: carried ? 1 : 0 }}
              style={{ color: 'var(--secondary-accent)' }}
            >
              7
            </motion.span>
          </>
        ) : (
          <input 
            type="text" 
            maxLength={2}
            value={resultInput}
            onChange={(e) => setResultInput(e.target.value)}
            disabled={!carried}
            placeholder={carried ? "??" : ""}
            style={{
              width: '100px',
              height: '60px',
              fontSize: '4rem',
              textAlign: 'center',
              background: 'transparent',
              border: carried ? (resultInput === '47' ? '2px solid var(--success)' : '2px dashed var(--warning)') : 'none',
              color: 'var(--primary-accent)',
              fontWeight: '800',
              outline: 'none',
              borderRadius: '8px',
              letterSpacing: '0.5rem'
            }}
          />
        )}
      </div>
      
      {isManualMode && carried && (carryInput !== '1' || resultInput !== '47') && (
        <div style={{ position: 'absolute', bottom: '-3.5rem', right: 0, fontSize: '1rem', color: 'var(--warning)', width: '400px', textAlign: 'right' }}>
           올바른 숫자를 텍스트 박스에 입력하여 수식을 완성하세요.
        </div>
      )}
      {isManualMode && carried && carryInput === '1' && resultInput === '47' && (
        <div style={{ position: 'absolute', bottom: '-3.5rem', right: 0, fontSize: '1rem', color: 'var(--success)', width: '400px', textAlign: 'right' }}>
           ✨ 완벽합니다! 수학적 원리를 스스로 형식화했습니다.
        </div>
      )}
    </div>
  );
};
