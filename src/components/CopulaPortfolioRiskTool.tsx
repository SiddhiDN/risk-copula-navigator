
import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { AlertTriangle, TrendingUp, BarChart3, Settings } from 'lucide-react';
import PortfolioConfiguration from './PortfolioConfiguration';
import RiskMetricsDashboard from './RiskMetricsDashboard';
import VisualizationCharts from './VisualizationCharts';
import DiagnosticsPanel from './DiagnosticsPanel';
import { fetchAssets, fetchDailyReturns, fetchRiskMetrics } from '@/services/supabaseDataService';

const CopulaPortfolioRiskTool = () => {
  const [assets, setAssets] = useState([]);
  const [returns, setReturns] = useState([]);
  const [riskMetrics, setRiskMetrics] = useState([]);
  const [selectedAssets, setSelectedAssets] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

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
          setSelectedAssets(assetsData.slice(0, Math.min(5, assetsData.length)));
          console.log('Auto-selected assets:', assetsData.slice(0, Math.min(5, assetsData.length)).map(a => a.symbol));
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
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Settings className="h-5 w-5" />
                  Portfolio Configuration
                </CardTitle>
                <CardDescription>
                  Configure your portfolio assets and parameters for risk analysis
                </CardDescription>
              </CardHeader>
              <CardContent>
                <PortfolioConfiguration
                  assets={assets}
                  selectedAssets={selectedAssets}
                  onAssetsChange={setSelectedAssets}
                  returns={returns}
                />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="metrics">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5" />
                  Risk Metrics Dashboard
                </CardTitle>
                <CardDescription>
                  Monitor key risk indicators and portfolio performance metrics
                </CardDescription>
              </CardHeader>
              <CardContent>
                <RiskMetricsDashboard
                  selectedAssets={selectedAssets}
                  returns={returns}
                  riskMetrics={riskMetrics}
                />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="visualization">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="h-5 w-5" />
                  Portfolio Visualization
                </CardTitle>
                <CardDescription>
                  Interactive charts and visualizations of portfolio risk and performance
                </CardDescription>
              </CardHeader>
              <CardContent>
                <VisualizationCharts
                  selectedAssets={selectedAssets}
                  returns={returns}
                  riskMetrics={riskMetrics}
                />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="diagnostics">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5" />
                  Diagnostics & Model Validation
                </CardTitle>
                <CardDescription>
                  Validate copula models and diagnose potential issues
                </CardDescription>
              </CardHeader>
              <CardContent>
                <DiagnosticsPanel
                  selectedAssets={selectedAssets}
                  returns={returns}
                  riskMetrics={riskMetrics}
                />
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default CopulaPortfolioRiskTool;
