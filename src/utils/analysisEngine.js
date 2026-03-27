const categories = [
  { name: 'Billing', keywords: ['bill', 'invoice', 'charge', 'money', 'payment', 'price', 'cost', 'subscription', 'refund', 'overcharged'] },
  { name: 'Technical', keywords: ['error', 'bug', 'crash', 'app', 'site', 'website', 'slow', 'loading', 'password', 'login', 'access', 'broken'] },
  { name: 'Product', keywords: ['quality', 'defective', 'broken', 'item', 'product', 'size', 'color', 'material', 'unboxing'] },
  { name: 'Service', keywords: ['wait', 'delivery', 'late', 'support', 'customer care', 'rude', 'agent', 'help', 'delay', 'shipping'] }
];

const negativeWords = [
  'bad', 'awful', 'terrible', 'worst', 'horrible', 'hate', 'stupid', 'garbage', 'broken', 'failed', 
  'problem', 'unhappy', 'dissatisfied', 'scam', 'poor', 'wrong', 'issue', 'fail', 'crash', 
  'crashing', 'bug', 'error', 'late', 'delayed', 'rude', 'disappointed', 'sucks', 'frustrated'
];

const positiveWords = [
  'good', 'great', 'excellent', 'amazing', 'love', 'happy', 'best', 'satisfied', 'thanks', 
  'perfect', 'responsive', 'awesome', 'helped', 'resolved', 'impressed', 'recommend', 'nice', 'helpful'
];

export const analyzeComplaint = (text) => {
  const lowerText = text.toLowerCase();
  
  // Categorization
  let topCategory = 'General';
  let maxMatches = 0;
  
  categories.forEach(cat => {
    let score = 0;
    cat.keywords.forEach(keyword => {
      const regex = new RegExp(`\\b${keyword}\\b`, 'gi');
      const count = (lowerText.match(regex) || []).length;
      score += count * 2;
      if (lowerText.includes(keyword)) score += 1;
    });

    if (score > maxMatches) {
      maxMatches = score;
      topCategory = cat.name;
    }
  });

  // Balanced Sentiment Analysis
  let negScore = 0;
  let posScore = 0;

  negativeWords.forEach(word => {
    const regex = new RegExp(`\\b${word}\\b`, 'gi');
    negScore += (lowerText.match(regex) || []).length * 2;
    if (lowerText.includes(word)) negScore += 0.5;
  });

  positiveWords.forEach(word => {
    const regex = new RegExp(`\\b${word}\\b`, 'gi');
    posScore += (lowerText.match(regex) || []).length * 2;
    if (lowerText.includes(word)) posScore += 0.5;
  });

  let sentiment = 'Neutral';
  const diff = posScore - negScore;

  if (diff < -1) sentiment = 'Negative';
  else if (diff > 1) sentiment = 'Positive';

  let confidence = 0.5 + (maxMatches * 0.05) + (Math.abs(diff) * 0.05);
  confidence = Math.min(confidence, 0.99);

  const summaries = {
    'Billing': 'Our system identified keywords related to financial transactions or pricing.',
    'Technical': 'This appears to be related to software performance or accessibility issues.',
    'Product': 'Keywords suggest feedback regarding physical product quality or attributes.',
    'Service': 'This feedback seems directed at logistics or customer support interactions.',
    'General': 'General feedback that doesn\'t fall into specific categories.'
  };

  return {
    category: topCategory,
    sentiment,
    confidence: Math.round(confidence * 100),
    summary: summaries[topCategory] || summaries['General']
  };
};
