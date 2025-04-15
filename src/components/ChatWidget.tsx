
import React, { useState, useEffect, useRef } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { 
  MessageSquare, 
  X, 
  Send,
  CheckCircle2,
  User,
  Clock
} from 'lucide-react';

// Auto-reply data with construction-related responses
const autoReplies = [
  {
    keywords: ["hello", "hi", "hey", "greetings"],
    responses: [
      "Hello! Welcome to WOW Builders. How can I assist you today?",
      "Hi there! Thanks for reaching out to WOW Builders. How may I help you?",
      "Hey! I'm the WOW Builders virtual assistant. What can I help you with today?"
    ]
  },
  {
    keywords: ["quote", "cost", "price", "estimate"],
    responses: [
      "I'd be happy to help you get a quote for your project. Could you please provide more details about what you're looking to build or renovate?",
      "We offer free estimates for all construction projects. Could you share some basic information about your project so I can help you better?",
      "For an accurate quote, we recommend using our online calculator tool or scheduling a free consultation with one of our estimators. Would you like me to help you with either option?"
    ]
  },
  {
    keywords: ["service", "services", "offer", "provide"],
    responses: [
      "WOW Builders offers a comprehensive range of construction services including residential construction, commercial building, renovations, project management, and design services. Which specific service are you interested in?",
      "Our services include commercial construction, residential projects, renovations, infrastructure work, and architectural design. Can I provide more information about any particular service?",
      "We provide end-to-end construction services from design to building. This includes commercial, residential, and industrial projects. What type of service are you looking for?"
    ]
  },
  {
    keywords: ["time", "timeline", "long", "complete", "finish"],
    responses: [
      "Project timelines vary based on scope and complexity. Small renovations may take weeks while larger constructions could take several months. Could you share more details about your project for a more specific estimate?",
      "The timeline for completion depends on the project scope. We pride ourselves on finishing projects efficiently and on schedule. Would you like to discuss your specific project timeline?",
      "Each project has a unique timeline based on size, complexity, and permitting requirements. We'd be happy to provide a more detailed timeline after learning more about your specific needs."
    ]
  },
  {
    keywords: ["contact", "phone", "email", "reach"],
    responses: [
      "You can reach our team at (123) 456-7890 or via email at info@wowbuilders.com. Our office hours are Monday to Friday, 8:00 AM to 6:00 PM.",
      "The best way to contact us is by phone at (123) 456-7890 or by email at info@wowbuilders.com. Would you like me to have someone from our team contact you directly?",
      "Our team is available at (123) 456-7890 or info@wowbuilders.com. Alternatively, you can fill out the contact form on our website and we'll get back to you promptly."
    ]
  }
];

// Default responses for when no keywords match
const defaultResponses = [
  "Thanks for your message. To better assist you, could you provide more details about your construction needs?",
  "I appreciate your inquiry. To help you more effectively, could you please elaborate on what you're looking for?",
  "I'd like to help you with that. Could you provide more specific information so I can direct you to the right resources?",
  "Thanks for contacting WOW Builders. To better address your needs, could you share more details about your project or question?"
];

interface Message {
  id: number;
  text: string;
  sender: 'user' | 'bot';
  time: string;
  isTyping?: boolean;
}

const ChatWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: "Hi there! Welcome to WOW Builders. How can I help you today?",
      sender: 'bot',
      time: getCurrentTime()
    }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  
  // Function to get current time in HH:MM format
  function getCurrentTime() {
    const now = new Date();
    return `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
  }
  
  // Auto-scroll to bottom of messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Handle user message submission
  const handleSendMessage = (e?: React.FormEvent) => {
    e?.preventDefault();
    
    if (!input.trim()) return;
    
    // Add user message
    const userMessage: Message = {
      id: messages.length + 1,
      text: input,
      sender: 'user',
      time: getCurrentTime()
    };
    
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    
    // Add typing indicator
    setIsTyping(true);
    
    // Simulate bot thinking and typing
    setTimeout(() => {
      const botResponse = generateResponse(input);
      
      setMessages(prev => [
        ...prev,
        {
          id: prev.length + 1,
          text: botResponse,
          sender: 'bot',
          time: getCurrentTime()
        }
      ]);
      
      setIsTyping(false);
    }, 1500 + Math.random() * 1000); // Random delay between 1.5-2.5 seconds
  };
  
  // Generate bot response based on user input
  const generateResponse = (userInput: string) => {
    const lowercaseInput = userInput.toLowerCase();
    
    // Check for keyword matches
    for (const replyData of autoReplies) {
      if (replyData.keywords.some(keyword => lowercaseInput.includes(keyword))) {
        const responses = replyData.responses;
        return responses[Math.floor(Math.random() * responses.length)];
      }
    }
    
    // No keywords matched, use default response
    return defaultResponses[Math.floor(Math.random() * defaultResponses.length)];
  };

  return (
    <>
      {/* Chat toggle button */}
      <button
        className={`fixed bottom-6 right-6 z-40 p-4 rounded-full shadow-lg transition-all duration-300 ${
          isOpen ? 'bg-construction-orange text-white rotate-90' : 'bg-construction-blue text-white'
        }`}
        onClick={() => setIsOpen(!isOpen)}
        aria-label={isOpen ? "Close chat" : "Open chat"}
      >
        {isOpen ? <X className="h-6 w-6" /> : <MessageSquare className="h-6 w-6" />}
      </button>
      
      {/* Chat widget */}
      <div className={`fixed bottom-24 right-6 z-40 w-80 md:w-96 bg-white rounded-lg shadow-2xl overflow-hidden transition-all duration-300 transform ${
        isOpen ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0 pointer-events-none'
      }`}>
        {/* Header */}
        <div className="bg-construction-blue text-white p-4">
          <div className="flex items-center">
            <div className="bg-white/20 p-2 rounded-full mr-3">
              <MessageSquare className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-bold">WOW Builders Support</h3>
              <div className="flex items-center text-xs text-white/80">
                <CheckCircle2 className="h-3 w-3 mr-1" />
                <span>Online | Typically replies in minutes</span>
              </div>
            </div>
          </div>
        </div>
        
        {/* Messages */}
        <div className="h-80 overflow-y-auto p-4 bg-gray-50">
          {messages.map(message => (
            <div 
              key={message.id}
              className={`mb-4 flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div 
                className={`max-w-[80%] rounded-lg p-3 ${
                  message.sender === 'user' 
                    ? 'bg-construction-blue text-white rounded-tr-none'
                    : 'bg-white shadow-sm rounded-tl-none'
                }`}
              >
                {message.sender === 'bot' && (
                  <div className="flex items-center mb-1 text-xs text-gray-500">
                    <div className="bg-construction-orange text-white p-1 rounded-full mr-1">
                      <User className="h-3 w-3" />
                    </div>
                    <span>WOW Support</span>
                  </div>
                )}
                <p className={`text-sm ${message.sender === 'user' ? 'text-white' : 'text-gray-800'}`}>
                  {message.text}
                </p>
                <div className={`text-right text-xs mt-1 ${message.sender === 'user' ? 'text-white/70' : 'text-gray-500'}`}>
                  {message.time}
                </div>
              </div>
            </div>
          ))}
          
          {/* Typing indicator */}
          {isTyping && (
            <div className="mb-4 flex justify-start">
              <div className="max-w-[80%] rounded-lg p-3 bg-white shadow-sm rounded-tl-none">
                <div className="flex items-center text-gray-500">
                  <div className="bg-construction-orange text-white p-1 rounded-full mr-2">
                    <User className="h-3 w-3" />
                  </div>
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-gray-300 rounded-full animate-pulse"></div>
                    <div className="w-2 h-2 bg-gray-300 rounded-full animate-pulse delay-75"></div>
                    <div className="w-2 h-2 bg-gray-300 rounded-full animate-pulse delay-150"></div>
                  </div>
                </div>
              </div>
            </div>
          )}
          
          <div ref={messagesEndRef} />
        </div>
        
        {/* Input */}
        <form onSubmit={handleSendMessage} className="p-4 border-t flex items-center">
          <Input
            type="text"
            placeholder="Type your message..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="flex-1 mr-2"
          />
          <Button 
            type="submit" 
            size="icon"
            disabled={!input.trim()}
            className="bg-construction-orange hover:bg-construction-orange/90"
          >
            <Send className="h-4 w-4" />
          </Button>
        </form>
      </div>
    </>
  );
};

export default ChatWidget;
