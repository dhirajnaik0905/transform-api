const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());

app.post('/api/transform', (req, res) => {
  const sentence = req.body.sentence;
  const words = sentence.toLowerCase().split(' ');
  const uniqueWords = [...new Set(words)];
  const reversedSentence = words.reverse().join(' ');

  res.json({
    word_count: words.length,
    unique_words: uniqueWords,
    reversed_sentence: reversedSentence
  });
});

app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});