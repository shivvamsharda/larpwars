import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Swords, Clock, Users, Lock, Globe, Info } from 'lucide-react';

interface BattleConfig {
  entryAmount: number;
  duration: number; // in hours
  maxPlayers: number;
  isPublic: boolean;
}

export default function CreateBattle() {
  const navigate = useNavigate();
  const [config, setConfig] = useState<BattleConfig>({
    entryAmount: 1,
    duration: 1,
    maxPlayers: 2,
    isPublic: true,
  });

  // Entry amount presets
  const entryPresets = [0.5, 1, 2, 5];

  // Duration options
  const durationOptions = [
    { value: 1, label: '1 Hour' },
    { value: 4, label: '4 Hours' },
    { value: 12, label: '12 Hours' },
    { value: 24, label: '24 Hours' },
  ];

  // Player count options
  const playerOptions = [
    { value: 2, label: '2 Players (1v1)', color: 'bg-arcade-red' },
    { value: 3, label: '3 Players (1v1v1)', color: 'bg-coral' },
    { value: 4, label: '4 Players (1v1v1v1)', color: 'bg-cyan' },
    { value: 5, label: '5 Players (1v1v1v1v1)', color: 'bg-mint-green' },
  ];

  const platformFeePercent = 5;
  const potSize = config.entryAmount * config.maxPlayers;
  const platformFee = potSize * (platformFeePercent / 100);
  const winnerPayout = potSize - platformFee;

  const handleCreateBattle = () => {
    // TODO: Implement actual battle creation logic
    console.log('Creating battle with config:', config);

    // For now, just navigate to battles page
    navigate('/battles');
  };

  const isValid = config.entryAmount > 0 && config.duration > 0 && config.maxPlayers >= 2;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3 }}
      className="py-12 min-h-screen"
    >
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Header */}
        <div className="text-center mb-12">
          <motion.div
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.3 }}
            className="flex items-center justify-center gap-3 mb-4"
          >
            <Swords className="h-10 w-10 text-arcade-red" />
            <h1 className="text-4xl md:text-5xl font-retro text-ghost">
              CREATE BATTLE
            </h1>
            <Swords className="h-10 w-10 text-arcade-red" />
          </motion.div>
          <p className="text-lg text-ash max-w-2xl mx-auto">
            Configure your trading battle and challenge others to prove who's the best trader
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Configuration Form */}
          <div className="lg:col-span-2">
            <Card className="bg-charcoal border-slate">
              <CardHeader>
                <CardTitle className="text-2xl font-retro text-ghost">Battle Configuration</CardTitle>
                <CardDescription className="text-ash">
                  Set up your trading battle parameters
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-8">
                {/* Entry Amount */}
                <div className="space-y-3">
                  <Label htmlFor="entryAmount" className="text-ghost font-sans text-base">
                    <div className="flex items-center gap-2 mb-2">
                      <span>💰</span>
                      <span>Entry Amount (SOL)</span>
                    </div>
                  </Label>
                  <div className="space-y-3">
                    <Input
                      id="entryAmount"
                      type="number"
                      step="0.1"
                      min="0.1"
                      value={config.entryAmount}
                      onChange={(e) => setConfig({ ...config, entryAmount: parseFloat(e.target.value) || 0 })}
                      className="bg-deep-space border-slate text-ghost text-lg font-mono"
                    />
                    <div className="flex flex-wrap gap-2">
                      {entryPresets.map((preset) => (
                        <Button
                          key={preset}
                          variant={config.entryAmount === preset ? 'default' : 'outline'}
                          size="sm"
                          onClick={() => setConfig({ ...config, entryAmount: preset })}
                          className={
                            config.entryAmount === preset
                              ? 'bg-arcade-red hover:bg-arcade-red/90 text-ghost'
                              : 'border-slate text-ash hover:bg-slate/50'
                          }
                        >
                          {preset} SOL
                        </Button>
                      ))}
                    </div>
                  </div>
                </div>

                <Separator className="bg-slate" />

                {/* Duration */}
                <div className="space-y-3">
                  <Label className="text-ghost font-sans text-base">
                    <div className="flex items-center gap-2 mb-2">
                      <Clock className="h-4 w-4" />
                      <span>Battle Duration</span>
                    </div>
                  </Label>
                  <Select
                    value={config.duration.toString()}
                    onValueChange={(value) => setConfig({ ...config, duration: parseInt(value) })}
                  >
                    <SelectTrigger className="bg-deep-space border-slate text-ghost text-base">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-charcoal border-slate">
                      {durationOptions.map((option) => (
                        <SelectItem
                          key={option.value}
                          value={option.value.toString()}
                          className="text-ghost hover:bg-slate focus:bg-slate"
                        >
                          {option.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <Separator className="bg-slate" />

                {/* Max Players */}
                <div className="space-y-3">
                  <Label className="text-ghost font-sans text-base">
                    <div className="flex items-center gap-2 mb-2">
                      <Users className="h-4 w-4" />
                      <span>Maximum Players</span>
                    </div>
                  </Label>
                  <div className="grid grid-cols-2 gap-3">
                    {playerOptions.map((option) => (
                      <Card
                        key={option.value}
                        className={`cursor-pointer transition-all border-2 ${
                          config.maxPlayers === option.value
                            ? 'border-mint-green bg-mint-green/10 shadow-glow-green'
                            : 'border-slate bg-deep-space hover:border-ash'
                        }`}
                        onClick={() => setConfig({ ...config, maxPlayers: option.value })}
                      >
                        <CardContent className="p-4 text-center">
                          <Badge className={`${option.color} mb-2`}>
                            {option.value}P
                          </Badge>
                          <div className="text-sm text-ghost font-sans">
                            {option.label}
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>

                <Separator className="bg-slate" />

                {/* Privacy */}
                <div className="space-y-3">
                  <Label className="text-ghost font-sans text-base">
                    <div className="flex items-center gap-2 mb-2">
                      {config.isPublic ? <Globe className="h-4 w-4" /> : <Lock className="h-4 w-4" />}
                      <span>Privacy</span>
                    </div>
                  </Label>
                  <div className="grid grid-cols-2 gap-3">
                    <Card
                      className={`cursor-pointer transition-all border-2 ${
                        config.isPublic
                          ? 'border-mint-green bg-mint-green/10 shadow-glow-green'
                          : 'border-slate bg-deep-space hover:border-ash'
                      }`}
                      onClick={() => setConfig({ ...config, isPublic: true })}
                    >
                      <CardContent className="p-4 text-center">
                        <Globe className="h-6 w-6 mx-auto mb-2 text-mint-green" />
                        <div className="text-sm text-ghost font-sans font-bold">Public</div>
                        <div className="text-xs text-ash">Anyone can join</div>
                      </CardContent>
                    </Card>
                    <Card
                      className={`cursor-pointer transition-all border-2 ${
                        !config.isPublic
                          ? 'border-mint-green bg-mint-green/10 shadow-glow-green'
                          : 'border-slate bg-deep-space hover:border-ash'
                      }`}
                      onClick={() => setConfig({ ...config, isPublic: false })}
                    >
                      <CardContent className="p-4 text-center">
                        <Lock className="h-6 w-6 mx-auto mb-2 text-coral" />
                        <div className="text-sm text-ghost font-sans font-bold">Private</div>
                        <div className="text-xs text-ash">Invite only</div>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Summary Panel */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-4">
              <Card className="bg-charcoal border-slate">
                <CardHeader>
                  <CardTitle className="text-xl font-retro text-ghost">Battle Summary</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-ash">Entry Amount:</span>
                      <span className="text-lg font-mono font-bold text-ghost">
                        {config.entryAmount} SOL
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-ash">Players:</span>
                      <span className="text-lg font-mono font-bold text-ghost">
                        {config.maxPlayers}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-ash">Duration:</span>
                      <span className="text-lg font-mono font-bold text-ghost">
                        {config.duration}H
                      </span>
                    </div>
                    <Separator className="bg-slate" />
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-ash">Total Pot:</span>
                      <span className="text-xl font-mono font-bold text-mint-green">
                        {potSize.toFixed(2)} SOL
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-ash">Platform Fee ({platformFeePercent}%):</span>
                      <span className="text-sm font-mono text-coral">
                        -{platformFee.toFixed(2)} SOL
                      </span>
                    </div>
                    <Separator className="bg-slate" />
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-ghost font-bold">Winner Gets:</span>
                      <span className="text-2xl font-mono font-bold text-arcade-red">
                        {winnerPayout.toFixed(2)} SOL
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Alert className="bg-deep-space border-cyan">
                <Info className="h-4 w-4 text-cyan" />
                <AlertDescription className="text-sm text-ash">
                  {config.isPublic
                    ? 'Your battle will be visible to all players on the platform.'
                    : 'Only players with the invite link can join your private battle.'}
                </AlertDescription>
              </Alert>

              <Button
                onClick={handleCreateBattle}
                disabled={!isValid}
                className="w-full bg-arcade-red hover:bg-arcade-red/90 text-ghost font-bold text-lg py-6 shadow-glow-red hover:shadow-glow-red-strong disabled:opacity-50 disabled:cursor-not-allowed"
              >
                CREATE BATTLE
              </Button>

              <Button
                variant="outline"
                onClick={() => navigate('/battles')}
                className="w-full border-slate text-ash hover:bg-slate/50"
              >
                Cancel
              </Button>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
