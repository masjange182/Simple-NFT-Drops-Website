import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { ExternalLink, Copy, Wallet, Trophy, LogOut, Activity, Settings } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

interface ProfileModalProps {
  user: { email: string; name: string } | null;
  claimedNFTs: any[];
  isOpen: boolean;
  onClose: () => void;
  onDisconnect: () => void;
}

export function ProfileModal({ user, claimedNFTs, isOpen, onClose, onDisconnect }: ProfileModalProps) {
  const [activeTab, setActiveTab] = useState('overview');
  
  const userWallet = {
    address: '0x742d35Cc6634C0532925a3b8D4C15B7C5f4c5c6e',
    chain: 'Base',
    balance: '0.128 ETH'
  };

  const copyAddress = () => {
    navigator.clipboard.writeText(userWallet.address);
    toast.success('Address copied to clipboard');
  };

  const handleDisconnect = () => {
    onDisconnect();
    onClose();
  };

  const stats = {
    totalNFTs: claimedNFTs.length,
    freeNFTs: claimedNFTs.filter(nft => nft.type === 'free').length,
    premiumNFTs: claimedNFTs.filter(nft => nft.type === 'paid').length,
    codeNFTs: claimedNFTs.filter(nft => nft.type === 'code').length
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent 
        hideCloseButton 
        className="max-w-7xl h-[85vh] max-h-[900px] p-0 gap-0 overflow-hidden"
      >
        <DialogHeader className="sr-only">
          <DialogTitle>Profile</DialogTitle>
          <DialogDescription>
            Manage your wallet and NFT collection
          </DialogDescription>
        </DialogHeader>
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="p-6 border-b border-border flex-shrink-0">
            <div className="flex items-center justify-end">

              <Button 
                variant="outline" 
                size="sm"
                onClick={handleDisconnect}
                className="flex items-center space-x-2 text-red-600 hover:text-red-700 hover:bg-red-50"
              >
                <LogOut className="w-4 h-4" />
                <span>Disconnect</span>
              </Button>
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-hidden">
            <Tabs value={activeTab} onValueChange={setActiveTab} className="h-full flex flex-col">
              <div className="px-6 pt-4 pb-2 border-b border-border/50 flex-shrink-0">
                <TabsList className="grid w-full grid-cols-3 max-w-md mx-auto rounded-xl p-1">
                  <TabsTrigger value="overview" className="flex items-center space-x-2 text-xs rounded-lg">
                    <Wallet className="w-4 h-4" />
                    <span className="hidden sm:inline">Overview</span>
                  </TabsTrigger>
                  <TabsTrigger value="collection" className="flex items-center space-x-2 text-xs rounded-lg">
                    <Trophy className="w-4 h-4" />
                    <span className="hidden sm:inline">Collection</span>
                  </TabsTrigger>
                  <TabsTrigger value="activity" className="flex items-center space-x-2 text-xs rounded-lg">
                    <Activity className="w-4 h-4" />
                    <span className="hidden sm:inline">Activity</span>
                  </TabsTrigger>
                </TabsList>
              </div>

              {/* Overview Tab */}
              <TabsContent value="overview" className="flex-1 overflow-hidden">
                <div className="h-full overflow-y-auto px-6 py-4">
                  <div className="space-y-6">
                    {/* Unified Profile Info */}
                    <Card>
                      <CardContent className="p-6">
                        <div className="space-y-6">
                          {/* Profile Section */}
                          <div className="flex items-center space-x-4">
                            <Avatar className="w-12 h-12 bg-gradient-to-r from-pink-500 to-purple-600">
                              <AvatarFallback className="text-white font-bold">
                                G
                              </AvatarFallback>
                            </Avatar>
                            
                            <div className="flex-1 min-w-0">
                              {/* Wallet Address */}
                              <div className="flex items-center space-x-2 mb-2">
                                <span className="font-mono font-semibold">
                                  {userWallet.address.slice(0, 6)}...{userWallet.address.slice(-4)}
                                </span>
                                <Button 
                                  variant="ghost" 
                                  size="sm"
                                  onClick={copyAddress}
                                  className="h-6 w-6 p-0 text-muted-foreground hover:text-foreground"
                                >
                                  <Copy className="w-3 h-3" />
                                </Button>
                              </div>
                              
                              {/* Email or Phone */}
                              <p className="text-sm text-muted-foreground">
                                {user?.email?.includes('@') ? user.email : 
                                 user?.email?.includes('@example.com') ? user.email.replace('@example.com', '') : 
                                 user?.email || 'user@example.com'}
                              </p>
                            </div>
                          </div>

                          {/* Network and Balance */}
                          <div className="flex items-center justify-between pt-4 border-t border-border">
                            <div className="flex items-center space-x-3">
                              <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                                <span className="text-white text-xs font-bold">E</span>
                              </div>
                              <div>
                                <div className="font-semibold">{userWallet.chain}</div>
                                <div className="text-sm text-muted-foreground">{userWallet.balance}</div>
                              </div>
                            </div>

                            {/* Total NFTs */}
                            <div className="text-right">
                              <div className="font-bold text-lg">{stats.totalNFTs}</div>
                              <div className="text-xs text-muted-foreground">Total NFTs</div>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </TabsContent>

              {/* Collection Tab */}
              <TabsContent value="collection" className="flex-1 overflow-hidden">
                <div className="h-full overflow-y-auto px-6 py-4">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg font-semibold">My NFT Collection</h3>
                      <div className="flex items-center space-x-2">
                        <Trophy className="w-5 h-5 text-yellow-500" />
                        <span className="text-sm text-muted-foreground">
                          {stats.totalNFTs} items
                        </span>
                      </div>
                    </div>

                    {claimedNFTs.length === 0 ? (
                      <Card>
                        <CardContent className="flex flex-col items-center justify-center py-16">
                          <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mb-4">
                            <Trophy className="w-8 h-8 text-muted-foreground" />
                          </div>
                          <h4 className="text-xl font-semibold mb-2">No NFTs Yet</h4>
                          <p className="text-muted-foreground text-center max-w-md">
                            You haven't claimed any NFTs yet. Head back to the claim page to start building your collection!
                          </p>
                        </CardContent>
                      </Card>
                    ) : (
                      <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                        {claimedNFTs.map((nft, index) => (
                          <Card key={index} className="overflow-hidden group hover:shadow-lg transition-all">
                            <div className="aspect-square relative overflow-hidden">
                              <img 
                                src={nft.image}
                                alt={nft.title}
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                              />
                              <div className="absolute top-2 right-2">
                                <Badge 
                                  variant={nft.type === 'free' ? 'default' : nft.type === 'code' ? 'secondary' : 'destructive'}
                                  className="bg-white/90 text-black text-xs"
                                >
                                  {nft.type.toUpperCase()}
                                </Badge>
                              </div>
                            </div>
                            
                            <CardContent className="p-3">
                              <div className="space-y-2">
                                <h4 className="font-semibold text-sm line-clamp-1">{nft.title}</h4>
                                <div className="flex justify-between items-center text-xs">
                                  <span className="text-muted-foreground">Value</span>
                                  <span className="font-semibold">{nft.price}</span>
                                </div>
                                <div className="pt-1">
                                  <Button variant="outline" size="sm" className="w-full text-xs h-7">
                                    <ExternalLink className="w-3 h-3 mr-1" />
                                    View
                                  </Button>
                                </div>
                              </div>
                            </CardContent>
                          </Card>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </TabsContent>

              {/* Activity Tab */}
              <TabsContent value="activity" className="flex-1 overflow-hidden">
                <div className="h-full overflow-y-auto px-6 py-4">
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold">Recent Activity</h3>
                    
                    {claimedNFTs.length === 0 ? (
                      <Card>
                        <CardContent className="flex flex-col items-center justify-center py-16">
                          <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mb-4">
                            <Activity className="w-8 h-8 text-muted-foreground" />
                          </div>
                          <h4 className="text-xl font-semibold mb-2">No Activity Yet</h4>
                          <p className="text-muted-foreground text-center">
                            Your transaction history will appear here once you start claiming NFTs.
                          </p>
                        </CardContent>
                      </Card>
                    ) : (
                      <Card>
                        <CardContent className="p-0">
                          <div className="divide-y divide-border">
                            {claimedNFTs.slice(0, 10).map((nft, index) => (
                              <div key={index} className="flex items-center space-x-4 p-4 hover:bg-muted/50 transition-colors">
                                <div className="w-12 h-12 rounded-lg overflow-hidden flex-shrink-0">
                                  <img 
                                    src={nft.image}
                                    alt={nft.title}
                                    className="w-full h-full object-cover"
                                  />
                                </div>
                                <div className="flex-1 min-w-0">
                                  <div className="font-semibold text-sm">Claimed {nft.title}</div>
                                  <div className="text-xs text-muted-foreground">
                                    {new Date().toLocaleDateString()} • {userWallet.chain} Network
                                  </div>
                                </div>
                                <div className="flex items-center space-x-2 flex-shrink-0">
                                  <Badge 
                                    variant={nft.type === 'free' ? 'default' : nft.type === 'code' ? 'secondary' : 'destructive'}
                                    className="text-xs"
                                  >
                                    {nft.price}
                                  </Badge>
                                  <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                                    <ExternalLink className="w-3 h-3" />
                                  </Button>
                                </div>
                              </div>
                            ))}
                          </div>
                        </CardContent>
                      </Card>
                    )}
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}