// src/pages/client/CustomizeCake.jsx
import React, { useState } from 'react';
import Header from '../../components/public/Header';
import Footer from '../../components/public/Footer';
import CustomizeStep1 from './CustomizeStep1';
import CustomizeStep2 from './CustomizeStep2';

export default function CustomizeCake() {
  const [step, setStep] = useState(1);

  const nextStep = () => setStep((s) => s + 1);
  const prevStep = () => setStep((s) => s - 1);

  return (
    <div className="min-h-screen flex flex-col bg-white text-gray-700">
      <Header />

      <main className="flex-grow container mx-auto px-4 md:px-8 py-12">
        <h1 className="text-4xl font-bold text-center text-rose-300 mb-6">
          Personaliza tu pastel
        </h1>

        {step === 1 && <CustomizeStep1 onNext={nextStep} />}
        {step === 2 && <CustomizeStep2 onPrev={prevStep} />}
      </main>

      <Footer />
    </div>
  );
}
