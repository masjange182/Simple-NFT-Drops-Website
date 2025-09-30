import { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Phone, Mail } from 'lucide-react';
import exampleImage from 'figma:asset/c6bd9ef2d55ce2d452590b6239e0ae4669a35399.png';

interface LoginPageProps {
  onLogin: (user: { email: string; name: string }) => void;
}

export function LoginPage({ onLogin }: LoginPageProps) {
  const [activeMethod, setActiveMethod] = useState<'google' | 'email' | 'phone' | null>(null);
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');

  const handleLogin = (method: 'google' | 'email' | 'phone') => {
    const user = {
      email: method === 'email' ? email : method === 'phone' ? `${phone}@example.com` : 'google@example.com',
      name: 'User Demo'
    };
    onLogin(user);
  };

  const handleEmailSelect = () => {
    setActiveMethod('email');
  };

  const handlePhoneSelect = () => {
    setActiveMethod('phone');
  };

  return (
    <div className="flex h-screen">
      {/* Left side - Image */}
      <div className="w-1/2 relative overflow-hidden">
        <ImageWithFallback 
          src="https://images.unsplash.com/photo-1700166066130-646fd42f83a9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBnZW9tZXRyaWMlMjBhYnN0cmFjdCUyMGJhY2tncm91bmR8ZW58MXx8fHwxNzU4OTI5MjA3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Modern geometric background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-blue-500/20" />
      </div>

      {/* Right side - Login form */}
      <div className="w-1/2 flex flex-col justify-center items-center p-8 bg-background">
        <div className="w-full max-w-lg">
          {/* Logo */}
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full mx-auto mb-4 flex items-center justify-center">
              <span className="text-white font-bold text-xl">NFT</span>
            </div>
            <h2 className="text-2xl font-bold mb-2">Welcome Back</h2>
            <p className="text-muted-foreground">Sign in to your NFT collection</p>
          </div>

          {/* Sign in Card */}
          <div className="border border-border rounded-2xl p-8 bg-card shadow-sm">
            {/* Header */}
            <div className="mb-8">
              <h1 className="text-2xl font-semibold text-foreground">Sign in</h1>
            </div>

            {/* Login Options */}
            <div className="space-y-4">
              {/* Google Sign In */}
              <Button 
                onClick={() => handleLogin('google')}
                variant="outline"
                className="w-full h-14 justify-start space-x-4 bg-card hover:bg-muted/50 border-border"
              >
                <svg className="w-6 h-6" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
                <span className="text-foreground">Continue with Google</span>
              </Button>

              {/* Email Option */}
              {activeMethod !== 'email' ? (
                <Button 
                  onClick={handleEmailSelect}
                  variant="outline"
                  className="w-full h-14 justify-start space-x-4 bg-card hover:bg-muted/50 border-border"
                >
                  <Mail className="w-5 h-5 text-blue-500" />
                  <span className="text-foreground">Email address</span>
                </Button>
              ) : (
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 z-10 w-5 h-5 text-blue-500" />
                  <Input 
                    type="email"
                    placeholder="Email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && email && handleLogin('email')}
                    className="w-full h-14 bg-card border-border text-foreground placeholder:text-muted-foreground pl-14 pr-12"
                    autoFocus
                  />
                  {email && (
                    <Button
                      onClick={() => handleLogin('email')}
                      size="sm"
                      className="absolute right-3 top-1/2 -translate-y-1/2 h-8 w-8 p-0"
                    >
                      →
                    </Button>
                  )}
                </div>
              )}

              {/* Phone Option */}
              {activeMethod !== 'phone' ? (
                <Button 
                  onClick={handlePhoneSelect}
                  variant="outline"
                  className="w-full h-14 justify-start space-x-4 bg-card hover:bg-muted/50 border-border"
                >
                  <Phone className="w-5 h-5 text-blue-500" />
                  <span className="text-foreground">Phone number</span>
                </Button>
              ) : (
                <div className="relative">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 z-10 flex items-center space-x-2">
                    <Phone className="w-5 h-5 text-blue-500" />
                    <span className="text-sm text-muted-foreground">US +1</span>
                  </div>
                  <Input 
                    type="tel"
                    placeholder="Phone number"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && phone && handleLogin('phone')}
                    className="w-full h-14 bg-card border-border text-foreground placeholder:text-muted-foreground pl-24 pr-12"
                    autoFocus
                  />
                  {phone && (
                    <Button
                      onClick={() => handleLogin('phone')}
                      size="sm"
                      className="absolute right-3 top-1/2 -translate-y-1/2 h-8 w-8 p-0"
                    >
                      →
                    </Button>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}