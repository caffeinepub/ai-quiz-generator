import Map "mo:core/Map";
import Text "mo:core/Text";
import Runtime "mo:core/Runtime";
import Array "mo:core/Array";

actor {
  type Difficulty = {
    #easy;
    #medium;
    #hard;
  };

  type Question = {
    id : Nat;
    questionText : Text;
    options : [Text];
    correctAnswer : Nat;
    difficulty : Difficulty;
  };

  let questions = Map.empty<Nat, Question>();

  let initialQuestions = [
    {
      id = 1;
      questionText = "What is the primary purpose of supervised learning?";
      options = ["A. To find patterns in unlabeled data", "B. To learn from labeled data", "C. To minimize overfitting", "D. To generate new data"];
      correctAnswer = 1;
      difficulty = #easy;
    },
    {
      id = 2;
      questionText = "Which neural network is specifically designed for image processing?";
      options = ["A. Convolutional Neural Network", "B. Recurrent Neural Network", "C. Generative Adversarial Network", "D. Deep Belief Network"];
      correctAnswer = 0;
      difficulty = #medium;
    },
    {
      id = 3;
      questionText = "What does NLP stand for in the context of AI?";
      options = ["A. Neural Learning Process", "B. Natural Language Processing", "C. Network Learning Protocol", "D. Nonlinear Pattern Learning"];
      correctAnswer = 1;
      difficulty = #easy;
    },
    {
      id = 4;
      questionText = "Who is considered a pioneer in the field of AI and created the Turing Test?";
      options = ["A. John McCarthy", "B. Alan Turing", "C. Marvin Minsky", "D. Geoffrey Hinton"];
      correctAnswer = 1;
      difficulty = #easy;
    },
    {
      id = 5;
      questionText = "What type of learning uses rewards and punishments to train models?";
      options = ["A. Supervised Learning", "B. Unsupervised Learning", "C. Reinforcement Learning", "D. Deep Learning"];
      correctAnswer = 2;
      difficulty = #medium;
    },
  ];

  func initializeQuestions() {
    for (question in initialQuestions.values()) {
      questions.add(question.id, question);
    };
  };

  // Initialize questions on actor creation
  initializeQuestions();

  public query ({ caller }) func getQuestion(id : Nat) : async Question {
    switch (questions.get(id)) {
      case (null) { Runtime.trap("Question not found") };
      case (?question) { question };
    };
  };

  public query ({ caller }) func getQuestionsByDifficulty(difficulty : Difficulty) : async [Question] {
    let filtered = questions.values().toArray().filter(
      func(q) {
        q.difficulty == difficulty;
      }
    );
    filtered;
  };

  public query ({ caller }) func getAllQuestions() : async [Question] {
    questions.values().toArray();
  };
};
