
import React, { useState, useEffect } from 'react';
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { 
  Calculator, 
  Home, 
  Building2, 
  BadgeDollarSign,
  ArrowRight
} from "lucide-react";

const QuoteCalculator = () => {
  const [projectType, setProjectType] = useState<string>("residential");
  const [squareFootage, setSquareFootage] = useState<number>(1500);
  const [quality, setQuality] = useState<number>(2);
  const [estimatedPrice, setEstimatedPrice] = useState<number>(0);
  const [isCalculating, setIsCalculating] = useState<boolean>(false);

  // Base rates per square foot by project type
  const baseRates = {
    residential: 150,
    commercial: 200,
    industrial: 180,
    renovation: 120
  };

  // Quality multipliers
  const qualityMultipliers = [0.8, 1.0, 1.25, 1.5, 1.8];

  useEffect(() => {
    // Calculate estimated price whenever inputs change
    calculateEstimate();
  }, [projectType, squareFootage, quality]);

  const calculateEstimate = () => {
    const baseRate = baseRates[projectType as keyof typeof baseRates] || baseRates.residential;
    const qualityMultiplier = qualityMultipliers[quality - 1] || qualityMultipliers[1];
    
    // Calculate price based on square footage and quality
    const price = baseRate * squareFootage * qualityMultiplier;
    
    // Add some randomness to make it feel more "real"
    const randomFactor = 0.95 + Math.random() * 0.1; // Random factor between 0.95 and 1.05
    
    setEstimatedPrice(Math.round(price * randomFactor));
  };

  const handleGetDetailedQuote = () => {
    setIsCalculating(true);
    
    // Simulate backend processing
    setTimeout(() => {
      setIsCalculating(false);
      toast.success("Your detailed quote request has been submitted! Our team will contact you shortly.");
    }, 1500);
  };

  return (
    <div className="bg-white shadow-lg rounded-lg p-6 md:p-8">
      <div className="flex items-center mb-6 text-construction-blue">
        <Calculator className="h-6 w-6 mr-2" />
        <h3 className="text-xl font-bold">Project Cost Calculator</h3>
      </div>
      
      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Project Type</label>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
            <button
              className={`flex items-center justify-center p-3 rounded border transition-all ${
                projectType === "residential" 
                  ? "bg-construction-blue text-white border-construction-blue" 
                  : "bg-white text-gray-700 border-gray-300 hover:bg-gray-50"
              }`}
              onClick={() => setProjectType("residential")}
            >
              <Home className="h-4 w-4 mr-2" />
              Residential
            </button>
            <button
              className={`flex items-center justify-center p-3 rounded border transition-all ${
                projectType === "commercial" 
                  ? "bg-construction-blue text-white border-construction-blue" 
                  : "bg-white text-gray-700 border-gray-300 hover:bg-gray-50"
              }`}
              onClick={() => setProjectType("commercial")}
            >
              <Building2 className="h-4 w-4 mr-2" />
              Commercial
            </button>
            <button
              className={`flex items-center justify-center p-3 rounded border transition-all ${
                projectType === "industrial" 
                  ? "bg-construction-blue text-white border-construction-blue" 
                  : "bg-white text-gray-700 border-gray-300 hover:bg-gray-50"
              }`}
              onClick={() => setProjectType("industrial")}
            >
              <Building2 className="h-4 w-4 mr-2" />
              Industrial
            </button>
            <button
              className={`flex items-center justify-center p-3 rounded border transition-all ${
                projectType === "renovation" 
                  ? "bg-construction-blue text-white border-construction-blue" 
                  : "bg-white text-gray-700 border-gray-300 hover:bg-gray-50"
              }`}
              onClick={() => setProjectType("renovation")}
            >
              <Home className="h-4 w-4 mr-2" />
              Renovation
            </button>
          </div>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Square Footage: {squareFootage} sq ft
          </label>
          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-500">500</span>
            <Slider 
              defaultValue={[1500]} 
              min={500} 
              max={10000} 
              step={100}
              onValueChange={(value) => setSquareFootage(value[0])}
              className="flex-1"
            />
            <span className="text-sm text-gray-500">10,000+</span>
          </div>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Quality Level: {["Economy", "Standard", "Premium", "Luxury", "Custom"][quality - 1]}
          </label>
          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-500">Economy</span>
            <Slider 
              defaultValue={[2]} 
              min={1} 
              max={5} 
              step={1}
              onValueChange={(value) => setQuality(value[0])}
              className="flex-1"
            />
            <span className="text-sm text-gray-500">Custom</span>
          </div>
        </div>
        
        <div className="bg-gray-50 p-4 rounded-lg mt-6">
          <div className="flex justify-between items-center">
            <span className="text-gray-700 font-medium">Estimated Cost:</span>
            <div className="flex items-center">
              <BadgeDollarSign className="h-5 w-5 text-construction-orange mr-1" />
              <span className="text-2xl font-bold text-construction-blue">
                ${estimatedPrice.toLocaleString()}
              </span>
            </div>
          </div>
          <p className="text-xs text-gray-500 mt-1">
            This is an estimate based on average costs in your area. Actual prices may vary.
          </p>
        </div>
        
        <Button 
          className="w-full btn-primary mt-4 group"
          onClick={handleGetDetailedQuote}
          disabled={isCalculating}
        >
          {isCalculating ? "Processing..." : "Get Detailed Quote"}
          <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
        </Button>
      </div>
    </div>
  );
};

export default QuoteCalculator;
