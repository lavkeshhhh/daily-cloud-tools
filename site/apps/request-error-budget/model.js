'use strict';

const dailyTool = {
  "slug": "request-error-budget",
  "title": "Request Error Budget",
  "category": "Reliability",
  "summary": "Calculate how many failed requests an observed traffic window can absorb at a chosen success target.",
  "assumption": "Counts are for one closed measurement window. The success target is entered in basis points, so 9990 means 99.90 percent.",
  "inputs": [
    {
      "key": "total",
      "label": "Requests in window",
      "value": 150000,
      "min": 1,
      "integer": true
    },
    {
      "key": "errors",
      "label": "Failed requests",
      "value": 80,
      "min": 0,
      "integer": true
    },
    {
      "key": "target",
      "label": "Success target (basis points)",
      "value": 9990,
      "min": 0,
      "integer": true
    }
  ],
  "outputs": [
    {
      "key": "allow",
      "label": "Allowed failures",
      "unit": "requests"
    },
    {
      "key": "remaining",
      "label": "Budget remaining",
      "unit": "requests"
    },
    {
      "key": "success",
      "label": "Observed success",
      "unit": "%"
    }
  ]
};

const solve = ({total,errors,target})=>{if(target>10000||errors>total)throw Error('Use at most 10000 basis points and no more failures than requests.');const allow=Math.floor(total*(10000-target)/10000);return {allow,remaining:allow-errors,success:100*(total-errors)/total};};

const runTool = function runCalculator(values) {
  const inputs = {};
  for (const field of dailyTool.inputs) {
    const value = values[field.key] === undefined ? field.value : values[field.key];
    if (typeof value !== 'number' || !Number.isFinite(value) || value < field.min ||
        Math.abs(value) > Number.MAX_SAFE_INTEGER || (field.integer && !Number.isSafeInteger(value))) {
      throw Error('Enter a valid '+(field.integer?'whole number':'number')+' for '+field.label+'.');
    }
    inputs[field.key] = value;
  }
  const result = solve(inputs);
  if (Object.values(result).some(n => n !== null && !Number.isFinite(n))) throw Error('The result exceeds the numeric range.');
  return result;
};

if(typeof module!=='undefined') {
  module.exports={dailyTool,runTool};
  if(require.main===module) {
    try { console.log(JSON.stringify(runTool(JSON.parse(process.argv[2] || '{}')),null,2)); }
    catch(error) { console.error(error.message); process.exitCode=1; }
  }
}
