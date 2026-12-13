// New sources are appended after the original course catalog (IDs 0–34).
const additionalCourses = [
  ['NumPy documentation', 'https://numpy.org/doc/stable/', 0],
  ['Hugging Face Transformers documentation', 'https://huggingface.co/docs/transformers/en/', 0],
  ['FastAPI documentation', 'https://fastapi.tiangolo.com/', 0],
  ['Docker documentation', 'https://docs.docker.com/', 0],
  ['GitHub Docs', 'https://docs.github.com/en', 0],
  ['Kubernetes documentation', 'https://kubernetes.io/docs/', 0],
  ['Google Site Reliability Engineering', 'https://sre.google/books/', 0],
  ['vLLM documentation', 'https://docs.vllm.ai/en/latest/', 0],
  ['Microsoft Learn · Azure architecture and search', 'https://learn.microsoft.com/en-us/azure/architecture/', 0],
  ['Agent2Agent (A2A) Protocol specification', 'https://a2a-protocol.org/latest/specification/', 0],
];

const [numpyDocs, transformersDocs, fastapiDocs, dockerDocs, githubDocs, kubernetesDocs, googleSre, vllmDocs, azureArchitecture, a2aSpec] =
  additionalCourses.map((_, index) => 35 + index);

// Each entry names the location as it appears in the provider's material.
const weeklyResources = [
  [ // Week 1
    [numpyDocs, 'API reference → numpy.dot', 'https://numpy.org/doc/stable/reference/generated/numpy.dot.html'],
    [numpyDocs, 'Linear algebra → numpy.linalg.norm', 'https://numpy.org/doc/stable/reference/generated/numpy.linalg.norm.html'],
  ],
  [ // Week 2
    [13, 'Section 3.1 · Cross-validation: evaluating estimator performance', 'https://scikit-learn.org/stable/modules/cross_validation.html'],
    [13, 'Section 3.4 · Metrics and scoring: quantifying the quality of predictions', 'https://scikit-learn.org/stable/modules/model_evaluation.html'],
  ],
  [ // Week 3
    [12, 'Learn the Basics → Automatic Differentiation with torch.autograd', 'https://docs.pytorch.org/tutorials/beginner/basics/autogradqs_tutorial.html'],
    [12, 'Learn the Basics → Optimizing Model Parameters', 'https://docs.pytorch.org/tutorials/beginner/basics/optimization_tutorial.html'],
  ],
  [ // Week 4
    [11, 'Chapter 1 · Transformer models → How do Transformers work?', 'https://huggingface.co/learn/llm-course/chapter1/4'],
    [11, 'Chapter 2 · Using 🤗 Transformers → Tokenizers', 'https://huggingface.co/learn/llm-course/chapter2/4'],
  ],
  [ // Week 5
    [11, 'Chapter 1 · Deep dive into Text Generation Inference with LLMs', 'https://huggingface.co/learn/llm-course/chapter1/8'],
    [25, 'Provider Routing', 'https://openrouter.ai/docs/guides/routing/provider-selection'],
  ],
  [ // Week 6
    [25, 'API Streaming', 'https://openrouter.ai/docs/api_reference/streaming'],
    [25, 'Provider Routing', 'https://openrouter.ai/docs/guides/routing/provider-selection'],
  ],
  [ // Week 7
    [transformersDocs, 'Tasks → Image-text-to-text', 'https://huggingface.co/docs/transformers/en/tasks/image_text_to_text'],
    [transformersDocs, 'Tasks → Prompt engineering', 'https://huggingface.co/docs/transformers/en/tasks/prompting'],
  ],
  [ // Week 8
    [transformersDocs, 'Quantization → Fine-tune a model', 'https://huggingface.co/docs/transformers/quantization/finetune'],
    [11, 'Chapter 11 · Fine-tune Large Language Models → Supervised Fine-Tuning', 'https://huggingface.co/learn/llm-course/chapter11/1'],
    [0, 'Week 7 · Day 1 — Introduction to QLoRA for Fine-Tuning Open-Source Models', 'https://www.udemy.com/course/llm-engineering-master-ai-and-large-language-models/'],
  ],
  [ // Week 9
    [4, 'Module 2 · Vector Search', 'https://github.com/DataTalksClub/llm-zoomcamp/tree/main/02-vector-search#readme'],
  ],
  [ // Week 10
    [4, 'Module 1 → Search', 'https://github.com/DataTalksClub/llm-zoomcamp/tree/main/01-intro#readme'],
    [4, 'Module 6 · Lesson 2 → Hybrid Search', 'https://github.com/DataTalksClub/llm-zoomcamp/blob/main/06-best-practices/02-hybrid-search.md'],
  ],
  [ // Week 11
    [4, 'Module 6 · Lesson 3 → Document Reranking', 'https://github.com/DataTalksClub/llm-zoomcamp/blob/main/06-best-practices/03-reranking.md'],
    [azureArchitecture, 'RAG and generative AI → Solving query understanding challenges', 'https://learn.microsoft.com/en-us/azure/search/retrieval-augmented-generation-overview#solving-query-understanding-challenges'],
  ],
  [ // Week 12
    [4, 'Module 4 · Evaluation', 'https://github.com/DataTalksClub/llm-zoomcamp/tree/main/04-evaluation#readme'],
  ],
  [ // Week 13
    [5, 'Unit 1 → What is an Agent?', 'https://huggingface.co/learn/agents-course/unit1/what-are-agents'],
  ],
  [ // Week 14
    [10, 'Tools → Function tools → Overview', 'https://adk.dev/tools-custom/function-tools/'],
  ],
  [ // Week 15
    [6, 'LangGraph → Persistence', 'https://docs.langchain.com/oss/python/langgraph/persistence'],
  ],
  [ // Week 16
    [azureArchitecture, 'AI Agent Orchestration Patterns', 'https://learn.microsoft.com/en-us/azure/architecture/ai-ml/guide/ai-agent-design-patterns'],
  ],
  [ // Week 17
    [a2aSpec, 'Section 8 · Agent Discovery: The Agent Card', 'https://a2a-protocol.org/latest/specification/#8-agent-discovery-the-agent-card'],
    [27, 'Architecture', 'https://modelcontextprotocol.io/specification/latest/architecture'],
    [1, 'Week 6 · Day 1 — Welcome to MCP Week: Agent Frameworks and the Agent Harness', 'https://www.udemy.com/course/the-complete-agentic-ai-engineering-course/'],
  ],
  [ // Week 18
    [6, 'LangGraph → Memory', 'https://docs.langchain.com/oss/python/langgraph/add-memory'],
  ],
  [ // Week 19
    [8, 'Unit 1 · Agent Skills → Using Skills with Code Agents', 'https://huggingface.co/learn/context-course/en/unit1/using-skills'],
  ],
  [ // Week 20
    [6, 'LangSmith Evaluation → Evaluation workflow', 'https://docs.langchain.com/langsmith/evaluation#evaluation-workflow'],
  ],
  [ // Week 21
    [28, 'Python Instrumentation → Creating spans', 'https://opentelemetry.io/docs/languages/python/instrumentation/#creating-spans'],
  ],
  [ // Week 22
    [34, 'LLM01:2025 Prompt Injection → Prevention and Mitigation Strategies', 'https://genai.owasp.org/llmrisk/llm01-prompt-injection/'],
  ],
  [ // Week 23
    [fastapiDocs, 'Tutorial → Background Tasks', 'https://fastapi.tiangolo.com/tutorial/background-tasks/'],
    [azureArchitecture, 'Queue-Based Load Leveling Pattern', 'https://learn.microsoft.com/en-us/azure/architecture/patterns/queue-based-load-leveling'],
  ],
  [ // Week 24
    [dockerDocs, 'Write your first Dockerfile', 'https://docs.docker.com/learn/content/write-your-first-dockerfile/'],
    [2, 'Day 5 — Deploying Your AI App Live on AWS App Runner with Auto-Scaling', 'https://www.udemy.com/course/generative-and-agentic-ai-in-production/'],
  ],
  [ // Week 25
    [githubDocs, 'GitHub Actions → Building and testing Python', 'https://docs.github.com/en/actions/tutorials/build-and-test-code/python'],
  ],
  [ // Week 26
    [kubernetesDocs, 'Horizontal Pod Autoscaling', 'https://kubernetes.io/docs/concepts/workloads/autoscaling/horizontal-pod-autoscale/'],
    [azureArchitecture, 'Circuit Breaker Pattern', 'https://learn.microsoft.com/en-us/azure/architecture/patterns/circuit-breaker'],
  ],
  [ // Week 27
    [googleSre, 'The Site Reliability Engineering book · Chapter 21 → Handling Overload', 'https://sre.google/sre-book/handling-overload/'],
  ],
  [ // Week 28
    [vllmDocs, 'Serving → Parallelism and Scaling', 'https://docs.vllm.ai/en/latest/serving/parallelism_scaling/'],
    [25, 'Provider Routing', 'https://openrouter.ai/docs/guides/routing/provider-selection'],
  ],
  [ // Week 29
    [azureArchitecture, 'AI Agent Orchestration Patterns', 'https://learn.microsoft.com/en-us/azure/architecture/ai-ml/guide/ai-agent-design-patterns'],
    [3, 'Week 2 · Day 1 — Welcome to Week 2 and a Recap of the Seven Parts of an Agent Harness', 'https://www.udemy.com/course/ai-fde-forward-deployed-engineer-agentic-ai-architect/'],
  ],
  [ // Week 30
    [14, 'FHIR specification → Overview', 'https://hl7.org/fhir/overview.html'],
  ],
  [ // Week 31
    [4, 'Capstone Project → Evaluation Criteria', 'https://github.com/DataTalksClub/llm-zoomcamp/blob/main/project.md#evaluation-criteria'],
  ],
  [ // Week 32
    [githubDocs, 'Profile customization → Managing your profile README', 'https://docs.github.com/en/account-and-profile/how-tos/profile-customization/managing-your-profile-readme'],
  ],
  [ // Week 33
    [24, 'Architecture Specification → Architecture', 'https://guides.ohie.org/arch-spec/architecture-specification/overview-of-the-architecture'],
  ],
  [ // Week 34
    [15, 'SMART App Launch → App Launch: Launch and Authorization', 'https://hl7.org/fhir/smart-app-launch/app-launch.html'],
  ],
  [ // Week 35
    [14, 'FHIR specification → Terminologies', 'https://hl7.org/fhir/terminologies.html'],
  ],
  [ // Week 36
    [19, 'Synthea wiki → Basic Setup and Running', 'https://github.com/synthetichealth/synthea/wiki/Basic-Setup-and-Running'],
    [14, 'FHIR Resource Bundle → Content', 'https://hl7.org/fhir/bundle.html'],
  ],
  [ // Week 37
    [18, 'MIMIC-IV Clinical Database Demo v2.2 → Data Description', 'https://www.physionet.org/content/mimic-iv-demo/2.2/'],
  ],
  [ // Week 38
    [13, 'Section 1.16 · Probability calibration', 'https://scikit-learn.org/stable/modules/calibration.html'],
  ],
  [ // Week 39
    [31, 'MedMNIST v2 → PathMNIST', 'https://medmnist.com/'],
    [17, '2d_classification → mednist_tutorial.ipynb', 'https://github.com/Project-MONAI/tutorials/blob/main/2d_classification/mednist_tutorial.ipynb'],
  ],
  [ // Week 40
    [transformersDocs, 'Tasks → Visual question answering', 'https://huggingface.co/docs/transformers/en/tasks/visual_question_answering'],
    [33, 'PS3.3 · A.35 Structured Report Document IODs', 'https://dicom.nema.org/medical/dicom/current/output/chtml/part03/sect_A.35.html'],
  ],
  [ // Week 41
    [11, 'Chapter 7 · Classical NLP tasks → Token classification', 'https://huggingface.co/learn/llm-course/chapter7/2'],
  ],
  [ // Week 42
    [23, 'PubMed → Clinical Queries', 'https://pubmed.ncbi.nlm.nih.gov/clinical/'],
    [4, 'Module 4 · Evaluation', 'https://github.com/DataTalksClub/llm-zoomcamp/tree/main/04-evaluation#readme'],
  ],
  [ // Week 43
    [14, 'FHIR Resource Composition → Scope and Usage', 'https://hl7.org/fhir/composition.html'],
  ],
  [ // Week 44
    [14, 'FHIR Resource Task → Scope and Usage', 'https://hl7.org/fhir/task.html'],
  ],
  [ // Week 45
    [14, 'FHIR specification → Security', 'https://hl7.org/fhir/security.html'],
    [14, 'FHIR Resource AuditEvent → Scope and Usage', 'https://hl7.org/fhir/auditevent.html'],
  ],
  [ // Week 46
    [30, 'TRIPOD+AI statement → checklist', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11025451/'],
  ],
  [ // Week 47
    [21, 'Regulatory considerations on artificial intelligence for health', 'https://www.who.int/publications/i/item/9789240078871'],
    [24, 'OpenHIE Interoperability Layer (IOL)', 'https://guides.ohie.org/arch-spec/main-1/openhie-component-specifications-1/openhie-interoperability-layer-iol'],
  ],
  [ // Week 48
    [14, 'FHIR Resource Provenance → Scope and Usage', 'https://hl7.org/fhir/provenance.html'],
    [14, 'FHIR Resource Bundle → Content', 'https://hl7.org/fhir/bundle.html'],
  ],
].map(assignments => assignments.map(([source, title, url]) => ({ source, title, url })));
