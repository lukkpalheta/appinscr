import React, { useState, useCallback } from 'react';
import { Step, UserData, ReceiptData } from './types';
import EmailStep from './components/steps/EmailStep';
import PersonalInfoStep from './components/steps/PersonalInfoStep';
import PaymentStep from './components/steps/PaymentStep';
import ConfirmationStep from './components/steps/ConfirmationStep';
import StepIndicator from './components/StepIndicator';
import { STEPS } from './constants';

const App: React.FC = () => {
  const [currentStep, setCurrentStep] = useState<Step>(Step.Email);
  const [userData, setUserData] = useState<UserData>({
    email: '',
    fullName: '',
    age: '',
    dob: '',
  });
  const [receiptData, setReceiptData] = useState<ReceiptData | null>(null);

  const updateUserData = useCallback((data: Partial<UserData>) => {
    setUserData(prev => ({ ...prev, ...data }));
  }, []);

  const handleNext = useCallback(() => {
    if (currentStep < Step.Confirmation) {
      setCurrentStep(prev => prev + 1);
    }
  }, [currentStep]);

  const handleBack = useCallback(() => {
    if (currentStep > Step.Email) {
      setCurrentStep(prev => prev - 1);
    }
  }, [currentStep]);
  
  const handleReset = useCallback(() => {
    setUserData({ email: '', fullName: '', age: '', dob: '' });
    setReceiptData(null);
    setCurrentStep(Step.Email);
  }, []);

  const handlePaymentSuccess = useCallback((data: ReceiptData) => {
    setReceiptData(data);
    setCurrentStep(Step.Confirmation);
  }, []);

  const renderStep = () => {
    switch (currentStep) {
      case Step.Email:
        return <EmailStep onNext={handleNext} updateUserData={updateUserData} initialEmail={userData.email} />;
      case Step.PersonalInfo:
        return <PersonalInfoStep onNext={handleNext} onBack={handleBack} updateUserData={updateUserData} initialData={userData} />;
      case Step.Payment:
        return <PaymentStep onPaymentSuccess={handlePaymentSuccess} onBack={handleBack} />;
      case Step.Confirmation:
        return receiptData ? <ConfirmationStep onReset={handleReset} userData={userData} receiptData={receiptData}/> : null;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 selection:bg-blue-200">
      <div className="w-full max-w-2xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-3xl font-bold text-slate-800">Processo de Inscrição</h1>
          <p className="text-slate-500 mt-2">Siga as etapas abaixo para completar sua inscrição.</p>
        </header>

        <main>
          <StepIndicator steps={STEPS} currentStep={currentStep} />
          <div className="mt-8">
            {renderStep()}
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;