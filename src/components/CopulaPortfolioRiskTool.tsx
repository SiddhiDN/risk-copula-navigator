
import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { AlertTriangle, TrendingUp, BarChart3, Settings, Calculator } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import PortfolioConfiguration from './PortfolioConfiguration';
import RiskMetricsDashboard from './RiskMetricsDashboard';
import VisualizationCharts from './VisualizationCharts';
import DiagnosticsPanel from './DiagnosticsPanel';
import { fetchAssets, fetchDailyReturns, fetchRiskMetrics } from '@/services/supabaseDataService';

const CopulaPortfolioRiskTool = () => {
  const [assets, setAssets] = useState([]);
  const [returns, setReturns] = useState([]);
  const [riskMetrics, setRiskMetrics] = useState([]);
  const [selectedAssets, setSelectedAssets] = useState(['', '', '', '', '']);
  const [weights, setWeights] = useState([0.2, 0.2, 0.2, 0.2, 0.2]);
  const [selectedCopula, setSelectedCopula] = useState('gaussian');
  const [confidenceLevel, setConfidenceLevel] = useState([95]);
  const [timeHorizon, setTimeHorizon] = useState([1]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isCalculating, setIsCalculating] = useState(false);
  const [results, setResults] = useState(null);

  useEffect(() => {
    const loadData = async () => {
      try {
        console.log('Starting data load...');
        setIsLoading(true);
        setError(null);

        console.log('Fetching assets...');
        const assetsData = await fetchAssets();
        console.log('Assets loaded:', assetsData?.length || 0);

        console.log('Fetching daily returns...');
        const returnsData = await fetchDailyReturns();
        console.log('Returns loaded:', returnsData?.length || 0);

        console.log('Fetching risk metrics...');
        const metricsData = await fetchRiskMetrics();
        console.log('Risk metrics loaded:', metricsData?.length || 0);

        setAssets(assetsData || []);
        setReturns(returnsData || []);
        setRiskMetrics(metricsData || []);

        // Auto-select first 5 assets if available
        if (assetsData && assetsData.length > 0) {
          const autoSelected = assetsData.slice(0, Math.min(5, assetsData.length)).map(a => a.symbol);
          const paddedSelected = [...autoSelected, ...Array(5 - autoSelected.length).fill('')];
          setSelectedAssets(paddedSelected);
          console.log('Auto-selected assets:', autoSelected);
        }

      } catch (err) {
        console.error('Error loading data:', err);
        setError(err.message || 'Failed to load portfolio data');
      } finally {
        setIsLoading(false);
      }
    };

    loadData();
  }, []);

  const performRiskAnalysis = () => {
    setIsCalculating(true);
    
    // Simulate analysis
    setTimeout(() => {
      const mockResults = {
        historical: {
          var: 0.045,
          cvar: 0.067,
          volatility: 0.18,
          maxDrawdown: 0.12,
          sharpeRatio: 1.24
        },
        simulated: {
          var: 0.048,
          cvar: 0.071,
          volatility: 0.19,
          maxDrawdown: 0.14,
          sharpeRatio: 1.18,
          returns: Array.from({ length: 1000 }, () => Math.random() * 0.1 - 0.05)
        },
        correlationMatrix: [
          [1.0, 0.65, 0.72, 0.58, 0.41],
          [0.65, 1.0, 0.78, 0.62, 0.35],
          [0.72, 0.78, 1.0, 0.55, 0.38],
          [0.58, 0.62, 0.55, 1.0, 0.29],
          [0.41, 0.35, 0.38, 0.29, 1.0]
        ],
        copulaType: selectedCopula
      };
      
      setResults(mockResults);
      setIsCalculating(false);
    }, 2000);
  };

  // Create risk distribution data for charts
  const riskDistributionData = results ? 
    Array.from({ length: 20 }, (_, i) => ({
      return: ((i - 10) * 0.01).toFixed(2),
      frequency: Math.max(0, 100 - Math.abs(i - 10) * 10 + Math.random() * 20)
    })) : [];

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary mb-4"></div>
          <p className="text-lg">Loading portfolio data...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mx-auto p-6">
        <Alert variant="destructive">
          <AlertTriangle className="h-4 w-4" />
          <AlertDescription>
            Error Loading Data: {error}
          </AlertDescription>
        </Alert>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto p-6">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2">
            Copula Portfolio Risk Management Tool
          </h1>
          <p className="text-xl text-muted-foreground">
            Advanced risk analytics using copula models for portfolio optimization
          </p>
        </div>

        <Tabs defaultValue="configuration" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="configuration" className="flex items-center gap-2">
              <Settings className="h-4 w-4" />
              Configuration
            </TabsTrigger>
            <TabsTrigger value="metrics" className="flex items-center gap-2">
              <TrendingUp className="h-4 w-4" />
              Risk Metrics
            </TabsTrigger>
            <TabsTrigger value="visualization" className="flex items-center gap-2">
              <BarChart3 className="h-4 w-4" />
              Visualization
            </TabsTrigger>
            <TabsTrigger value="diagnostics" className="flex items-center gap-2">
              <AlertTriangle className="h-4 w-4" />
              Diagnostics
            </TabsTrigger>
          </TabsList>

          <TabsContent value="configuration">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <PortfolioConfiguration
                selectedCopula={selectedCopula}
                setSelectedCopula={setSelectedCopula}
                confidenceLevel={confidenceLevel}
                setConfidenceLevel={setConfidenceLevel}
                timeHorizon={timeHorizon}
                setTimeHorizon={setTimeHorizon}
                weights={weights}
                setWeights={setWeights}
                selectedAssets={selectedAssets}
                setSelectedAssets={setSelectedAssets}
                isCalculating={isCalculating}
                performRiskAnalysis={performRiskAnalysis}
              />
            </div>
          </TabsContent>

          <TabsContent value="metrics">
            <RiskMetricsDashboard
              results={results}
              confidenceLevel={confidenceLevel[0]}
            />
          </TabsContent>

          <TabsContent value="visualization">
            <VisualizationCharts
              results={results}
              returns={returns}
              riskDistributionData={riskDistributionData}
              selectedAssets={selectedAssets}
            />
          </TabsContent>

          <TabsContent value="diagnostics">
            <DiagnosticsPanel
              selectedAssets={selectedAssets}
              weights={weights}
              results={results}
              selectedCopula={selectedCopula}
            />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default CopulaPortfolioRiskTool;
