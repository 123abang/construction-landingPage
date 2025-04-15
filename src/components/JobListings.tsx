
import React, { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { 
  Briefcase, 
  Search, 
  MapPin, 
  Clock,
  CalendarDays,
  Users,
  ArrowUpRight,
  DollarSign
} from 'lucide-react';
import { toast } from "sonner";

// Mock job listings data
const mockJobs = [
  {
    id: 1,
    title: "Construction Project Manager",
    location: "New York, NY",
    type: "Full-time",
    salary: "$85,000 - $110,000",
    posted: "2 days ago",
    applicants: 12,
    description: "Oversee commercial construction projects from planning to completion, managing schedules, budgets, and resources.",
    requirements: ["5+ years experience", "PMP certification", "Bachelor's in Construction Management"]
  },
  {
    id: 2,
    title: "Civil Engineer",
    location: "Chicago, IL",
    type: "Full-time",
    salary: "$75,000 - $95,000",
    posted: "1 week ago",
    applicants: 24,
    description: "Design and oversee infrastructure projects including roads, bridges, and commercial developments.",
    requirements: ["Bachelor's in Civil Engineering", "PE License", "3+ years experience"]
  },
  {
    id: 3,
    title: "Heavy Equipment Operator",
    location: "Dallas, TX",
    type: "Full-time",
    salary: "$55,000 - $70,000",
    posted: "3 days ago",
    applicants: 8,
    description: "Operate heavy machinery such as excavators, loaders, and bulldozers on construction sites.",
    requirements: ["CDL License", "2+ years experience", "OSHA certification"]
  },
  {
    id: 4,
    title: "Construction Estimator",
    location: "Remote",
    type: "Full-time",
    salary: "$65,000 - $85,000",
    posted: "Just now",
    applicants: 3,
    description: "Prepare cost estimates for construction projects, analyze blueprints, and coordinate with subcontractors.",
    requirements: ["3+ years experience", "Proficiency in estimating software", "Strong analytical skills"]
  },
  {
    id: 5,
    title: "Site Safety Manager",
    location: "Miami, FL",
    type: "Contract",
    salary: "$40/hour",
    posted: "5 days ago",
    applicants: 15,
    description: "Ensure compliance with safety regulations and develop safety programs for construction sites.",
    requirements: ["OSHA 30-Hour certification", "5+ years experience", "First Aid/CPR certification"]
  }
];

interface JobModalProps {
  job: any;
  onClose: () => void;
}

const JobModal: React.FC<JobModalProps> = ({ job, onClose }) => {
  const [isApplying, setIsApplying] = useState(false);
  
  const handleApply = () => {
    setIsApplying(true);
    
    setTimeout(() => {
      setIsApplying(false);
      onClose();
      toast.success("Your application has been submitted successfully!");
    }, 1500);
  };
  
  return (
    <div className="fixed inset-0 z-50 bg-black bg-opacity-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
        <div className="p-6">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h2 className="text-2xl font-bold text-construction-blue">{job.title}</h2>
              <div className="flex items-center text-gray-600 mt-1">
                <MapPin className="h-4 w-4 mr-1" />
                <span className="text-sm">{job.location}</span>
                <span className="mx-2">•</span>
                <Badge variant="outline" className="mr-2">{job.type}</Badge>
              </div>
            </div>
            <button 
              className="text-gray-500 hover:text-gray-700"
              onClick={onClose}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="bg-gray-50 p-3 rounded">
              <div className="text-sm text-gray-500">Salary Range</div>
              <div className="font-semibold">{job.salary}</div>
            </div>
            <div className="bg-gray-50 p-3 rounded">
              <div className="text-sm text-gray-500">Posted</div>
              <div className="font-semibold">{job.posted}</div>
            </div>
            <div className="bg-gray-50 p-3 rounded">
              <div className="text-sm text-gray-500">Applicants</div>
              <div className="font-semibold">{job.applicants} people</div>
            </div>
          </div>
          
          <div className="mb-6">
            <h3 className="text-lg font-semibold mb-2">Job Description</h3>
            <p className="text-gray-700">{job.description}</p>
          </div>
          
          <div className="mb-6">
            <h3 className="text-lg font-semibold mb-2">Requirements</h3>
            <ul className="list-disc pl-5 text-gray-700">
              {job.requirements.map((req: string, index: number) => (
                <li key={index} className="mb-1">{req}</li>
              ))}
            </ul>
          </div>
          
          <div className="border-t pt-6">
            <Button 
              className="btn-primary w-full"
              onClick={handleApply}
              disabled={isApplying}
            >
              {isApplying ? "Submitting Application..." : "Apply Now"}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

const JobListings = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredJobs, setFilteredJobs] = useState(mockJobs);
  const [selectedJob, setSelectedJob] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  
  useEffect(() => {
    setLoading(true);
    
    // Simulate loading data from server
    const timer = setTimeout(() => {
      const results = mockJobs.filter(job => 
        job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        job.location.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredJobs(results);
      setLoading(false);
    }, 300);
    
    return () => clearTimeout(timer);
  }, [searchTerm]);
  
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    // The search is already handled by the useEffect above
  };
  
  return (
    <div className="bg-white shadow-lg rounded-lg p-6 md:p-8">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center text-construction-blue">
          <Briefcase className="h-6 w-6 mr-2" />
          <h3 className="text-xl font-bold">Open Positions</h3>
        </div>
        <Badge variant="outline" className="text-construction-orange border-construction-orange">
          {filteredJobs.length} jobs available
        </Badge>
      </div>
      
      <form onSubmit={handleSearch} className="mb-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
          <Input
            type="search"
            placeholder="Search jobs by title or location..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
      </form>
      
      {loading ? (
        <div className="p-8 text-center">
          <div className="animate-spin h-8 w-8 border-4 border-construction-blue border-t-transparent rounded-full mx-auto mb-4"></div>
          <p className="text-gray-500">Loading jobs...</p>
        </div>
      ) : filteredJobs.length === 0 ? (
        <div className="text-center py-8 text-gray-500">
          <p>No jobs found matching your search criteria.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredJobs.map(job => (
            <div 
              key={job.id} 
              className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow cursor-pointer"
              onClick={() => setSelectedJob(job)}
            >
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="font-semibold text-lg text-construction-blue">{job.title}</h4>
                  <div className="flex items-center text-gray-600 mt-1">
                    <MapPin className="h-4 w-4 mr-1" />
                    <span className="text-sm">{job.location}</span>
                  </div>
                </div>
                <Badge variant="outline" className="ml-2">{job.type}</Badge>
              </div>
              
              <div className="mt-3 flex flex-wrap gap-4 text-sm text-gray-600">
                <div className="flex items-center">
                  <Clock className="h-4 w-4 mr-1 text-gray-400" />
                  {job.posted}
                </div>
                <div className="flex items-center">
                  <Users className="h-4 w-4 mr-1 text-gray-400" />
                  {job.applicants} applicants
                </div>
                <div className="flex items-center">
                  <DollarSign className="h-4 w-4 mr-1 text-gray-400" />
                  {job.salary}
                </div>
              </div>
              
              <div className="mt-3 flex justify-between items-center">
                <p className="text-sm text-gray-600 line-clamp-1">{job.description}</p>
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className="text-construction-blue hover:text-construction-orange hover:bg-transparent p-0 h-auto"
                >
                  <ArrowUpRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}
      
      {selectedJob && <JobModal job={selectedJob} onClose={() => setSelectedJob(null)} />}
    </div>
  );
};

export default JobListings;
