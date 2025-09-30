import { useState } from 'react';
import { LoginPage } from './components/LoginPage';
import { ClaimNFTPage } from './components/ClaimNFTPage';
import { NFTDetailPage } from './components/NFTDetailPage';
import { ProfileModal } from './components/ProfileModal';
import { Toaster } from './components/ui/sonner';

type Page = 'login' | 'claim' | 'detail';

interface User {
  email: string;
  name: string;
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('login');
  const [user, setUser] = useState<User | null>(null);
  const [selectedNFT, setSelectedNFT] = useState<any>(null);
  const [claimedNFTs, setClaimedNFTs] = useState<any[]>([]);
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);

  const handleLogin = (userData: User) => {
    setUser(userData);
    setCurrentPage('claim');
  };

  const handleOpenProfile = () => {
    setIsProfileModalOpen(true);
  };

  const handleCloseProfile = () => {
    setIsProfileModalOpen(false);
  };

  const handleDisconnect = () => {
    setUser(null);
    setClaimedNFTs([]);
    setCurrentPage('login');
  };

  const handleSelectNFT = (nft: any) => {
    setSelectedNFT(nft);
    setCurrentPage('detail');
  };

  const handleClaimNFT = (nft: any, code?: string) => {
    // Add timestamp and additional metadata
    const claimedNFT = {
      ...nft,
      claimedAt: new Date().toISOString(),
      tokenId: Math.floor(Math.random() * 9999) + 1,
      code: code || null
    };
    
    setClaimedNFTs(prev => [...prev, claimedNFT]);
    setCurrentPage('claim');
    
    // Show success message would be handled by toast in real app
  };

  const handleBackToClaim = () => {
    setCurrentPage('claim');
    setSelectedNFT(null);
  };

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'login':
        return <LoginPage onLogin={handleLogin} />;
      
      case 'claim':
        return (
          <ClaimNFTPage 
            user={user}
            onSelectNFT={handleSelectNFT}
            onOpenProfile={handleOpenProfile}
          />
        );
      
      case 'detail':
        return selectedNFT ? (
          <NFTDetailPage 
            nft={selectedNFT}
            onBack={handleBackToClaim}
            onClaim={handleClaimNFT}
          />
        ) : null;
      
      default:
        return <LoginPage onLogin={handleLogin} />;
    }
  };

  return (
    <div className="min-h-screen">
      {renderCurrentPage()}
      <ProfileModal
        user={user}
        claimedNFTs={claimedNFTs}
        isOpen={isProfileModalOpen}
        onClose={handleCloseProfile}
        onDisconnect={handleDisconnect}
      />
      <Toaster />
    </div>
  );
}