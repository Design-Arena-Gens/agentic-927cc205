import { NextRequest, NextResponse } from 'next/server';

// Simple AI responses without external API
const generateResponse = (message: string): string => {
  const lowerMessage = message.toLowerCase();

  // Greetings
  if (lowerMessage.match(/^(hi|hello|hey|good morning|good afternoon|good evening)/)) {
    return "Hello! How can I help you today?";
  }

  // How are you
  if (lowerMessage.match(/(how are you|how're you|what's up|whats up)/)) {
    return "I'm doing great, thank you for asking! I'm here to help you with anything you need. What can I do for you?";
  }

  // Help
  if (lowerMessage.match(/(help|what can you do|capabilities)/)) {
    return "I can help you with:\n\n• Answering questions\n• Providing information\n• Having conversations\n• Helping with tasks\n• And much more!\n\nJust ask me anything!";
  }

  // Time/Date
  if (lowerMessage.match(/(what time|what's the time|current time)/)) {
    const now = new Date();
    return `The current time is ${now.toLocaleTimeString()}.`;
  }

  if (lowerMessage.match(/(what date|what's the date|today's date|current date)/)) {
    const now = new Date();
    return `Today is ${now.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}.`;
  }

  // Weather (mock)
  if (lowerMessage.match(/weather/)) {
    return "I don't have real-time weather data, but I can suggest checking your local weather service or app for current conditions!";
  }

  // Name
  if (lowerMessage.match(/(what's your name|your name|who are you)/)) {
    return "I'm your AI assistant! I'm here to help you with whatever you need.";
  }

  // Thank you
  if (lowerMessage.match(/(thank you|thanks|thank)/)) {
    return "You're welcome! Is there anything else I can help you with?";
  }

  // Bye
  if (lowerMessage.match(/^(bye|goodbye|see you|exit|quit)/)) {
    return "Goodbye! Feel free to come back anytime you need help. Have a great day!";
  }

  // Jokes
  if (lowerMessage.match(/(tell me a joke|joke|make me laugh)/)) {
    const jokes = [
      "Why don't scientists trust atoms? Because they make up everything!",
      "Why did the scarecrow win an award? Because he was outstanding in his field!",
      "What do you call a bear with no teeth? A gummy bear!",
      "Why don't eggs tell jokes? They'd crack each other up!",
      "What do you call a fake noodle? An impasta!"
    ];
    return jokes[Math.floor(Math.random() * jokes.length)];
  }

  // Math operations
  const mathMatch = lowerMessage.match(/(\d+)\s*([\+\-\*\/])\s*(\d+)/);
  if (mathMatch) {
    const [, num1, operator, num2] = mathMatch;
    const a = parseFloat(num1);
    const b = parseFloat(num2);
    let result;
    switch (operator) {
      case '+': result = a + b; break;
      case '-': result = a - b; break;
      case '*': result = a * b; break;
      case '/': result = b !== 0 ? a / b : 'Cannot divide by zero'; break;
    }
    return `The answer is: ${result}`;
  }

  // Questions about AI
  if (lowerMessage.match(/(are you (a |an )?ai|artificial intelligence|robot|bot)/)) {
    return "Yes, I'm an AI assistant designed to help you with various tasks and answer your questions!";
  }

  // Advice
  if (lowerMessage.match(/(advice|suggest|recommendation)/)) {
    return "I'd be happy to help! Could you tell me more about what you need advice on?";
  }

  // Information requests
  if (lowerMessage.match(/^(what is|what's|define|explain)/)) {
    return "That's an interesting question! I can provide general information, but for the most accurate and detailed answer, you might want to specify what aspect you're most interested in.";
  }

  // Default responses
  const defaultResponses = [
    "That's interesting! Tell me more about that.",
    "I understand. How can I help you with that?",
    "Thanks for sharing! Is there something specific you'd like help with?",
    "I see. What would you like to know more about?",
    "Interesting! Let me know if you have any questions.",
    "I'm here to help! What can I assist you with?",
  ];

  return defaultResponses[Math.floor(Math.random() * defaultResponses.length)];
};

export async function POST(request: NextRequest) {
  try {
    const { message } = await request.json();

    if (!message) {
      return NextResponse.json(
        { error: 'Message is required' },
        { status: 400 }
      );
    }

    // Simulate thinking delay
    await new Promise(resolve => setTimeout(resolve, 500 + Math.random() * 1000));

    const response = generateResponse(message);

    return NextResponse.json({ message: response });
  } catch (error) {
    console.error('Chat API error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
