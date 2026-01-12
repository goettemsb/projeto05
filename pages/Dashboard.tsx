import React, { useState } from 'react';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import StatsGrid from '../components/features/analytics/StatsGrid';
import RecentQuotes from '../components/features/cost/RecentQuotes';
import ChartsSection from '../components/charts/ChartsSection';
import UploadCard from '../components/features/upload/UploadCard';

const Dashboard: React.FC = () => {
  const [file, setFile] = useState<File | null>(null);
  const [activeTab, setActiveTab] = useState('dashboard');

  const handleFileUpload = (uploadedFile: File) => {
    setFile(uploadedFile);
    setActiveTab('processing');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-6">
          <StatsGrid onFileUpload={handleFileUpload} />
          <RecentQuotes />
          <ChartsSection />
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Dashboard;