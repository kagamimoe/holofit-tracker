import React, { useState, useEffect } from 'react';
import { AuroraLayout } from './components/AuroraLayout';
import { HomeView } from './views/HomeView';
import { AddWorkoutView } from './views/AddWorkoutView';
import { MonthlyView } from './views/MonthlyView';
import { OnboardingView } from './views/OnboardingView';
import { ViewState, WorkoutRecord } from './types';

export default function App() {
  const [viewState, setViewState] = useState<ViewState>('HOME');
  const [workouts, setWorkouts] = useState<WorkoutRecord[]>([]);
  const [username, setUsername] = useState<string>('');
  const [dailyTarget, setDailyTarget] = useState<number>(60);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load from LocalStorage
  useEffect(() => {
    // Load Workouts
    const savedWorkouts = localStorage.getItem('holoFit_workouts');
    if (savedWorkouts) {
      try {
        setWorkouts(JSON.parse(savedWorkouts));
      } catch (e) {
        console.error("Failed to parse workouts", e);
      }
    }

    // Load User Settings
    const savedName = localStorage.getItem('holoFit_username');
    const savedTarget = localStorage.getItem('holoFit_dailyTarget');
    
    if (savedTarget) {
      setDailyTarget(parseInt(savedTarget));
    }

    if (savedName) {
      setUsername(savedName);
      setViewState('HOME');
    } else {
      setViewState('ONBOARDING');
    }

    setIsLoaded(true);
  }, []);

  // Save Workouts to LocalStorage
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem('holoFit_workouts', JSON.stringify(workouts));
    }
  }, [workouts, isLoaded]);

  const handleAddWorkout = (workoutData: Omit<WorkoutRecord, 'id' | 'timestamp'>) => {
    // Robust ID generation
    const generateId = () => {
      if (typeof crypto !== 'undefined' && crypto.randomUUID) {
        return crypto.randomUUID();
      }
      return Date.now().toString(36) + Math.random().toString(36).substr(2);
    };

    const newWorkout: WorkoutRecord = {
      ...workoutData,
      id: generateId(),
      timestamp: Date.now(),
    };
    setWorkouts(prev => [...prev, newWorkout]);
  };

  const handleOnboardingComplete = (name: string, target: number) => {
    setUsername(name);
    setDailyTarget(target);
    localStorage.setItem('holoFit_username', name);
    localStorage.setItem('holoFit_dailyTarget', target.toString());
    setViewState('HOME');
  };

  if (!isLoaded) return null; // Prevent flash of content

  return (
    <AuroraLayout>
      {/* Content Switcher */}
      <div className="flex-1 w-full relative z-20">
        
        {viewState === 'ONBOARDING' && (
           <OnboardingView onComplete={handleOnboardingComplete} />
        )}

        {viewState === 'HOME' && (
          <div className="animate-[fadeIn_0.5s_ease-out]">
            <HomeView 
              setViewState={setViewState} 
              workouts={workouts}
              username={username}
            />
          </div>
        )}
        
        {viewState === 'ADD' && (
           <div className="animate-[slideIn_0.3s_ease-out]">
            <AddWorkoutView setViewState={setViewState} onAddWorkout={handleAddWorkout} />
           </div>
        )}

        {viewState === 'CALENDAR' && (
           <div className="animate-[slideIn_0.3s_ease-out]">
            <MonthlyView setViewState={setViewState} workouts={workouts} dailyTarget={dailyTarget} />
           </div>
        )}
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }
        @keyframes slideIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </AuroraLayout>
  );
}