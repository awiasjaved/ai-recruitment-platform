const { createRubric, createBehaviorRubric } = require('./rubricFactory');

module.exports = {
    'web development': {
        'Tell us about your experience in web development. What projects have you worked on?': createBehaviorRubric(
            'web development experience and projects',
            ['web', 'website', 'application', 'frontend', 'backend', 'project', 'experience']
        ),
        'Do you have experience working with React or any other frontend framework?': createRubric(
            'A suitable response is truthful about the candidate’s experience or lack of experience. It may describe a React or alternative framework project and explain concepts such as components, props, state, hooks, routing, or rendering. A candidate without direct experience can describe related knowledge and a realistic learning plan.',
            ['React', 'framework', 'component', 'props', 'state', 'hook', 'routing', 'render', 'project', 'experience', 'learn'],
            [
                ['Answers honestly and directly about experience', 1, ['experience', 'used', 'built', 'learn']],
                ['Describes a relevant project or framework', 1, ['project', 'framework', 'React']],
                ['Explains component-based UI or props', 1, ['component', 'props', 'UI']],
                ['Explains state, hooks, routing, or rendering', 1, ['state', 'hook', 'routing', 'render']],
                ['Provides a relevant outcome or learning plan', 1, ['outcome', 'result', 'learn', 'plan']]
            ]
        ),
        'Explain how you design REST APIs.': createRubric(
            'REST APIs are designed around resources with clear URI conventions and HTTP methods. Good designs use appropriate status codes, stateless requests, validation, consistent error responses, authentication and authorization, and documented contracts. Pagination and versioning may be added when needed.',
            ['REST', 'resource', 'URI', 'HTTP method', 'status code', 'stateless', 'validation', 'error', 'authentication', 'authorization', 'pagination'],
            [
                ['Models endpoints around resources and clear URIs', 1, ['resource', 'URI', 'endpoint']],
                ['Uses HTTP methods and status codes appropriately', 1, ['HTTP method', 'GET', 'POST', 'status code']],
                ['Mentions statelessness or request validation', 1, ['stateless', 'validation']],
                ['Covers consistent errors and security', 1, ['error', 'authentication', 'authorization']],
                ['Mentions documentation, pagination, or versioning', 1, ['document', 'pagination', 'version']]
            ]
        ),
        'What do you do for database optimization?': createRubric(
            'Database optimization starts with measuring and inspecting slow queries, including query plans. Improvements may include suitable indexes, selecting only needed columns, reducing unnecessary joins or N+1 queries, pagination, caching, and schema/query changes. Changes should be measured and checked for correctness.',
            ['measure', 'slow query', 'query plan', 'index', 'select', 'join', 'N+1', 'pagination', 'cache', 'schema', 'benchmark'],
            [
                ['Measures performance and inspects query plans', 1, ['measure', 'slow query', 'query plan']],
                ['Uses appropriate indexes', 1, ['index', 'indexes']],
                ['Improves query shape or avoids excess data/joins', 1, ['select', 'join', 'N+1', 'columns']],
                ['Mentions pagination or caching where suitable', 1, ['pagination', 'cache']],
                ['Measures results and preserves correctness', 1, ['benchmark', 'measure', 'correctness']]
            ]
        ),
        'Tell us about your experience working in a team.': createBehaviorRubric(
            'teamwork experience',
            ['team', 'collaborate', 'role', 'communicate', 'contribute', 'resolve']
        ),
        'Tell us about a difficult bug you faced and how you solved it.': createBehaviorRubric(
            'a difficult software bug and its resolution',
            ['bug', 'issue', 'reproduce', 'debug', 'root cause', 'test', 'fix', 'result']
        ),
        'What is your biggest technical achievement so far?': createBehaviorRubric(
            'a technical achievement',
            ['technical', 'achievement', 'project', 'design', 'build', 'contribution', 'impact']
        )
    },
    python: {
        'Tell us about your experience with Python. What kind of projects have you worked on?': createBehaviorRubric(
            'Python experience and projects',
            ['Python', 'project', 'script', 'application', 'library', 'data', 'automation', 'experience']
        ),
        'How do you use Object Oriented Programming concepts in Python?': createRubric(
            'Python supports object-oriented programming through classes and objects. Encapsulation groups state and behavior, inheritance can share or specialize behavior, and polymorphism allows different objects to respond to a common interface. Composition is also useful and can be preferable to deep inheritance.',
            ['object oriented', 'class', 'object', 'encapsulation', 'inheritance', 'polymorphism', 'interface', 'composition', 'method'],
            [
                ['Explains classes and objects', 1, ['class', 'object']],
                ['Explains encapsulation', 1, ['encapsulation', 'state', 'behavior']],
                ['Explains inheritance with appropriate use', 1, ['inheritance', 'subclass']],
                ['Explains polymorphism or shared interfaces', 1, ['polymorphism', 'interface']],
                ['Gives a relevant example or mentions composition', 1, ['example', 'composition', 'method']]
            ]
        ),
        'Which Python libraries do you use the most?': createRubric(
            'There is no single required library list. A strong response names libraries the candidate has actually used, explains what each was used for, and relates the choices to a project. Examples can include requests for HTTP, pytest for testing, pandas or NumPy for data, or a framework such as Django or Flask.',
            ['Python', 'library', 'used', 'project', 'requests', 'pytest', 'pandas', 'NumPy', 'Django', 'Flask', 'purpose'],
            [
                ['Names libraries actually used or relevant examples', 1, ['library', 'requests', 'pytest', 'pandas', 'NumPy']],
                ['Explains the purpose of at least one library', 1, ['purpose', 'testing', 'data', 'HTTP']],
                ['Relates choices to a project or task', 1, ['project', 'task', 'application']],
                ['Explains practical use rather than listing names only', 1, ['used', 'implemented', 'built']],
                ['Communicates a reasonable selection or trade-off', 1, ['choose', 'trade', 'requirement', 'need']]
            ]
        ),
        'How do you optimize performance in Python?': createRubric(
            'Python performance work should begin with profiling to find the bottleneck. Common improvements include choosing efficient algorithms and data structures, reducing repeated work, using vectorized libraries for numeric workloads, and applying caching or concurrency when appropriate. Measure again to confirm the improvement.',
            ['profile', 'bottleneck', 'algorithm', 'data structure', 'vectorize', 'cache', 'concurrency', 'benchmark', 'measure'],
            [
                ['Profiles before optimizing', 1, ['profile', 'bottleneck']],
                ['Chooses efficient algorithms or data structures', 1, ['algorithm', 'data structure']],
                ['Reduces repeated work or uses vectorization appropriately', 1, ['repeated', 'vectorize', 'NumPy']],
                ['Uses caching or concurrency only where suitable', 1, ['cache', 'concurrency', 'I/O']],
                ['Measures the result after the change', 1, ['benchmark', 'measure', 'profiling']]
            ]
        ),
        'How do you test your Python projects?': createRubric(
            'Python projects can use unit tests for small components, integration tests for interactions, and end-to-end tests for important workflows. Tests should cover normal, boundary, and error cases, use fixtures or mocks appropriately, and run repeatably in a tool such as pytest or unittest, ideally in CI.',
            ['unit test', 'integration test', 'end to end', 'pytest', 'unittest', 'fixture', 'mock', 'edge case', 'error', 'CI'],
            [
                ['Describes unit tests', 1, ['unit test', 'unittest', 'pytest']],
                ['Includes integration or end-to-end coverage', 1, ['integration test', 'end to end']],
                ['Covers boundary and error cases', 1, ['edge case', 'boundary', 'error']],
                ['Uses fixtures or mocks appropriately', 1, ['fixture', 'mock']],
                ['Mentions repeatable execution or CI', 1, ['repeatable', 'CI', 'pipeline']]
            ]
        ),
        'Describe a complex problem you solved using Python.': createBehaviorRubric(
            'a complex problem solved with Python',
            ['Python', 'problem', 'data', 'algorithm', 'design', 'test', 'solution', 'result']
        ),
        'What best practices do you follow while writing Python code?': createRubric(
            'Good Python practices include clear names, small cohesive functions, consistent formatting such as PEP 8, appropriate types and documentation, explicit error handling, and automated tests. Dependencies should be managed in an isolated environment, and code should favor clarity over unnecessary cleverness.',
            ['PEP 8', 'naming', 'function', 'type', 'documentation', 'exception', 'test', 'virtual environment', 'readable', 'clear'],
            [
                ['Uses clear names and readable structure', 1, ['naming', 'readable', 'clear', 'function']],
                ['Mentions style and consistency', 1, ['PEP 8', 'format', 'consistent']],
                ['Uses types or documentation appropriately', 1, ['type', 'documentation', 'docstring']],
                ['Handles errors and tests code', 1, ['exception', 'error', 'test']],
                ['Mentions dependency isolation or simplicity', 1, ['virtual environment', 'dependency', 'simple']]
            ]
        )
    },
    'data science': {
        'Tell us about your experience in Data Science.': createBehaviorRubric(
            'data science experience',
            ['data', 'analysis', 'model', 'experiment', 'project', 'result', 'experience']
        ),
        'Which Machine Learning algorithms have you used and why?': createRubric(
            'There is no universally best algorithm. A sound answer names algorithms used, relates them to the task and data, and explains trade-offs. For example, linear or logistic models can be interpretable baselines, tree ensembles handle nonlinear interactions, and clustering methods can explore unlabeled data. Evaluation should use suitable validation and metrics.',
            ['algorithm', 'linear', 'logistic', 'tree', 'random forest', 'clustering', 'task', 'data', 'trade off', 'validation', 'metric'],
            [
                ['Names algorithms actually used or valid examples', 1, ['algorithm', 'linear', 'logistic', 'tree', 'clustering']],
                ['Relates algorithm choice to task and data', 1, ['task', 'data', 'classification', 'regression']],
                ['Explains at least one trade-off', 1, ['trade off', 'interpretability', 'complexity']],
                ['Mentions validation or suitable metrics', 1, ['validation', 'metric', 'evaluate']],
                ['Gives a reasoned selection rather than one universal answer', 1, ['choose', 'reason', 'baseline', 'compare']]
            ]
        ),
        'Explain your data cleaning process.': createRubric(
            'A data-cleaning workflow first inspects data types, missing values, duplicates, ranges, and inconsistencies. It then applies documented transformations such as correcting types, handling missing values and duplicates, and investigating outliers. The process should avoid leakage, be reproducible, and validate the cleaned data.',
            ['inspect', 'data type', 'missing', 'duplicate', 'inconsistent', 'outlier', 'transform', 'leakage', 'reproducible', 'validate'],
            [
                ['Inspects types, missingness, or data quality', 1, ['inspect', 'data type', 'missing']],
                ['Handles duplicates or inconsistent values', 1, ['duplicate', 'inconsistent', 'correct']],
                ['Investigates outliers and applies justified transformations', 1, ['outlier', 'transform', 'range']],
                ['Avoids leakage and documents the process', 1, ['leakage', 'document', 'reproducible']],
                ['Validates the cleaned result', 1, ['validate', 'quality', 'check']]
            ]
        ),
        'What metrics do you use for model evaluation?': createRubric(
            'Metric choice depends on the task and error costs. Classification may use precision, recall, F1, ROC-AUC, or accuracy when classes are balanced. Regression may use MAE, RMSE, or R-squared. Evaluation should use held-out or cross-validated data and consider class imbalance and the application goal.',
            ['classification', 'precision', 'recall', 'F1', 'ROC AUC', 'accuracy', 'regression', 'MAE', 'RMSE', 'R squared', 'validation', 'imbalance'],
            [
                ['Distinguishes classification and regression metrics', 1, ['classification', 'regression']],
                ['Names suitable classification metrics', 1, ['precision', 'recall', 'F1', 'ROC AUC', 'accuracy']],
                ['Names suitable regression metrics', 1, ['MAE', 'RMSE', 'R squared']],
                ['Uses held-out data or cross-validation', 1, ['validation', 'held out', 'cross validation']],
                ['Chooses metrics based on goals or imbalance', 1, ['goal', 'imbalance', 'error cost']]
            ]
        ),
        'Describe a real-world data science project you have worked on.': createBehaviorRubric(
            'a real-world data science project',
            ['data', 'project', 'goal', 'analysis', 'model', 'deployment', 'result', 'impact']
        ),
        'How do you handle big data?': createRubric(
            'Big-data handling starts by understanding data volume, velocity, and processing requirements. Approaches can include partitioned storage, distributed processing frameworks such as Spark, streaming where needed, and efficient formats and queries. Sampling and monitoring can help, while security and data quality remain important.',
            ['volume', 'velocity', 'partition', 'distributed', 'Spark', 'streaming', 'format', 'query', 'sample', 'monitor'],
            [
                ['Clarifies scale and processing requirements', 1, ['volume', 'velocity', 'requirement']],
                ['Uses partitioning or efficient data formats', 1, ['partition', 'format', 'storage']],
                ['Names distributed processing when appropriate', 1, ['distributed', 'Spark', 'cluster']],
                ['Distinguishes batch and streaming or uses sampling appropriately', 1, ['streaming', 'batch', 'sample']],
                ['Mentions monitoring, data quality, or security', 1, ['monitor', 'quality', 'security']]
            ]
        ),
        'Which tools do you use for data visualization?': createRubric(
            'There is no required visualization tool. A good answer names tools the candidate has used, such as Matplotlib, Seaborn, Plotly, Tableau, or Power BI, and explains how the selected chart and tool fit the audience and analytical question. Clear labels, appropriate scales, and accessible colors matter.',
            ['Matplotlib', 'Seaborn', 'Plotly', 'Tableau', 'Power BI', 'chart', 'audience', 'question', 'label', 'scale', 'accessible'],
            [
                ['Names tools actually used or valid examples', 1, ['Matplotlib', 'Seaborn', 'Plotly', 'Tableau', 'Power BI']],
                ['Explains a tool or chart selection', 1, ['chart', 'select', 'tool']],
                ['Relates the visualization to the question or audience', 1, ['question', 'audience', 'analysis']],
                ['Mentions clear labels or appropriate scales', 1, ['label', 'scale', 'axis']],
                ['Considers accessibility or communication', 1, ['accessible', 'color', 'communicate']]
            ]
        )
    },
    'graphic design': {
        'Tell us about your experience in graphic design.': createBehaviorRubric(
            'graphic design experience',
            ['design', 'brand', 'visual', 'client', 'project', 'portfolio', 'result']
        ),
        'Which design tools do you use?': createRubric(
            'There is no single required tool list. A strong response names tools the candidate has actually used, such as Illustrator, Photoshop, InDesign, Figma, or equivalent software, and explains what tasks they support. Tool choice should fit the deliverable and workflow.',
            ['Illustrator', 'Photoshop', 'InDesign', 'Figma', 'tool', 'vector', 'image', 'layout', 'prototype', 'workflow'],
            [
                ['Names tools actually used or reasonable examples', 1, ['Illustrator', 'Photoshop', 'InDesign', 'Figma']],
                ['Explains at least one tool’s purpose', 1, ['vector', 'image', 'layout', 'prototype']],
                ['Relates tools to real design tasks', 1, ['design', 'task', 'deliverable']],
                ['Considers workflow or collaboration', 1, ['workflow', 'collaboration', 'share']],
                ['Chooses tools based on project needs', 1, ['choose', 'need', 'requirement']]
            ]
        ),
        'How do you manage the design process with clients?': createBehaviorRubric(
            'managing a client design process',
            ['client', 'brief', 'requirements', 'audience', 'concept', 'feedback', 'revision', 'approval']
        ),
        'Explain your approach to brand identity design.': createRubric(
            'Brand identity design begins with the organization’s goals, values, audience, and competitive context. The designer develops a coherent visual system including logo, color, typography, and supporting elements, tests it across applications, and documents usage guidelines for consistency.',
            ['brand', 'identity', 'values', 'audience', 'logo', 'color', 'typography', 'visual system', 'application', 'guideline'],
            [
                ['Researches brand goals, values, and audience', 1, ['brand', 'values', 'audience']],
                ['Develops a coherent visual system', 1, ['visual system', 'identity', 'coherent']],
                ['Includes logo, color, or typography decisions', 1, ['logo', 'color', 'typography']],
                ['Tests identity across applications', 1, ['application', 'medium', 'test']],
                ['Documents guidelines for consistency', 1, ['guideline', 'consistent', 'usage']]
            ]
        ),
        'Tell us about a creative challenge you faced and how you solved it.': createBehaviorRubric(
            'a creative challenge and its resolution',
            ['challenge', 'constraint', 'idea', 'concept', 'design', 'iterate', 'solution', 'result']
        ),
        'How do you stay updated with current design trends?': createBehaviorRubric(
            'staying informed about design trends',
            ['trend', 'research', 'publication', 'community', 'inspiration', 'practice', 'evaluate', 'brand']
        ),
        'What is your knowledge of typography and color theory?': createRubric(
            'A useful response describes typography concepts such as hierarchy, legibility, type pairing, and spacing, and color concepts such as hue, value, contrast, and palette relationships. Choices should support the audience, brand, accessibility, and medium rather than follow rules without context.',
            ['typography', 'hierarchy', 'legibility', 'typeface', 'spacing', 'color theory', 'hue', 'value', 'contrast', 'palette', 'accessibility'],
            [
                ['Explains typographic hierarchy or legibility', 1, ['hierarchy', 'legibility', 'readability']],
                ['Mentions type pairing, spacing, or typeface choice', 1, ['pairing', 'spacing', 'typeface']],
                ['Explains color properties or palette relationships', 1, ['hue', 'value', 'palette', 'color theory']],
                ['Considers contrast and accessibility', 1, ['contrast', 'accessibility']],
                ['Connects choices to audience, brand, or medium', 1, ['audience', 'brand', 'medium', 'context']]
            ]
        )
    },
    'mobile development': {
        'Tell us about your experience in mobile development.': createBehaviorRubric(
            'mobile development experience',
            ['mobile', 'Android', 'iOS', 'application', 'project', 'feature', 'test', 'result']
        ),
        'Do you prefer Android, iOS, or cross-platform development? Why?': createBehaviorRubric(
            'a mobile-platform preference and its reasoning',
            ['Android', 'iOS', 'cross platform', 'native', 'framework', 'trade off', 'project', 'reason']
        ),
        'What do you do to optimize app performance?': createRubric(
            'Mobile performance work begins by profiling on representative devices. Improvements may target startup, rendering, network requests, memory, battery, and asset sizes. Changes should be prioritized by measured impact and tested across device and network conditions.',
            ['profile', 'startup', 'rendering', 'network', 'memory', 'battery', 'asset', 'measure', 'device', 'test'],
            [
                ['Profiles and measures before changing code', 1, ['profile', 'measure']],
                ['Addresses rendering or startup performance', 1, ['rendering', 'startup', 'frame']],
                ['Considers network or asset efficiency', 1, ['network', 'asset', 'cache']],
                ['Considers memory or battery use', 1, ['memory', 'battery']],
                ['Tests changes on representative devices and conditions', 1, ['test', 'device', 'condition']]
            ]
        ),
        'Explain how you implement push notifications.': createRubric(
            'A typical push-notification flow obtains user permission, registers the app with a provider and receives a device token, then sends that token to a backend. The backend sends a validated payload through the provider. The app handles delivery and taps appropriately, and tokens and notification content are protected.',
            ['permission', 'register', 'device token', 'backend', 'provider', 'payload', 'handle', 'tap', 'secure', 'privacy'],
            [
                ['Requests permission and registers the app', 1, ['permission', 'register']],
                ['Obtains and manages a device token', 1, ['device token', 'token']],
                ['Explains backend/provider delivery', 1, ['backend', 'provider', 'send']],
                ['Handles payload, delivery state, or user taps', 1, ['payload', 'handle', 'tap']],
                ['Protects tokens and sensitive notification content', 1, ['secure', 'privacy', 'protect']]
            ]
        ),
        'Do you have experience with the App Store or Play Store submission process?': createBehaviorRubric(
            'experience with app-store submissions',
            ['App Store', 'Play Store', 'release', 'signing', 'listing', 'privacy', 'review', 'publish']
        ),
        'Tell us about a complex mobile feature you have implemented.': createBehaviorRubric(
            'a complex mobile feature',
            ['feature', 'mobile', 'architecture', 'state', 'API', 'offline', 'test', 'trade off', 'result']
        ),
        'What security practices do you follow in mobile app development?': createRubric(
            'Mobile security practices include least-privilege permissions, secure authentication and transport, protected local storage, input validation, careful handling of tokens and personal data, and keeping dependencies updated. Testing should consider platform-specific risks and avoid embedding server secrets in the app.',
            ['least privilege', 'permission', 'authentication', 'TLS', 'HTTPS', 'secure storage', 'validation', 'token', 'privacy', 'dependency', 'secret'],
            [
                ['Applies least privilege to permissions and access', 1, ['least privilege', 'permission', 'access']],
                ['Secures authentication and network transport', 1, ['authentication', 'TLS', 'HTTPS']],
                ['Protects local data, tokens, and personal information', 1, ['secure storage', 'token', 'privacy']],
                ['Validates inputs and manages dependencies', 1, ['validation', 'dependency', 'update']],
                ['Avoids embedded secrets and tests platform risks', 1, ['secret', 'test', 'platform']]
            ]
        )
    },
    default: {
        'Tell us about your professional experience.': createBehaviorRubric(
            'professional experience',
            ['experience', 'role', 'responsibility', 'project', 'skill', 'result', 'learned']
        ),
        'What motivated you to enter this field?': createBehaviorRubric(
            'motivation for entering the field',
            ['motivation', 'interest', 'field', 'reason', 'experience', 'goal', 'learn']
        ),
        'What is your strongest skill?': createBehaviorRubric(
            'a professional strength',
            ['skill', 'strength', 'example', 'project', 'apply', 'feedback', 'improve']
        ),
        'Tell us about your experience working in a team.': createBehaviorRubric(
            'teamwork experience',
            ['team', 'collaborate', 'role', 'communicate', 'contribute', 'resolve']
        ),
        'How do you work under pressure?': createBehaviorRubric(
            'working under pressure',
            ['pressure', 'prioritize', 'plan', 'deadline', 'communicate', 'adapt', 'result']
        ),
        'Where do you see yourself in the next 5 years?': createBehaviorRubric(
            'career goals for the next five years',
            ['goal', 'career', 'field', 'skill', 'learn', 'contribute', 'growth']
        ),
        'Why do you want to join our company?': createBehaviorRubric(
            'motivation for joining the company',
            ['company', 'role', 'mission', 'values', 'contribute', 'skill', 'goal', 'research']
        )
    }
};
