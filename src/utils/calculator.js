// 计算MBTI结果的工具函数

export function calculateResult(answers) {
  const scores = { E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0 };
  
  answers.forEach(({ dimension, score }) => {
    if (dimension === 'EI') {
      if (score === 1) scores.E++; else scores.I++;
    } else if (dimension === 'SN') {
      if (score === 1) scores.S++; else scores.N++;
    } else if (dimension === 'TF') {
      if (score === 1) scores.T++; else scores.F++;
    } else if (dimension === 'JP') {
      if (score === 1) scores.J++; else scores.P++;
    }
  });

  const type = [
    scores.E >= scores.I ? 'E' : 'I',
    scores.S >= scores.N ? 'S' : 'N',
    scores.T >= scores.F ? 'T' : 'F',
    scores.J >= scores.P ? 'J' : 'P',
  ].join('');

  // 计算每个维度的百分比
  const percentages = {
    EI: Math.round((Math.max(scores.E, scores.I) / 15) * 100),
    SN: Math.round((Math.max(scores.S, scores.N) / 15) * 100),
    TF: Math.round((Math.max(scores.T, scores.F) / 15) * 100),
    JP: Math.round((Math.max(scores.J, scores.P) / 15) * 100),
  };

  return { type, scores, percentages };
}
