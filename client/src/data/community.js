export const communityPosts = [
  {
    id: "post1",
    title: "Tips for managing iron overload",
    content: "I've been dealing with high ferritin levels and wanted to share some tips that have helped me. Regular monitoring and adjusting chelation therapy dosage has been crucial. Also, avoiding iron-rich foods and vitamin C supplements during meals has made a difference.",
    author: "Anonymous Patient",
    date: "2024-03-08",
    category: "Treatment",
    replies: [
      {
        id: "reply1",
        content: "Thank you for sharing! I've also found that spacing out my chelation medication throughout the day helps with absorption.",
        author: "Anonymous Patient",
        date: "2024-03-09"
      },
      {
        id: "reply2",
        content: "Great tips! I'd also recommend discussing any supplements with your doctor before taking them.",
        author: "Anonymous Doctor",
        date: "2024-03-10"
      }
    ],
    likes: 15
  },
  {
    id: "post2",
    title: "New to the community - Beta Thalassemia Major",
    content: "Hi everyone! I was recently diagnosed with Beta Thalassemia Major and I'm feeling overwhelmed. Can anyone share their experience with the first few months of treatment? What should I expect?",
    author: "Anonymous Patient",
    date: "2024-03-05",
    category: "Support",
    replies: [
      {
        id: "reply3",
        content: "Welcome to the community! The first few months can be challenging, but it gets easier. Regular transfusions will become part of your routine. Don't hesitate to ask questions here - we're all here to support each other.",
        author: "Anonymous Patient",
        date: "2024-03-06"
      },
      {
        id: "reply4",
        content: "I remember feeling the same way when I was first diagnosed. It's normal to feel overwhelmed. Take it one day at a time and lean on your support system.",
        author: "Anonymous Patient",
        date: "2024-03-07"
      }
    ],
    likes: 23
  },
  {
    id: "post3",
    title: "Exercise recommendations for thalassemia patients",
    content: "I'm looking for safe exercise recommendations. I want to stay active but I'm concerned about overexertion. What types of activities do others find beneficial?",
    author: "Anonymous Patient",
    date: "2024-03-03",
    category: "Lifestyle",
    replies: [
      {
        id: "reply5",
        content: "Walking and gentle yoga have been great for me. I avoid high-intensity workouts and always listen to my body. If I feel tired, I rest.",
        author: "Anonymous Patient",
        date: "2024-03-04"
      },
      {
        id: "reply6",
        content: "Swimming is excellent for thalassemia patients! It's low-impact and helps with cardiovascular health. Just make sure to check with your doctor first.",
        author: "Anonymous Doctor",
        date: "2024-03-05"
      }
    ],
    likes: 18
  },
  {
    id: "post4",
    title: "Blood donation awareness",
    content: "As someone who relies on blood transfusions, I want to express my gratitude to all blood donors. Your donations literally save lives. If you're eligible, please consider donating regularly.",
    author: "Anonymous Patient",
    date: "2024-03-01",
    category: "Awareness",
    replies: [
      {
        id: "reply7",
        content: "I'm a regular blood donor and it's heartwarming to hear this. I donate every 56 days and encourage others to do the same.",
        author: "Anonymous Donor",
        date: "2024-03-02"
      },
      {
        id: "reply8",
        content: "This post is so important! Blood donation is such a simple way to make a huge difference. Thank you for raising awareness.",
        author: "Anonymous Supporter",
        date: "2024-03-03"
      }
    ],
    likes: 45
  }
];

export const categories = [
  "Treatment",
  "Support",
  "Lifestyle",
  "Awareness",
  "General"
];

export const getPostsByCategory = (category) => {
  if (category === "All") return communityPosts;
  return communityPosts.filter(post => post.category === category);
}; 