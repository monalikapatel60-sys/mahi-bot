import React, { useState, useEffect, useRef } from 'react';
import { Vote, Calendar, UserCheck, FileText, ChevronRight, Info } from 'lucide-react';
import ChatWindow from './components/ChatWindow';
import Footer from './components/Footer';
import './App.css';

const BOT_RESPONSES = {
  GREETING: {
    text: "Hello. I'm your Election Assistant. How can I help you today?",
    actions: [
      { id: 'registration', label: 'Registration', icon: Vote },
      { id: 'timeline', label: 'Timeline', icon: Calendar },
      { id: 'eligibility', label: 'Eligibility', icon: UserCheck },
      { id: 'documents', label: 'Documents', icon: FileText }
    ]
  },
  REGISTRATION: {
    text: "To register, fill out Form 6 on voters.eci.gov.in. Your EPIC card will follow via post.",
    actions: [
      { id: 'form6', label: 'Form 6 Info', icon: Info },
      { id: 'epic', label: 'EPIC Status', icon: ChevronRight }
    ]
  },
  TIMELINE: {
    text: "2026 State Elections:\n- Jan: Final Rolls\n- Feb: Nominations\n- Mar/Apr: Polling",
    actions: [
      { id: 'initial', label: 'Menu', icon: ChevronRight }
    ]
  },
  ELIGIBILITY: {
    text: "Requirements:\n1. Indian Citizen\n2. 18+ years old\n3. Local Resident",
    actions: [
      { id: 'initial', label: 'Menu', icon: ChevronRight }
    ]
  },
  DOCUMENTS: {
    text: "Needed:\n- ID Proof\n- Address Proof\n- Age Proof\n- Photo",
    actions: [
      { id: 'initial', label: 'Menu', icon: ChevronRight }
    ]
  }
};

const KEYWORDS = [
  { words: ['eligible', 'eligibility', 'age', '18'], response: 'ELIGIBILITY' },
  { words: ['register', 'apply', 'form 6', 'registration'], response: 'REGISTRATION' },
  { words: ['date', 'timeline', 'when', 'election'], response: 'TIMELINE' },
  { words: ['document', 'proof'], response: 'DOCUMENTS' }
];

function App() {
  const [messages, setMessages] = useState([
    { type: 'bot', text: BOT_RESPONSES.GREETING.text, actions: BOT_RESPONSES.GREETING.actions, time: 'Just now' }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSend = (e) => {
    if (e) e.preventDefault();
    if (!inputValue.trim()) return;

    const userMessage = inputValue.trim();
    addMessage('user', userMessage);
    setInputValue('');
    processUserInput(userMessage);
  };

  const addMessage = (type, text, actions = null) => {
    const newMessage = {
      type,
      text,
      actions,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setMessages(prev => [...prev, newMessage]);
  };

  const processUserInput = (input) => {
    setIsTyping(true);
    setTimeout(() => {
      const lowerInput = input.toLowerCase();
      let foundResponse = null;

      for (const item of KEYWORDS) {
        if (item.words.some(word => lowerInput.includes(word))) {
          foundResponse = BOT_RESPONSES[item.response];
          break;
        }
      }

      if (foundResponse) {
        addMessage('bot', foundResponse.text, foundResponse.actions);
      } else {
        addMessage('bot', "I can help with registration, eligibility, or timelines. Select an option below:", BOT_RESPONSES.GREETING.actions);
      }
      setIsTyping(false);
    }, 1000);
  };

  const handleActionClick = (actionId) => {
    let response = null;
    let label = "";

    switch (actionId) {
      case 'registration': response = BOT_RESPONSES.REGISTRATION; label = "Registration"; break;
      case 'timeline': response = BOT_RESPONSES.TIMELINE; label = "Timeline"; break;
      case 'eligibility': response = BOT_RESPONSES.ELIGIBILITY; label = "Eligibility"; break;
      case 'documents': response = BOT_RESPONSES.DOCUMENTS; label = "Documents"; break;
      case 'form6': 
        addMessage('user', "Form 6 Info");
        setTimeout(() => addMessage('bot', "Form 6 is for new voters. Apply online with ID and address proof.", [{ id: 'initial', label: 'Menu', icon: ChevronRight }]), 500);
        return;
      case 'epic':
        addMessage('user', "EPIC Status");
        setTimeout(() => addMessage('bot', "Track your status on NVSP using your reference ID.", [{ id: 'initial', label: 'Menu', icon: ChevronRight }]), 500);
        return;
      case 'initial': response = BOT_RESPONSES.GREETING; label = "Menu"; break;
      default: return;
    }

    if (response) {
      addMessage('user', label);
      setIsTyping(true);
      setTimeout(() => {
        addMessage('bot', response.text, response.actions);
        setIsTyping(false);
      }, 600);
    }
  };

  return (
    <div id="root">
      <ChatWindow 
        messages={messages}
        inputValue={inputValue}
        setInputValue={setInputValue}
        onSend={handleSend}
        onActionClick={handleActionClick}
        isTyping={isTyping}
        messagesEndRef={messagesEndRef}
      />
      <Footer />
    </div>
  );
}

export default App;
