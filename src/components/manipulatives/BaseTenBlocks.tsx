import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useDraggable, useDroppable } from '@dnd-kit/core';

interface Props {
  onesCount: number;
  tensCount: number;
  onCarryOver: () => void;
  carried: boolean;
  isManualMode: boolean;
}

export const BaseTenBlocks: React.FC<Props> = ({ onesCount, tensCount, onCarryOver, carried, isManualMode }) => {
  const [selectedOnes, setSelectedOnes] = useState<number[]>([]);

  useEffect(() => {
    if (onesCount === 17 || carried) {
      setSelectedOnes([]);
    }
  }, [onesCount, carried]);

  const handleOneClick = (index: number) => {
    if (!isManualMode || carried) return;
    
    if (selectedOnes.includes(index)) {
      setSelectedOnes(prev => prev.filter(i => i !== index));
    } else {
      if (selectedOnes.length < 10) {
        setSelectedOnes(prev => [...prev, index]);
      }
    }
  };

  const { isOver, setNodeRef: setDroppableRef } = useDroppable({
    id: 'tens-area',
  });

  const { attributes, listeners, setNodeRef: setDraggableRef, transform } = useDraggable({
    id: 'grouped-ones',
    disabled: selectedOnes.length < 10,
  });

  const draggableStyle = transform ? {
    transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
    zIndex: 999,
  } : undefined;

  return (
    <div style={{ display: 'flex', gap: '2rem', height: '100%' }}>
      {/* Tens Area */}
      <div 
        ref={setDroppableRef}
        style={{ 
          flex: 1, 
          borderRight: '1px solid var(--surface-border)', 
          paddingRight: '1rem',
          background: isOver ? 'rgba(99, 102, 241, 0.1)' : 'transparent',
          border: isOver ? '2px dashed var(--primary-accent)' : '2px dashed transparent',
          borderRadius: '8px',
          transition: 'all 0.2s',
          minHeight: '200px'
        }}
      >
        <h5 style={{ textAlign: 'center', marginBottom: '1rem', color: 'var(--text-secondary)' }}>십 모형 (Tens)</h5>
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          <AnimatePresence>
            {Array.from({ length: tensCount }).map((_, i) => (
              <motion.div
                key={`ten-${i}`}
                initial={i === tensCount - 1 && carried ? { scale: 0, opacity: 0, y: -50 } : false}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                style={{ 
                  width: '24px', 
                  height: '120px', 
                  background: 'linear-gradient(to bottom, var(--primary-accent), var(--primary-accent-hover))', 
                  borderRadius: '4px',
                  boxShadow: 'inset -2px -2px 4px rgba(0,0,0,0.2), inset 2px 2px 4px rgba(255,255,255,0.2), 2px 2px 5px rgba(0,0,0,0.3)',
                  display: 'flex',
                  flexDirection: 'column'
                }}
              >
                {Array.from({ length: 9 }).map((_, j) => (
                  <div key={`ten-line-${j}`} style={{ borderBottom: '1px solid rgba(255,255,255,0.3)', flex: 1 }} />
                ))}
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
        {isManualMode && !carried && selectedOnes.length === 10 && (
           <p style={{ textAlign: 'center', marginTop: '1rem', color: 'var(--primary-accent)', fontSize: '0.85rem', fontWeight: 'bold' }}>
             이곳으로 묶음을 드래그 하세요
           </p>
        )}
      </div>

      {/* Ones Area */}
      <div style={{ flex: 1 }}>
        <h5 style={{ textAlign: 'center', marginBottom: '1rem', color: 'var(--text-secondary)' }}>
          일 모형 (Ones)
          {isManualMode && !carried && <span style={{display: 'block', fontSize: '0.8rem', color: selectedOnes.length === 10 ? 'var(--success)' : 'var(--warning)', marginTop: '0.2rem'}}>선택됨: {selectedOnes.length}/10</span>}
        </h5>
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', alignContent: 'flex-start' }}>
          <AnimatePresence>
            {Array.from({ length: onesCount }).map((_, i) => {
              const isSelected = selectedOnes.includes(i);
              
              // Hide the individual ones if they are part of the completed group (they will be rendered in the draggable container)
              if (isSelected && selectedOnes.length === 10) {
                 return null; 
              }

              return (
                <motion.div
                  key={`one-${carried ? i + 10 : i}`}
                  exit={(i < 10 && !isManualMode) ? { scale: 0, opacity: 0, x: -50, y: -50 } : undefined}
                  onClick={() => handleOneClick(i)}
                  style={{ 
                    width: '24px', 
                    height: '24px', 
                    background: 'linear-gradient(to bottom right, var(--secondary-accent), #be185d)', 
                    borderRadius: '4px',
                    boxShadow: isSelected ? '0 0 0 3px var(--warning)' : 'inset -2px -2px 4px rgba(0,0,0,0.2), inset 2px 2px 4px rgba(255,255,255,0.2), 2px 2px 5px rgba(0,0,0,0.3)',
                    cursor: (isManualMode && !carried) ? 'pointer' : 'default',
                  }}
                  whileHover={isManualMode && !carried ? { scale: 1.1 } : {}}
                  whileTap={isManualMode && !carried ? { scale: 0.9 } : {}}
                />
              );
            })}

            {/* Draggable Group in Manual Mode */}
            {isManualMode && selectedOnes.length === 10 && !carried && (
              <div 
                ref={setDraggableRef} 
                {...listeners} 
                {...attributes} 
                style={{
                  ...draggableStyle,
                  display: 'flex',
                  flexWrap: 'wrap',
                  width: '60px',
                  gap: '4px',
                  padding: '6px',
                  background: 'rgba(245, 158, 11, 0.2)',
                  border: '2px dashed var(--warning)',
                  borderRadius: '8px',
                  cursor: 'grab',
                  boxShadow: '0 8px 16px rgba(0,0,0,0.2)'
                }}
              >
                 {Array.from({ length: 10 }).map((_, j) => (
                    <div key={`grouped-${j}`} style={{ 
                      width: '20px', 
                      height: '20px', 
                      background: 'linear-gradient(to bottom right, var(--secondary-accent), #be185d)', 
                      borderRadius: '4px',
                      boxShadow: 'inset -1px -1px 2px rgba(0,0,0,0.2), inset 1px 1px 2px rgba(255,255,255,0.2)'
                    }} />
                 ))}
              </div>
            )}
          </AnimatePresence>
        </div>
        
        {!isManualMode && onesCount >= 10 && !carried && (
          <div style={{ marginTop: '2.5rem', textAlign: 'center' }}>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn"
              onClick={onCarryOver}
              style={{ background: 'var(--success)', color: 'white', boxShadow: '0 4px 14px 0 rgba(16, 185, 129, 0.39)' }}
            >
              일 모형 10개 묶기 (받아올림) →
            </motion.button>
          </div>
        )}

        {carried && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            style={{ marginTop: '2.5rem', textAlign: 'center', color: 'var(--success)', fontWeight: 'bold' }}
          >
            ✓ 10개가 십 모형 1개로 받아올림 되었습니다.
          </motion.div>
        )}
      </div>
    </div>
  );
};
