const fetch = require('node-fetch');
const Employee = require('../models/Employee');

// Build a detailed prompt based on employee data
const buildPrompt = (employees) => {
  const employeeDetails = employees
    .map(
      (emp, i) =>
        `Employee ${i + 1}:
  - Name: ${emp.name}
  - Department: ${emp.department}
  - Skills: ${emp.skills.join(', ') || 'None listed'}
  - Performance Score: ${emp.performanceScore}/100
  - Years of Experience: ${emp.experience}`
    )
    .join('\n\n');

  return `You are an expert HR analyst. Analyze the following employee data and provide:
1. Promotion recommendations (for high performers with score >= 80)
2. Training suggestions (for employees with score < 70 or missing key skills)
3. Employee ranking from best to least performing
4. Specific AI feedback for each employee

Employee Data:
${employeeDetails}

Provide structured, actionable recommendations for each employee. Be specific about which skills they should develop and why. Format your response clearly with sections for each employee.`;
};

// @desc    Generate AI recommendations for employees
// @route   POST /api/ai/recommend
// @access  Private
const getRecommendations = async (req, res, next) => {
  try {
    const { employeeIds } = req.body;

    let employees;
    if (employeeIds && employeeIds.length > 0) {
      employees = await Employee.find({ _id: { $in: employeeIds } });
    } else {
      // Default: use all employees
      employees = await Employee.find().sort({ performanceScore: -1 });
    }

    if (!employees || employees.length === 0) {
      return res.status(404).json({ message: 'No employees found for analysis' });
    }

    const prompt = buildPrompt(employees);

    const apiKey = process.env.OPENROUTER_API_KEY;
    const baseUrl = process.env.OPENROUTER_BASE_URL || 'https://openrouter.ai/api/v1';
    const model = process.env.AI_MODEL || 'openai/gpt-3.5-turbo';

    if (!apiKey) {
      return res.status(500).json({ message: 'AI API key not configured' });
    }

    const aiResponse = await fetch(`${baseUrl}/chat/completions`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': 'http://localhost:3000',
        'X-Title': 'Employee Analytics System',
      },
      body: JSON.stringify({
        model,
        messages: [
          {
            role: 'system',
            content:
              'You are an expert HR analyst specializing in employee performance evaluation and career development.',
          },
          {
            role: 'user',
            content: prompt,
          },
        ],
        max_tokens: 2000,
        temperature: 0.7,
      }),
    });

    if (!aiResponse.ok) {
      const errorData = await aiResponse.json();
      throw new Error(errorData.error?.message || 'AI API request failed');
    }

    const data = await aiResponse.json();
    const recommendation = data.choices?.[0]?.message?.content;

    if (!recommendation) {
      throw new Error('No recommendation received from AI');
    }

    res.json({
      recommendation,
      employeesAnalyzed: employees.length,
      employees: employees.map((e) => ({
        _id: e._id,
        name: e.name,
        department: e.department,
        performanceScore: e.performanceScore,
      })),
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { getRecommendations };
