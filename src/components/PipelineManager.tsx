import React, { useState } from 'react';
import { BaseTenBlocks } from './manipulatives/BaseTenBlocks.tsx';
import { VerticalAddition } from './formalization/VerticalAddition.tsx';
import { DrillSection } from './mastery/DrillSection.tsx';
import { DndContext, MouseSensor, TouchSensor, useSensor, useSensors } from '@dnd-kit/core';
import type { DragEndEvent } from '@dnd-kit/core';

export const PipelineManager: React.FC = () => {
  const [mode, setMode] = useState<'learning' | 'mastery'>('learning');
  const [attemptCount, setAttemptCount] = useState(0);
  
  // Example scenario: 28 + 19
  const [onesCount, setOnesCount] = useState(17);
  const [tensCount, setTensCount] = useState(3);
  const [carried, setCarried] = useState(false);
  const [manualFormalizationDone, setManualFormalizationDone] = useState(false);

  // After 3 attempts, we switch to manual mode (비계 제거)
  const isManualMode = attemptCount >= 3;

  const sensors = useSensors(
    useSensor(MouseSensor, { activationConstraint: { distance: 5 } }),
    useSensor(TouchSensor, { activationConstraint: { delay: 250, tolerance: 5 } })
  );

  const handleCarryOver = () => {
    if (onesCount >= 10 && !carried) {
      setOnesCount(prev => prev - 10);
      setTensCount(prev => prev + 1);
      setCarried(true);
    }
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (active.id === 'grouped-ones' && over?.id === 'tens-area') {
      handleCarryOver();
    }
  };

  const handleNextProblem = () => {
    setAttemptCount(prev => prev + 1);
    setOnesCount(17);
    setTensCount(3);
    setCarried(false);
    setManualFormalizationDone(false);
  };

  const handleMasteryFail = () => {
    setMode('learning');
    setAttemptCount(0); // Reset to auto mode if they fail mastery
    setOnesCount(17);
    setTensCount(3);
    setCarried(false);
    setManualFormalizationDone(false);
    alert('반복적인 오류가 감지되었습니다. 1단계 구체물 조작(자동 모드)으로 돌아가 원리를 다시 확인해봅시다!');
  };

  const isLearningComplete = !isManualMode ? carried : (carried && manualFormalizationDone);

  return (
    <DndContext sensors={sensors} onDragEnd={handleDragEnd}>
      <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <div>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '0.25rem' }}>수와 연산: 받아올림이 있는 덧셈 (28 + 19)</h3>
            <p style={{ color: 'var(--text-secondary)' }}>
              {mode === 'learning' 
                ? (isManualMode ? '1단계 & 2단계 - 수동 조작 모드 (비계 제거)' : `1단계 & 2단계 - 자동 바인딩 (${attemptCount + 1}/3회차)`) 
                : '3단계: 숙달(Drill) - 오답 회귀 시스템'}
            </p>
          </div>
          <div>
            <button 
              className={`btn ${mode === 'learning' ? 'btn-primary' : ''}`}
              onClick={() => setMode('learning')}
              style={{ marginRight: '0.5rem', background: mode === 'learning' ? 'var(--primary-accent)' : 'var(--surface-color)', color: 'white' }}
            >
              학습 모드
            </button>
            <button 
              className={`btn ${mode === 'mastery' ? 'btn-primary' : ''}`}
              onClick={() => setMode('mastery')}
              style={{ background: mode === 'mastery' ? 'var(--secondary-accent)' : 'var(--surface-color)', color: 'white' }}
              disabled={mode === 'learning' && attemptCount < 3}
            >
              숙달 모드
            </button>
          </div>
        </div>

        <div style={{ flex: 1, display: 'flex', gap: '1.5rem' }}>
          {mode === 'learning' ? (
            <>
              {/* Step 1: Concrete Manipulation */}
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', background: 'var(--bg-color)', borderRadius: '12px', padding: '1.5rem', border: '1px solid var(--surface-border)' }}>
                <h4 style={{ marginBottom: '1rem', color: 'var(--success)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <span style={{ background: 'var(--success)', color: '#fff', width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '50%', fontSize: '0.8rem' }}>1</span>
                  구체적 조작 활동 {isManualMode && '(수동)'}
                </h4>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '1rem' }}>
                  {isManualMode 
                    ? '일 모형 10개를 직접 클릭하여 선택한 후, 묶인 모형을 십 모형 영역으로 드래그 앤 드롭 하세요.' 
                    : '일 모형 10개를 "묶기" 버튼으로 묶으면 십 모형 1개로 받아올림 됩니다.'}
                </p>
                <div style={{ flex: 1, border: '1px dashed var(--surface-border)', borderRadius: '8px', padding: '1rem' }}>
                  <BaseTenBlocks 
                    onesCount={onesCount} 
                    tensCount={tensCount} 
                    onCarryOver={handleCarryOver} 
                    carried={carried} 
                    isManualMode={isManualMode}
                  />
                </div>
              </div>

              {/* Step 2: Formalization */}
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', background: 'var(--bg-color)', borderRadius: '12px', padding: '1.5rem', border: '1px solid var(--surface-border)' }}>
                <h4 style={{ marginBottom: '1rem', color: 'var(--warning)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <span style={{ background: 'var(--warning)', color: '#fff', width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '50%', fontSize: '0.8rem' }}>2</span>
                  수학적 원리의 형식화 {isManualMode && '(수동)'}
                </h4>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '1rem' }}>
                  {isManualMode 
                    ? '드래그 앤 드롭 완료 후, 받아올림 숫자와 결과값을 직접 텍스트 박스에 입력하세요.' 
                    : '좌측의 조작 활동과 1:1로 매칭되는 세로셈 수식입니다. 실시간 동기화됩니다.'}
                </p>
                <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid rgba(245, 158, 11, 0.2)', borderRadius: '8px', background: 'rgba(245, 158, 11, 0.05)' }}>
                  <VerticalAddition 
                    carried={carried} 
                    isManualMode={isManualMode} 
                    onManualComplete={() => setManualFormalizationDone(true)}
                  />
                </div>
              </div>
            </>
          ) : (
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', background: 'var(--bg-color)', borderRadius: '12px', padding: '1.5rem', border: '1px solid var(--danger)' }}>
              <h4 style={{ marginBottom: '1rem', color: 'var(--danger)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                 <span style={{ background: 'var(--danger)', color: '#fff', width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '50%', fontSize: '0.8rem' }}>3</span>
                 숙달 (Mastery)
              </h4>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '1rem' }}>
                 원리를 파악한 후, 절차적 유창성을 습득하기 위한 드릴(Drill) 미션입니다. 오답이 반복되면 강제로 1단계로 회귀합니다.
              </p>
              <DrillSection onFail={handleMasteryFail} />
            </div>
          )}
        </div>

        {mode === 'learning' && (
          <div style={{ marginTop: '1.5rem', textAlign: 'center' }}>
            <button 
              className="btn btn-primary" 
              onClick={handleNextProblem}
              disabled={!isLearningComplete && !isManualMode}
              style={{ opacity: (!isLearningComplete && !isManualMode) ? 0.5 : 1 }}
            >
              {attemptCount >= 2 && isLearningComplete ? (isManualMode ? '완료' : '수동 조작 모드로 넘어가기') : '다시 반복하기 (초기화)'}
            </button>
            {attemptCount >= 3 && isLearningComplete && (
               <p style={{ color: 'var(--success)', marginTop: '0.5rem' }}>상단의 '숙달 모드' 탭을 클릭하여 3단계로 진입하세요.</p>
            )}
          </div>
        )}
      </div>
    </DndContext>
  );
};
