import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { TrendingUp, BarChart3, ArrowUpRight, ArrowDownRight } from 'lucide-react';

export default function AIPricing() {
  const [category, setCategory] = useState('vegetables');
  const [location, setLocation] = useState('');
  const [prediction, setPrediction] = useState<any>(null);

  // Mock prediction data - TODO: Integrate real AI/ML model
  const handlePredict = () => {
    // Simulate API call delay
    setTimeout(() => {
      setPrediction({
        currentPrice: 45.50,
        predictedPrice: 52.30,
        trend: 'up',
        confidence: 87,
        factors: [
          { name: 'Seasonal Demand', impact: '+12%' },
          { name: 'Supply Shortage', impact: '+8%' },
          { name: 'Weather Conditions', impact: '-3%' },
        ],
        recommendation: 'Good time to sell. Prices expected to rise by 15% in the next 2 weeks.',
      });
    }, 1000);
  };

  return (
    <div className="min-h-screen py-8">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">AI Price Prediction</h1>
          <p className="text-muted-foreground">
            Get intelligent pricing recommendations powered by machine learning
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Input Form */}
          <div className="lg:col-span-1">
            <div className="glass-card p-6 space-y-4 sticky top-24">
              <h2 className="text-xl font-bold mb-4">Get Price Prediction</h2>
              
              <div>
                <Label htmlFor="category">Product Category</Label>
                <Select value={category} onValueChange={setCategory}>
                  <SelectTrigger id="category" className="bg-input/50 border-primary/20 mt-1">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="vegetables">Vegetables</SelectItem>
                    <SelectItem value="fruits">Fruits</SelectItem>
                    <SelectItem value="grains">Grains</SelectItem>
                    <SelectItem value="pulses">Pulses</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="location">Your Location</Label>
                <Input
                  id="location"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="e.g., Punjab"
                  className="bg-input/50 border-primary/20 mt-1"
                />
              </div>

              <Button
                onClick={handlePredict}
                disabled={!location}
                className="w-full glow-button"
              >
                <TrendingUp className="h-4 w-4 mr-2" />
                Predict Price
              </Button>

              <p className="text-xs text-muted-foreground pt-2">
                {/* TODO: Integrate real AI model */}
                <strong>Coming Soon:</strong> Real-time predictions using advanced ML models trained on historical market data, weather patterns, and demand trends.
              </p>
            </div>
          </div>

          {/* Results */}
          <div className="lg:col-span-2 space-y-6">
            {prediction ? (
              <>
                {/* Price Comparison */}
                <div className="glass-card p-6">
                  <h3 className="text-lg font-bold mb-4">Price Analysis</h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="p-4 bg-muted/50 rounded-lg">
                      <p className="text-sm text-muted-foreground mb-1">Current Market Price</p>
                      <p className="text-3xl font-bold">₹{prediction.currentPrice}</p>
                      <p className="text-xs text-muted-foreground">per kg</p>
                    </div>
                    <div className="p-4 bg-primary/10 rounded-lg border border-primary/30">
                      <p className="text-sm text-muted-foreground mb-1">Predicted Price (2 weeks)</p>
                      <p className="text-3xl font-bold text-primary">₹{prediction.predictedPrice}</p>
                      <div className="flex items-center mt-1">
                        {prediction.trend === 'up' ? (
                          <ArrowUpRight className="h-4 w-4 text-primary mr-1" />
                        ) : (
                          <ArrowDownRight className="h-4 w-4 text-destructive mr-1" />
                        )}
                        <p className="text-sm font-medium text-primary">
                          +{((prediction.predictedPrice - prediction.currentPrice) / prediction.currentPrice * 100).toFixed(1)}%
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 p-4 bg-primary/5 rounded-lg border border-primary/20">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium">Confidence Level</span>
                      <span className="text-sm font-bold text-primary">{prediction.confidence}%</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div
                        className="bg-primary h-2 rounded-full transition-all"
                        style={{ width: `${prediction.confidence}%` }}
                      />
                    </div>
                  </div>
                </div>

                {/* Factors */}
                <div className="glass-card p-6">
                  <h3 className="text-lg font-bold mb-4 flex items-center">
                    <BarChart3 className="h-5 w-5 text-primary mr-2" />
                    Key Factors
                  </h3>
                  <div className="space-y-3">
                    {prediction.factors.map((factor: any, index: number) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                        <span>{factor.name}</span>
                        <span className={`font-bold ${factor.impact.startsWith('+') ? 'text-primary' : 'text-destructive'}`}>
                          {factor.impact}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Recommendation */}
                <div className="glass-card p-6 bg-gradient-to-br from-primary/5 to-transparent border-primary/30">
                  <h3 className="text-lg font-bold mb-2">💡 Recommendation</h3>
                  <p className="text-muted-foreground">{prediction.recommendation}</p>
                </div>
              </>
            ) : (
              <div className="glass-card p-12 text-center">
                <div className="inline-flex p-6 bg-primary/10 rounded-full mb-4">
                  <TrendingUp className="h-12 w-12 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-2">AI-Powered Price Predictions</h3>
                <p className="text-muted-foreground max-w-md mx-auto">
                  Enter your product details to get intelligent pricing recommendations based on market trends,
                  seasonal patterns, and demand forecasts.
                </p>
              </div>
            )}

            {/* Info Card */}
            <div className="glass-card p-6">
              <h3 className="text-lg font-bold mb-3">How It Works</h3>
              <div className="space-y-3 text-sm text-muted-foreground">
                <p>
                  <strong className="text-foreground">1. Data Collection:</strong> We analyze historical price data,
                  weather patterns, and market demand.
                </p>
                <p>
                  <strong className="text-foreground">2. ML Processing:</strong> Our machine learning models process
                  multiple variables to predict future prices.
                </p>
                <p>
                  <strong className="text-foreground">3. Actionable Insights:</strong> Get recommendations on the
                  best time to sell for maximum profit.
                </p>
              </div>
              <div className="mt-4 p-3 bg-muted/30 rounded-lg text-xs">
                <strong>Note:</strong> This is a demo with sample predictions. To integrate a real AI model:
                <ul className="list-disc list-inside mt-2 space-y-1">
                  <li>Train an ML model using historical agricultural data</li>
                  <li>Deploy the model using TensorFlow.js or a Python backend</li>
                  <li>Connect via API for real-time predictions</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
