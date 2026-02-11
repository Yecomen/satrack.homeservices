import React, { useEffect, useState } from 'react';
import { Layout } from './components/Layout';
import { LandingScreen } from './screens/LandingScreen';
import { QuizScreen } from './screens/QuizScreen';
import { ResultsScreen } from './screens/ResultsScreen';
import { AuditUploadScreen } from './screens/AuditUploadScreen';
import { ThankYouScreen } from './screens/ThankYouScreen';
import { AppState, Language, QuestionId, QuizResult } from './types';
import { getCid } from './utils/cid';
import { trackEvent, submitQuiz } from './utils/analytics';
import { calculateResult } from './utils/scoring';
import { generateAndDownloadReport } from './utils/pdfGenerator';
export function App() {
  const [state, setState] = useState<AppState>({
    currentScreen: 'landing',
    language: 'es',
    answers: {} as Record<QuestionId, string>,
    cid: 'unknown'
  });
  const [result, setResult] = useState<QuizResult | null>(null);
  useEffect(() => {
    const cid = getCid();
    setState((prev) => ({
      ...prev,
      cid
    }));
    trackEvent('page_view', {
      screen: 'landing'
    });
  }, []);
  const setLanguage = (lang: Language) => {
    setState((prev) => ({
      ...prev,
      language: lang
    }));
    trackEvent('change_language', {
      language: lang
    });
  };
  const handleStartQuiz = () => {
    setState((prev) => ({
      ...prev,
      currentScreen: 'quiz'
    }));
    trackEvent('start_quiz');
  };
  const handleQuizComplete = (answers: Record<QuestionId, string>) => {
    const quizResult = calculateResult(answers);
    setResult(quizResult);
    setState((prev) => ({
      ...prev,
      answers,
      currentScreen: 'results'
    }));
    submitQuiz(
      {
        ...state,
        answers
      },
      quizResult
    );
    trackEvent('complete_quiz', {
      score: quizResult.score,
      profile: quizResult.profile
    });
  };
  const handleDownload = () => {
    trackEvent('download_report');
    if (result) {
      generateAndDownloadReport({
        result,
        answers: state.answers,
        language: state.language,
        cid: state.cid
      });
    }
  };
  const handleAuditClick = () => {
    setState((prev) => ({
      ...prev,
      currentScreen: 'audit'
    }));
    trackEvent('click_audit');
  };
  const handleAuditSubmit = (auditData: any) => {
    setState((prev) => ({
      ...prev,
      auditData,
      currentScreen: 'thankyou'
    }));
    trackEvent('submit_audit', {
      hasFile: !!auditData.file
    });
  };
  return (
    <Layout
      language={state.language}
      setLanguage={setLanguage}
      showLanguageToggle={
      state.currentScreen === 'landing' || state.currentScreen === 'results'
      }>

      {state.currentScreen === 'landing' &&
      <LandingScreen onStart={handleStartQuiz} language={state.language} />
      }

      {state.currentScreen === 'quiz' &&
      <QuizScreen onComplete={handleQuizComplete} language={state.language} />
      }

      {state.currentScreen === 'results' && result &&
      <ResultsScreen
        result={result}
        language={state.language}
        onDownload={handleDownload}
        onAuditClick={handleAuditClick} />

      }

      {state.currentScreen === 'audit' &&
      <AuditUploadScreen
        onSubmit={handleAuditSubmit}
        onBack={() =>
        setState((prev) => ({
          ...prev,
          currentScreen: 'results'
        }))
        }
        language={state.language} />

      }

      {state.currentScreen === 'thankyou' &&
      <ThankYouScreen
        hasAudit={!!state.auditData}
        language={state.language} />

      }
    </Layout>);

}