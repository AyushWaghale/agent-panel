/**
 * Error Flow Fixture
 *
 * Simulates a pipeline with a failure and retry:
 *   1. Parse query
 *   2. Two parallel searches — one fails, retries, then succeeds
 *   3. Synthesis
 *   4. Run completes
 */
export const errorFixture = {
  metadata: {
    name: 'Error Flow',
    description: 'Research pipeline with a failed task, retry, and recovery',
  },
  events: [
    // ── Run Start ──
    {
      type: 'run:start',
      delay: 0,
      data: {
        id: 'run-002',
        query: 'Compare the performance of transformer vs. diffusion models in enterprise applications.',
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
      delay: 700,
      data: {
        taskId: 'parse-query',
        content: 'Identifying comparison axes: architecture type, performance metrics, enterprise use-cases.',
      },
    },
    {
      type: 'task:output',
      delay: 1100,
      data: {
        taskId: 'parse-query',
        content: 'Query decomposed into 2 model families and 4 comparison dimensions.',
        is_final: true,
      },
    },
    {
      type: 'task:complete',
      delay: 1300,
      data: { taskId: 'parse-query' },
    },

    // ── Tasks 2-3: Parallel Research ──
    {
      type: 'task:start',
      delay: 1700,
      data: {
        id: 'search-transformers',
        label: 'Research Transformer Models',
        agent: 'ResearchAgent',
        parallel_group: 'model-research',
        depends_on: ['parse-query'],
      },
    },
    {
      type: 'task:start',
      delay: 1800,
      data: {
        id: 'search-diffusion',
        label: 'Research Diffusion Models',
        agent: 'ResearchAgent',
        parallel_group: 'model-research',
        depends_on: ['parse-query'],
      },
    },

    // Transformer search — will FAIL then RETRY
    {
      type: 'task:thought',
      delay: 2200,
      data: {
        taskId: 'search-transformers',
        content: 'Connecting to academic database for transformer architecture papers...',
      },
    },
    {
      type: 'task:tool_call',
      delay: 2600,
      data: {
        taskId: 'search-transformers',
        name: 'semantic_scholar_search',
        args: { query: 'transformer models enterprise performance 2024', limit: 15 },
      },
    },
    {
      type: 'task:failed',
      delay: 3200,
      data: {
        taskId: 'search-transformers',
        error: 'API rate limit exceeded. Semantic Scholar returned 429.',
      },
    },
    {
      type: 'task:retry',
      delay: 3800,
      data: {
        taskId: 'search-transformers',
        reason: 'Retrying with exponential backoff (attempt 2/3).',
      },
    },
    {
      type: 'task:start',
      delay: 4200,
      data: {
        id: 'search-transformers',
        label: 'Research Transformer Models',
        agent: 'ResearchAgent',
        parallel_group: 'model-research',
        depends_on: ['parse-query'],
      },
    },
    {
      type: 'task:tool_call',
      delay: 4600,
      data: {
        taskId: 'search-transformers',
        name: 'semantic_scholar_search',
        args: { query: 'transformer models enterprise performance 2024', limit: 15, retry: true },
      },
    },
    {
      type: 'task:output',
      delay: 5200,
      data: {
        taskId: 'search-transformers',
        content: 'Found 11 papers on transformer performance in enterprise settings. GPT-4 class models show 40% improvement in code generation tasks.',
        is_final: true,
      },
    },
    {
      type: 'task:complete',
      delay: 5400,
      data: { taskId: 'search-transformers' },
    },

    // Diffusion search — succeeds normally
    {
      type: 'task:thought',
      delay: 2400,
      data: {
        taskId: 'search-diffusion',
        content: 'Searching for diffusion model benchmarks and enterprise deployment case studies.',
      },
    },
    {
      type: 'task:tool_call',
      delay: 2800,
      data: {
        taskId: 'search-diffusion',
        name: 'arxiv_search',
        args: { query: 'diffusion models enterprise applications', max_results: 15 },
      },
    },
    {
      type: 'task:output',
      delay: 3600,
      data: {
        taskId: 'search-diffusion',
        content: 'Located 9 papers. Diffusion models excel in image generation but face latency challenges in real-time enterprise workloads.',
        is_final: true,
      },
    },
    {
      type: 'task:complete',
      delay: 3800,
      data: { taskId: 'search-diffusion' },
    },

    // ── Task 4: Synthesize ──
    {
      type: 'task:start',
      delay: 5800,
      data: {
        id: 'synthesize',
        label: 'Synthesize Comparison',
        agent: 'SynthesisAgent',
        depends_on: ['search-transformers', 'search-diffusion'],
      },
    },
    {
      type: 'task:thought',
      delay: 6200,
      data: {
        taskId: 'synthesize',
        content: 'Comparing transformer and diffusion models across latency, accuracy, cost, and deployment complexity.',
      },
    },
    {
      type: 'task:output',
      delay: 6800,
      data: {
        taskId: 'synthesize',
        content: 'Preliminary comparison: Transformers lead in text/code tasks, diffusion models lead in image generation...',
        is_final: false,
      },
    },
    {
      type: 'task:output',
      delay: 7400,
      data: {
        taskId: 'synthesize',
        content: 'Full comparison complete. Transformers are preferred for NLP/code (lower latency, mature tooling). Diffusion models excel in creative/visual tasks but require 3-5x more compute for inference.',
        is_final: true,
      },
    },
    {
      type: 'task:complete',
      delay: 7600,
      data: { taskId: 'synthesize' },
    },

    // ── Run Complete ──
    {
      type: 'run:complete',
      delay: 8000,
      data: {
        output: {
          summary: 'Transformer models and diffusion models serve complementary roles in enterprise AI. Transformers dominate text-based tasks (NLP, code generation, reasoning) with mature deployment pipelines, lower inference latency (~100ms), and broad framework support. Diffusion models lead in image/video generation quality but face challenges with inference speed (2-10s per generation) and higher compute costs (3-5x). For enterprise adoption, transformers offer a more mature ecosystem with established fine-tuning workflows, while diffusion models are rapidly improving but still require specialized infrastructure. The emerging trend is hybrid architectures that combine both approaches.',
          citations: [
            { id: 1, text: 'Vaswani et al., "Attention Is All You Need," NeurIPS 2017 (foundational transformer reference).' },
            { id: 2, text: 'Ho et al., "Denoising Diffusion Probabilistic Models," NeurIPS 2020.' },
            { id: 3, text: 'Enterprise AI Benchmark Consortium, "Model Architecture Comparison 2024," EABC Technical Report.' },
          ],
        },
      },
    },
  ],
};
