export interface Question {
  title: string;
  options: string[];
  correctAnswer: string;
}

export const questions: Question[] = [
  { title: "What is the capital of France?", options: ["Berlin", "Madrid", "Paris", "Rome"], correctAnswer: "Paris" },
  { title: "Which planet is known as the Red Planet?", options: ["Earth", "Mars", "Jupiter", "Venus"], correctAnswer: "Mars" },
  { title: "What is 2 + 2?", options: ["3", "4", "5", "6"], correctAnswer: "4" },
  { title: "Who wrote 'Hamlet'?", options: ["Charles Dickens", "William Shakespeare", "Mark Twain", "Leo Tolstoy"], correctAnswer: "William Shakespeare" },
  { title: "What is the largest ocean?", options: ["Atlantic", "Indian", "Pacific", "Arctic"], correctAnswer: "Pacific" },

  // { title: "Which country is known as the Land of the Rising Sun?", options: ["China", "Japan", "Thailand", "Korea"], correctAnswer: "Japan" },
  // { title: "What is H2O commonly known as?", options: ["Oxygen", "Hydrogen", "Water", "Salt"], correctAnswer: "Water" },
  // { title: "Which gas do plants absorb?", options: ["Oxygen", "Carbon Dioxide", "Nitrogen", "Helium"], correctAnswer: "Carbon Dioxide" },
  // { title: "What is 10 x 10?", options: ["50", "100", "150", "200"], correctAnswer: "100" },
  // { title: "Which animal is called King of the Jungle?", options: ["Tiger", "Elephant", "Lion", "Bear"], correctAnswer: "Lion" },

  // { title: "Which continent is the Sahara Desert in?", options: ["Asia", "Africa", "Australia", "Europe"], correctAnswer: "Africa" },
  // { title: "What is the boiling point of water?", options: ["90°C", "100°C", "120°C", "80°C"], correctAnswer: "100°C" },
  // { title: "Which is the smallest prime number?", options: ["0", "1", "2", "3"], correctAnswer: "2" },
  // { title: "Which color do you get by mixing red and white?", options: ["Pink", "Purple", "Orange", "Brown"], correctAnswer: "Pink" },
  // { title: "Which organ pumps blood?", options: ["Lungs", "Brain", "Heart", "Liver"], correctAnswer: "Heart" },

  // { title: "What is the national animal of India?", options: ["Lion", "Elephant", "Tiger", "Peacock"], correctAnswer: "Tiger" },
  // { title: "Which festival is known as the Festival of Lights?", options: ["Holi", "Diwali", "Eid", "Christmas"], correctAnswer: "Diwali" },
  // { title: "How many days are in a week?", options: ["5", "6", "7", "8"], correctAnswer: "7" },
  // { title: "Which shape has three sides?", options: ["Square", "Triangle", "Circle", "Rectangle"], correctAnswer: "Triangle" },
  // { title: "Which bird can fly the highest?", options: ["Eagle", "Parrot", "Crow", "Sparrow"], correctAnswer: "Eagle" },

  // { title: "Which is the longest river in the world?", options: ["Amazon", "Nile", "Ganga", "Yangtze"], correctAnswer: "Nile" },
  // { title: "What is 5 x 6?", options: ["11", "30", "25", "35"], correctAnswer: "30" },
  // { title: "Which planet is closest to the sun?", options: ["Venus", "Earth", "Mercury", "Mars"], correctAnswer: "Mercury" },
  // { title: "Which metal is liquid at room temperature?", options: ["Iron", "Mercury", "Gold", "Silver"], correctAnswer: "Mercury" },
  // { title: "Which sport uses a bat and ball?", options: ["Football", "Cricket", "Hockey", "Tennis"], correctAnswer: "Cricket" },

  // { title: "Which country invented pizza?", options: ["France", "Italy", "USA", "Spain"], correctAnswer: "Italy" },
  // { title: "Which instrument has keys, pedals, and strings?", options: ["Guitar", "Piano", "Drum", "Violin"], correctAnswer: "Piano" },
  // { title: "What is the square root of 64?", options: ["6", "7", "8", "9"], correctAnswer: "8" },
  // { title: "Which is the fastest land animal?", options: ["Lion", "Cheetah", "Horse", "Tiger"], correctAnswer: "Cheetah" },
  // { title: "Which part of the plant conducts photosynthesis?", options: ["Root", "Stem", "Leaf", "Flower"], correctAnswer: "Leaf" },

  // { title: "Which country has the Eiffel Tower?", options: ["Germany", "France", "Italy", "UK"], correctAnswer: "France" },
  // { title: "Which blood cells fight infection?", options: ["Red", "White", "Platelets", "Plasma"], correctAnswer: "White" },
  // { title: "Which is the largest mammal?", options: ["Elephant", "Blue Whale", "Giraffe", "Shark"], correctAnswer: "Blue Whale" },
  // { title: "What is 9 x 9?", options: ["72", "81", "99", "90"], correctAnswer: "81" },
  // { title: "Which gas do humans need to breathe?", options: ["Nitrogen", "Oxygen", "Carbon Dioxide", "Helium"], correctAnswer: "Oxygen" },

  // { title: "Which is the capital of India?", options: ["Mumbai", "Delhi", "Kolkata", "Chennai"], correctAnswer: "Delhi" },
  // { title: "Which festival uses colors?", options: ["Diwali", "Holi", "Eid", "Christmas"], correctAnswer: "Holi" },
  // { title: "How many hours are in a day?", options: ["12", "24", "36", "48"], correctAnswer: "24" },
  // { title: "Which shape is round?", options: ["Square", "Triangle", "Circle", "Rectangle"], correctAnswer: "Circle" },
  // { title: "Which animal lives in water?", options: ["Dog", "Cat", "Fish", "Horse"], correctAnswer: "Fish" },

  // { title: "Which is the tallest mountain?", options: ["K2", "Everest", "Kangchenjunga", "Makalu"], correctAnswer: "Everest" },
  // { title: "What is 7 x 8?", options: ["54", "56", "58", "60"], correctAnswer: "56" },
  // { title: "Which planet is known for its rings?", options: ["Earth", "Saturn", "Mars", "Venus"], correctAnswer: "Saturn" },
  // { title: "Which vitamin do we get from sunlight?", options: ["A", "B", "C", "D"], correctAnswer: "D" },
  // { title: "Which direction does the sun rise?", options: ["North", "South", "East", "West"], correctAnswer: "East" },

  // { title: "Which animal is the largest land animal?", options: ["Elephant", "Giraffe", "Hippo", "Rhino"], correctAnswer: "Elephant" },
  // { title: "What is 100 divided by 10?", options: ["5", "10", "20", "50"], correctAnswer: "10" },
  // { title: "Which fruit is yellow?", options: ["Apple", "Banana", "Grapes", "Orange"], correctAnswer: "Banana" },
  // { title: "Which is a programming language?", options: ["HTML", "CSS", "JavaScript", "All of these"], correctAnswer: "All of these" },
  // { title: "Which device is used to call people?", options: ["TV", "Phone", "Radio", "Camera"], correctAnswer: "Phone" },
];