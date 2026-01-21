// const { spawnSync } = require('child_process');

// const extractEmbedding = (imageUrl) => {
//   const result = spawnSync(
//     'python3',
//     ['face-verification/extract_embedding_single.py', imageUrl],
//     { encoding: 'utf-8' }
//   );

//   if (result.error) {
//     throw result.error;
//   }

//   if (!result.stdout) {
//     throw new Error('Python script did not return stdout');
//   }

//   const parsed = JSON.parse(result.stdout);
//   return parsed.embedding;
// };

// module.exports = { extractEmbedding };


const { spawnSync } = require('child_process');

const extractEmbedding = (imageUrl) => {
  const result = spawnSync(
    'python3',
    ['face-verification/extract_embedding_single.py', imageUrl],
    { encoding: 'utf-8' }
  );

  console.log("🐍 Python stdout:", result.stdout);
  console.log("🐍 Python stderr:", result.stderr);

  if (result.error) {
    throw result.error;
  }

  if (!result.stdout || result.stdout.trim() === '') {
    throw new Error('Python script did not return stdout');
  }

  let parsed;
  try {
    parsed = JSON.parse(result.stdout);
  } catch (err) {
    throw new Error('Python output is not valid JSON');
  }

  return parsed.embedding;
};

module.exports = { extractEmbedding };
