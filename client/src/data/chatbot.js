export const chatbotResponses = {
  // General thalassemia questions
  "what is thalassemia": "Thalassemia is a genetic blood disorder that affects the body's ability to produce hemoglobin, the protein in red blood cells that carries oxygen. There are two main types: Alpha and Beta thalassemia, which can range from mild to severe.",
  
  "types of thalassemia": "There are two main types of thalassemia: Alpha thalassemia (affects alpha globin chains) and Beta thalassemia (affects beta globin chains). Each type has different severities: minor, intermedia, and major. Beta thalassemia major is the most severe form.",
  
  "thalassemia symptoms": "Common symptoms include fatigue, weakness, pale skin, jaundice, dark urine, slow growth in children, bone deformities, and enlarged spleen. Symptoms vary based on the type and severity of thalassemia.",
  
  // Treatment related
  "thalassemia treatment": "Treatment depends on the type and severity. For thalassemia major, regular blood transfusions are needed every 2-4 weeks. Iron chelation therapy is required to remove excess iron. Bone marrow transplantation may be an option for some patients.",
  
  "blood transfusion frequency": "For thalassemia major, blood transfusions are typically needed every 2-4 weeks to maintain hemoglobin levels above 9-10 g/dL. The frequency is determined by your doctor based on your individual needs.",
  
  "iron chelation therapy": "Iron chelation therapy removes excess iron that builds up from regular blood transfusions. Common medications include Deferasirox, Deferiprone, and Deferoxamine. Your doctor will prescribe the most appropriate option for you.",
  
  // Lifestyle and diet
  "diet for thalassemia": "A healthy diet is important. Avoid iron-rich foods like red meat, spinach, and fortified cereals. Include foods rich in folic acid like leafy greens and legumes. Stay hydrated and avoid alcohol. Always consult your doctor about dietary changes.",
  
  "exercise with thalassemia": "Light to moderate exercise is generally safe and beneficial. Walking, swimming, and gentle yoga are good options. Avoid high-intensity workouts and listen to your body. Stop if you feel tired or short of breath.",
  
  // Blood donation
  "blood donation eligibility": "To donate blood, you must be at least 17 years old, weigh at least 110 pounds, and be in good health. You cannot donate if you have certain medical conditions, recent surgeries, or are taking certain medications. Check with your local blood bank for specific requirements.",
  
  "how often can I donate blood": "You can donate whole blood every 56 days (8 weeks). Platelet donations can be made more frequently. Always wait the recommended time between donations to ensure your body has time to recover.",
  
  // Emergency information
  "emergency symptoms": "Seek immediate medical attention if you experience: severe shortness of breath, chest pain, severe fatigue, fainting, or signs of infection like fever. These could indicate complications that need urgent care.",
  
  // Support and community
  "support groups": "There are many thalassemia support groups and organizations that provide information, resources, and community support. Check with your hospital or search online for local and national thalassemia organizations.",
  
  // Default response
  "default": "I'm here to help with questions about thalassemia, blood management, and related topics. You can ask me about symptoms, treatments, lifestyle tips, blood donation, or emergency information. If I can't answer your question, please consult with your healthcare provider."
};

export const getChatbotResponse = (question) => {
  const lowerQuestion = question.toLowerCase();
  
  // Check for keyword matches
  for (const [key, response] of Object.entries(chatbotResponses)) {
    if (lowerQuestion.includes(key)) {
      return response;
    }
  }
  
  // Check for specific question patterns
  if (lowerQuestion.includes("what is") && lowerQuestion.includes("thalassemia")) {
    return chatbotResponses["what is thalassemia"];
  }
  
  if (lowerQuestion.includes("symptoms") || lowerQuestion.includes("signs")) {
    return chatbotResponses["thalassemia symptoms"];
  }
  
  if (lowerQuestion.includes("treatment") || lowerQuestion.includes("cure")) {
    return chatbotResponses["thalassemia treatment"];
  }
  
  if (lowerQuestion.includes("diet") || lowerQuestion.includes("food")) {
    return chatbotResponses["diet for thalassemia"];
  }
  
  if (lowerQuestion.includes("exercise") || lowerQuestion.includes("workout")) {
    return chatbotResponses["exercise with thalassemia"];
  }
  
  if (lowerQuestion.includes("donate") || lowerQuestion.includes("donation")) {
    return chatbotResponses["blood donation eligibility"];
  }
  
  if (lowerQuestion.includes("emergency") || lowerQuestion.includes("urgent")) {
    return chatbotResponses["emergency symptoms"];
  }
  
  // Return default response if no match found
  return chatbotResponses["default"];
};

export const suggestedQuestions = [
  "What is thalassemia?",
  "What are the symptoms?",
  "How is thalassemia treated?",
  "What should I eat?",
  "Can I exercise?",
  "How often can I donate blood?",
  "What are emergency symptoms?"
]; 