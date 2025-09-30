import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { User, Gift, Key, CreditCard } from 'lucide-react';

interface ClaimNFTPageProps {
  user: { email: string; name: string } | null;
  onSelectNFT: (nft: any) => void;
  onOpenProfile: () => void;
}

export function ClaimNFTPage({ user, onSelectNFT, onOpenProfile }: ClaimNFTPageProps) {
  const nftOptions = [
    {
      id: 'free',
      title: 'Claim Free NFT',
      description: 'Get your first NFT for free! Limited time offer for new users.',
      price: 'FREE',
      type: 'free',
      icon: Gift,
      gradient: 'from-green-500 to-emerald-500',
      available: 250,
      image: 'https://images.unsplash.com/photo-1576956069908-be6a21a778b4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWdpdGFsJTIwYXJ0JTIwTkZUJTIwY3J5cHRvJTIwY29sbGVjdGlibGV8ZW58MXx8fHwxNzU4OTcwNDMyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    },
    {
      id: 'code',
      title: 'Claim with Code',
      description: 'Have a special code? Redeem it here to claim exclusive NFTs.',
      price: 'CODE REQUIRED',
      type: 'code',
      icon: Key,
      gradient: 'from-blue-500 to-cyan-500',
      available: 100,
      image: 'https://images.unsplash.com/photo-1657627157615-370fcbd7f6a1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2xvcmZ1bCUyMGFic3RyYWN0JTIwZGlnaXRhbCUyMGFydHxlbnwxfHx8fDE3NTg5MDQwNTR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    },
    {
      id: 'premium',
      title: 'Premium NFT Collection',
      description: 'Exclusive premium NFTs with special utilities and benefits.',
      price: '0.05 ETH',
      type: 'paid',
      icon: CreditCard,
      gradient: 'from-purple-500 to-pink-500',
      available: 50,
      image: 'https://images.unsplash.com/photo-1653089116335-137ea51598a9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcGFjZSUyMGdhbGF4eSUyMGRpZ2l0YWwlMjBhcnR8ZW58MXx8fHwxNzU4OTcwNDMzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border p-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center">
              <span className="text-white font-bold">NFT</span>
            </div>
            <span className="font-bold text-xl">NFT Claim</span>
          </div>

          {/* Profile */}
          <div className="flex items-center space-x-4">
            <span className="text-sm text-muted-foreground">Welcome, {user?.name}</span>
            <Button 
              variant="outline" 
              size="sm"
              onClick={onOpenProfile}
              className="flex items-center space-x-2"
            >
              <User className="w-4 h-4" />
              <span>Profile</span>
            </Button>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="max-w-7xl mx-auto p-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">Claim Your NFT</h1>
          <p className="text-xl text-muted-foreground">Choose from our exclusive collection</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {nftOptions.map((option) => {
            const IconComponent = option.icon;
            
            return (
              <Card 
                key={option.id} 
                className="relative overflow-hidden hover:shadow-xl transition-all duration-300 cursor-pointer group"
                onClick={() => onSelectNFT(option)}
              >
                {/* Background gradient */}
                <div className={`absolute inset-0 bg-gradient-to-br ${option.gradient} opacity-5 group-hover:opacity-10 transition-opacity`} />
                
                {/* NFT Image */}
                <div className="relative h-64 overflow-hidden">
                  <img 
                    src={option.image}
                    alt={option.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-4 right-4">
                    <Badge variant="secondary" className="bg-white/90 text-black">
                      {option.available} left
                    </Badge>
                  </div>
                </div>

                <CardHeader className="relative">
                  <div className="flex items-center space-x-3">

                    <div>
                      <CardTitle>{option.title}</CardTitle>
                      <CardDescription className="mt-1">{option.description}</CardDescription>
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="relative">
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-2xl font-bold">{option.price}</span>
                    <Badge 
                      variant={option.type === 'free' ? 'default' : option.type === 'code' ? 'secondary' : 'destructive'}
                    >
                      {option.type.toUpperCase()}
                    </Badge>
                  </div>
                  
                  <Button 
                    className="w-full group-hover:shadow-lg transition-all"
                    variant={option.type === 'free' ? 'default' : 'outline'}
                  >
                    {option.type === 'free' ? 'Claim Now' : 
                     option.type === 'code' ? 'Enter Code' : 'Purchase'}
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Additional info */}
        <div className="mt-16 text-center">
          <p className="text-muted-foreground">
            All NFTs are minted on the <span className="font-semibold text-blue-500">Base</span> blockchain
          </p>
        </div>
      </main>
    </div>
  );
}