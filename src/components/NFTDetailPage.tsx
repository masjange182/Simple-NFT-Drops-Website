import { useState } from 'react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { ArrowLeft, ExternalLink, Shield, Clock, Users } from 'lucide-react';

interface NFTDetailPageProps {
  nft: any;
  onBack: () => void;
  onClaim: (nft: any, code?: string) => void;
}

export function NFTDetailPage({ nft, onBack, onClaim }: NFTDetailPageProps) {
  const [code, setCode] = useState('');
  const [loading, setLoading] = useState(false);

  const handleClaim = async () => {
    setLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    onClaim(nft, code);
    setLoading(false);
  };

  const nftDetails = {
    name: `${nft.title} #${Math.floor(Math.random() * 9999) + 1}`,
    collection: 'Premium Collection',
    creator: 'NFT Studio',
    description: 'This unique digital artwork represents the perfect blend of technology and creativity. Each piece is carefully crafted with attention to detail and artistic vision.',
    properties: [
      { trait: 'Background', value: 'Cosmic', rarity: '15%' },
      { trait: 'Style', value: 'Abstract', rarity: '25%' },
      { trait: 'Color Scheme', value: 'Vibrant', rarity: '30%' },
      { trait: 'Effect', value: 'Glow', rarity: '10%' }
    ],
    blockchain: 'Base',
    contractAddress: '0x1234...5678',
    tokenStandard: 'ERC-721'
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border p-4">
        <div className="max-w-7xl mx-auto">
          <Button 
            variant="ghost" 
            onClick={onBack}
            className="flex items-center space-x-2"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Claim</span>
          </Button>
        </div>
      </header>

      {/* Main content */}
      <main className="max-w-7xl mx-auto p-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left side - NFT Image */}
          <div className="space-y-6">
            <div className="aspect-square relative overflow-hidden rounded-xl">
              <img 
                src={nft.image}
                alt={nftDetails.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-4 left-4">
                <Badge variant="secondary" className="bg-white/90 text-black">
                  {nft.available} available
                </Badge>
              </div>
            </div>

            {/* NFT Properties */}
            <Card>
              <CardHeader>
                <CardTitle>Properties</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-3">
                  {nftDetails.properties.map((prop, index) => (
                    <div 
                      key={index}
                      className="bg-muted/50 rounded-lg p-3 text-center"
                    >
                      <div className="text-sm text-muted-foreground">{prop.trait}</div>
                      <div className="font-semibold">{prop.value}</div>
                      <div className="text-xs text-blue-500">{prop.rarity}</div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right side - NFT Details */}
          <div className="space-y-6">
            <div>
              <p className="text-sm text-muted-foreground mb-2">{nftDetails.collection}</p>
              <h1 className="text-4xl font-bold mb-4">{nftDetails.name}</h1>
              <p className="text-muted-foreground mb-6">{nftDetails.description}</p>
              
              <div className="flex items-center space-x-4 mb-6">
                <div className="flex items-center space-x-2">
                  <Users className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm">Created by {nftDetails.creator}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Shield className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm">{nftDetails.blockchain}</span>
                </div>
              </div>
            </div>

            {/* Price and Action */}
            <Card>
              <CardHeader>
                <div className="flex justify-between items-center">
                  <div>
                    <CardTitle>Price</CardTitle>
                    <CardDescription>Current price</CardDescription>
                  </div>
                  <div className="text-right">
                    <div className="text-3xl font-bold">{nft.price}</div>
                    {nft.type === 'paid' && (
                      <div className="text-sm text-muted-foreground">≈ $125.50</div>
                    )}
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {nft.type === 'code' && (
                  <div className="space-y-2">
                    <Label htmlFor="code">Redeem Code</Label>
                    <Input 
                      id="code"
                      placeholder="Enter your code"
                      value={code}
                      onChange={(e) => setCode(e.target.value)}
                    />
                  </div>
                )}

                <Button 
                  onClick={handleClaim}
                  className="w-full"
                  disabled={loading || (nft.type === 'code' && !code)}
                >
                  {loading ? (
                    <div className="flex items-center space-x-2">
                      <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                      <span>Processing...</span>
                    </div>
                  ) : (
                    <>
                      {nft.type === 'free' ? 'Claim for Free' : 
                       nft.type === 'code' ? 'Redeem Code' : 'Purchase NFT'}
                    </>
                  )}
                </Button>

                {nft.type === 'paid' && (
                  <p className="text-xs text-muted-foreground text-center">
                    By purchasing, you agree to our terms and conditions
                  </p>
                )}
              </CardContent>
            </Card>

            {/* Additional Details */}
            <Card>
              <CardHeader>
                <CardTitle>Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Contract Address</span>
                  <div className="flex items-center space-x-2">
                    <span className="font-mono text-sm">{nftDetails.contractAddress}</span>
                    <ExternalLink className="w-4 h-4 text-muted-foreground" />
                  </div>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Token Standard</span>
                  <span>{nftDetails.tokenStandard}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Blockchain</span>
                  <span>{nftDetails.blockchain}</span>
                </div>
              </CardContent>
            </Card>

            {/* Activity */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Clock className="w-5 h-5" />
                  <span>Recent Activity</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span>Collection created</span>
                    <span className="text-muted-foreground">2 days ago</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Listed for claim</span>
                    <span className="text-muted-foreground">1 day ago</span>
                  </div>
                  <div className="flex justify-between">
                    <span>First claim</span>
                    <span className="text-muted-foreground">12 hours ago</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}