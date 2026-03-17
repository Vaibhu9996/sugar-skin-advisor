'use client';

import { useState, useCallback } from 'react';
import type {
  SkinType, SkinConcern, LifestyleSelection, PreferenceSelection,
  UserProfile, RoutineResult,
} from '@/data/types';
import { getRoutine } from '@/lib/routineEngine';
import Header from '@/components/Header';
import StepIndicator from '@/components/StepIndicator';
import SkinTypePicker from '@/components/SkinTypePicker';
import ConcernPicker from '@/components/ConcernPicker';
import LifestylePicker from '@/components/LifestylePicker';
import PreferencePicker from '@/components/PreferencePicker';
import RoutineResults from '@/components/RoutineResults';
import Button from '@/components/Button';

type Step = 1 | 2 | 3 | 4 | 'results';

const INITIAL_PROFILE: UserProfile = {
  skinType: null,
  concerns: [],
  lifestyle: { climate: null, routine: null, sunExposure: null },
  preferences: { coverage: null, finish: null, budget: null },
};

export default function Home() {
  const [step, setStep] = useState<Step>(1);
  const [profile, setProfile] = useState<UserProfile>(INITIAL_PROFILE);
  const [result, setResult] = useState<RoutineResult | null>(null);

  const handleSkinType = useCallback((skinType: SkinType) => {
    setProfile((prev) => ({ ...prev, skinType }));
    setTimeout(() => setStep(2), 300);
  }, []);

  const handleToggleConcern = useCallback((concern: SkinConcern) => {
    setProfile((prev) => {
      const concerns = prev.concerns.includes(concern)
        ? prev.concerns.filter((c) => c !== concern)
        : prev.concerns.length < 3
          ? [...prev.concerns, concern]
          : prev.concerns;
      return { ...prev, concerns };
    });
  }, []);

  const handleConfirmConcerns = useCallback(() => {
    setTimeout(() => setStep(3), 300);
  }, []);

  const handleLifestyleUpdate = useCallback((field: keyof LifestyleSelection, value: string) => {
    setProfile((prev) => ({
      ...prev,
      lifestyle: { ...prev.lifestyle, [field]: value },
    }));
  }, []);

  const handleConfirmLifestyle = useCallback(() => {
    setTimeout(() => setStep(4), 300);
  }, []);

  const handlePreferenceUpdate = useCallback((field: keyof PreferenceSelection, value: string) => {
    setProfile((prev) => ({
      ...prev,
      preferences: { ...prev.preferences, [field]: value },
    }));
  }, []);

  const handleConfirmPreferences = useCallback(() => {
    setProfile((prev) => {
      const routine = getRoutine(prev);
      setResult(routine);
      return prev;
    });
    setTimeout(() => setStep('results'), 300);
  }, []);

  const handleStartOver = useCallback(() => {
    setStep(1);
    setProfile(INITIAL_PROFILE);
    setResult(null);
  }, []);

  const handleBack = useCallback(() => {
    if (step === 2) setStep(1);
    else if (step === 3) setStep(2);
    else if (step === 4) setStep(3);
    else if (step === 'results') setStep(4);
  }, [step]);

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-lg mx-auto px-4 pb-32">
        <Header />

        {step !== 'results' && (
          <div className="mb-8">
            <StepIndicator currentStep={typeof step === 'number' ? step : 4} totalSteps={4} />
          </div>
        )}

        {step !== 1 && step !== 'results' && (
          <button
            type="button"
            onClick={handleBack}
            className="text-xs text-gray-400 hover:text-gray-600 mb-4 flex items-center gap-1 cursor-pointer"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="15 18 9 12 15 6" />
            </svg>
            Back
          </button>
        )}

        {step === 1 && (
          <SkinTypePicker selected={profile.skinType} onSelect={handleSkinType} />
        )}
        {step === 2 && (
          <ConcernPicker
            selected={profile.concerns}
            onToggle={handleToggleConcern}
            onConfirm={handleConfirmConcerns}
          />
        )}
        {step === 3 && (
          <LifestylePicker
            selection={profile.lifestyle}
            onUpdate={handleLifestyleUpdate}
            onConfirm={handleConfirmLifestyle}
          />
        )}
        {step === 4 && (
          <PreferencePicker
            selection={profile.preferences}
            onUpdate={handlePreferenceUpdate}
            onConfirm={handleConfirmPreferences}
          />
        )}
        {step === 'results' && result && (
          <RoutineResults result={result} onStartOver={handleStartOver} />
        )}
      </div>
    </div>
  );
}
