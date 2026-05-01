/**
 * Success Flow Fixture
 *
 * Simulates a complete research pipeline:
 *   1. Parse query
 *   2. Three parallel searches (one gets cancelled with "sufficient_data")
 *   3. Synthesis with partial streaming outputs
 *   4. Citation generation
 *   5. Run completes with final output
 */
export const successFixture = {
  metadata: {
    name: 'Success Flow',
    description: 'Full research pipeline with parallel search, cancellation, and synthesis',
  },
  events: [
    // ── Run Start ──
    {
      type: 'run:start',
      delay: 0,
      data: {
        id: 'run-001',
        query: 'What are the key trends and risks in AI investment for 2024?',
      },
    },

    // ── Task 1: Parse Query ──
    {
      type: 'task:start',
      delay: 400,
      data: {
        id: 'parse-query',
        label: 'Parse Research Query',
        agent: 'QueryParser',
      },
    },
    {
      type: 'task:thought',
      delay: 800,
      data: {
        taskId: 'parse-query',
        content: 'Breaking down the query into sub-topics: AI trends, investment patterns, risk factors, and 2024 outlook.',
      },
    },
    {
      type: 'task:output',
      delay: 1200,
      data: {
        taskId: 'parse-query',
        content: 'Identified 3 research axes: (1) technology trends, (2) investment flows, (3) risk assessment.',
        is_final: true,
      },
    },
    {
      type: 'task:complete',
      delay: 1400,
      data: { taskId: 'parse-query' },
    },

    // ── Tasks 2-4: Parallel Research Group ──
    {
      type: 'task:start',
      delay: 1800,
      data: {
        id: 'search-academic',
        label: 'Search Academic Papers',
        agent: 'ResearchAgent',
        parallel_group: 'research',
        depends_on: ['parse-query'],
      },
    },
    {
      type: 'task:start',
      delay: 1900,
      data: {
        id: 'search-news',
        label: 'Search News & Reports',
        agent: 'ResearchAgent',
        parallel_group: 'research',
        depends_on: ['parse-query'],
      },
    },
    {
      type: 'task:start',
      delay: 2000,
      data: {
        id: 'search-market',
        label: 'Search Market Data',
        agent: 'DataAgent',
        parallel_group: 'research',
        depends_on: ['parse-query'],
      },
    },

    // Academic search progress
    {
      type: 'task:thought',
      delay: 2400,
      data: {
        taskId: 'search-academic',
        content: 'Querying arxiv and semantic scholar for recent AI investment analysis papers.',
      },
    },
    {
      type: 'task:tool_call',
      delay: 2800,
      data: {
        taskId: 'search-academic',
        name: 'semantic_scholar_search',
        args: { query: 'AI investment trends 2024', limit: 20 },
      },
    },
    {
      type: 'task:output',
      delay: 3400,
      data: {
        taskId: 'search-academic',
        content: 'Found 14 relevant papers. Key themes emerging: generative AI dominance, compute infrastructure investment...',
        is_final: false,
      },
    },
    {
      type: 'task:output',
      delay: 4000,
      data: {
        taskId: 'search-academic',
        content: 'Analysis complete. 14 papers reviewed covering: (1) $200B+ in generative AI investment, (2) semiconductor supply chain risks, (3) regulatory uncertainty in EU/US markets, (4) emerging open-source model economics.',
        is_final: true,
      },
    },
    {
      type: 'task:complete',
      delay: 4200,
      data: { taskId: 'search-academic' },
    },

    // News search progress
    {
      type: 'task:thought',
      delay: 2600,
      data: {
        taskId: 'search-news',
        content: 'Scanning Reuters, Bloomberg, and TechCrunch for recent AI investment coverage.',
      },
    },
    {
      type: 'task:tool_call',
      delay: 3000,
      data: {
        taskId: 'search-news',
        name: 'news_api_search',
        args: { query: 'AI investment 2024', sources: 'reuters,bloomberg,techcrunch' },
      },
    },
    {
      type: 'task:output',
      delay: 3800,
      data: {
        taskId: 'search-news',
        content: 'Retrieved 23 articles. Notable: Microsoft\'s $10B OpenAI deal, Google DeepMind expansion, startup funding patterns...',
        is_final: false,
      },
    },
    {
      type: 'task:output',
      delay: 4400,
      data: {
        taskId: 'search-news',
        content: '23 articles analyzed. Key findings: record VC funding ($28.5B in Q1-Q3), mega-round concentration (top 5 deals = 60% of funding), enterprise adoption acceleration, and talent cost inflation.',
        is_final: true,
      },
    },
    {
      type: 'task:complete',
      delay: 4600,
      data: { taskId: 'search-news' },
    },

    // Market data search — cancelled
    {
      type: 'task:tool_call',
      delay: 2900,
      data: {
        taskId: 'search-market',
        name: 'market_data_api',
        args: { sector: 'AI/ML', metrics: ['funding', 'valuation', 'exits'] },
      },
    },
    {
      type: 'task:cancelled',
      delay: 4800,
      data: {
        taskId: 'search-market',
        reason: 'sufficient_data',
      },
    },

    // ── Task 5: Synthesize ──
    {
      type: 'task:start',
      delay: 5200,
      data: {
        id: 'synthesize',
        label: 'Synthesize Findings',
        agent: 'SynthesisAgent',
        depends_on: ['search-academic', 'search-news'],
      },
    },
    {
      type: 'task:thought',
      delay: 5600,
      data: {
        taskId: 'synthesize',
        content: 'Cross-referencing academic findings with news data to identify consensus trends and divergent signals.',
      },
    },
    {
      type: 'task:output',
      delay: 6200,
      data: {
        taskId: 'synthesize',
        content: 'Trend 1: Generative AI dominates investment, with $200B+ committed globally...',
        is_final: false,
      },
    },
    {
      type: 'task:output',
      delay: 6800,
      data: {
        taskId: 'synthesize',
        content: 'Trend 1: Generative AI dominates investment ($200B+). Trend 2: Compute infrastructure is the bottleneck. Trend 3: Regulatory risk is the top concern for institutional investors...',
        is_final: false,
      },
    },
    {
      type: 'task:output',
      delay: 7400,
      data: {
        taskId: 'synthesize',
        content: 'Synthesis complete. Identified 4 major trends and 3 key risk factors across 37 sources. High confidence in findings due to source agreement.',
        is_final: true,
      },
    },
    {
      type: 'task:complete',
      delay: 7600,
      data: { taskId: 'synthesize' },
    },

    // ── Task 6: Generate Citations ──
    {
      type: 'task:start',
      delay: 8000,
      data: {
        id: 'generate-citations',
        label: 'Generate Citations',
        agent: 'CitationAgent',
        depends_on: ['synthesize'],
      },
    },
    {
      type: 'task:tool_call',
      delay: 8400,
      data: {
        taskId: 'generate-citations',
        name: 'format_citations',
        args: { style: 'APA', count: 8 },
      },
    },
    {
      type: 'task:complete',
      delay: 8800,
      data: { taskId: 'generate-citations' },
    },

    // ── Run Complete ──
    {
      type: 'run:complete',
      delay: 9200,
      data: {
        output: {
          summary: 'AI investment in 2024 is characterized by unprecedented capital concentration in generative AI, with over $200B committed globally. The market shows four major trends: (1) Generative AI dominance with large language models attracting 70% of all AI funding, (2) Critical compute infrastructure bottleneck driving up costs for GPU clusters and cloud compute, (3) Record venture capital activity with $28.5B deployed in Q1-Q3 across 340+ deals, and (4) Accelerating enterprise adoption pushing AI from pilot to production. Key risks include regulatory uncertainty (EU AI Act, US executive orders), semiconductor supply chain concentration, talent cost inflation (senior ML engineers commanding $500K+ packages), and market valuation concerns with top AI companies trading at 50-100x revenue multiples.',
          citations: [
            { id: 1, text: 'Zhang et al., "Global AI Investment Landscape 2024," Journal of Financial Technology, Vol. 12, 2024.' },
            { id: 2, text: 'Bloomberg Intelligence, "AI Funding Tracker Q3 2024," Bloomberg LP, October 2024.' },
            { id: 3, text: 'McKinsey & Company, "The State of AI in 2024," McKinsey Global Institute Report, 2024.' },
            { id: 4, text: 'CB Insights, "State of AI Report Q3 2024," CB Insights Research, 2024.' },
            { id: 5, text: 'Stanford HAI, "AI Index Report 2024," Stanford University, April 2024.' },
          ],
        },
      },
    },
  ],
};
