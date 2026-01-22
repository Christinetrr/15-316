import { Router } from 'express';
import { VM } from 'vm2';

const router = Router();

// Execute code safely
router.post('/', (req, res) => {
  const { code, testCases } = req.body;

  if (!code || !testCases || !Array.isArray(testCases)) {
    return res.status(400).json({ error: 'code and testCases array are required' });
  }

  try {
    const results = testCases.map((testCase: any, index: number) => {
      try {
        // Create a new VM for each test case
        const vm = new VM({
          timeout: 5000,
          sandbox: {},
        });

        // Prepare the code with test case
        let testCode = code;
        
        // Try to extract function name and call it with test case input
        const functionMatch = code.match(/function\s+(\w+)/);
        if (functionMatch) {
          const functionName = functionMatch[1];
          
          // For simple test cases with inputValue
          if (testCase.inputValue) {
            const input = testCase.inputValue;
            const callCode = `\n\nconst result = ${functionName}(${JSON.stringify(input.nums || input.prices || input.s || input)});\nresult;`;
            testCode = code + callCode;
          } else {
            // Fallback: just return the function
            testCode = code;
          }
        }

        const result = vm.run(testCode);
        
        // Compare results
        const expected = testCase.expectedValue !== undefined 
          ? testCase.expectedValue 
          : testCase.expectedOutput;
        
        const passed = JSON.stringify(result) === JSON.stringify(expected) ||
                      String(result) === String(expected);

        return {
          testCase: index + 1,
          passed,
          input: testCase.input,
          expected: expected,
          actual: result,
          error: null,
        };
      } catch (error: any) {
        return {
          testCase: index + 1,
          passed: false,
          input: testCase.input,
          expected: testCase.expectedValue || testCase.expectedOutput,
          actual: null,
          error: error.message || 'Execution error',
        };
      }
    });

    const allPassed = results.every((r: any) => r.passed);
    const passedCount = results.filter((r: any) => r.passed).length;

    res.json({
      success: allPassed,
      results,
      summary: {
        total: testCases.length,
        passed: passedCount,
        failed: testCases.length - passedCount,
      },
    });
  } catch (error: any) {
    res.status(500).json({
      error: 'Code execution failed',
      message: error.message,
    });
  }
});

export default router;

