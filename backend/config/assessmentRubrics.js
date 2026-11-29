const { createRubric, createBehaviorRubric } = require('./rubricFactory');

module.exports = {
    'web development': {
        'What is the benefit of using semantic tags in HTML?': createRubric(
            'Semantic HTML elements describe the meaning and structure of content, such as header, nav, main, article, and footer. They improve document organization, accessibility for assistive technology, search indexing, and maintainability compared with using generic div elements everywhere.',
            ['semantic', 'meaning', 'header', 'nav', 'main', 'article', 'footer', 'accessibility', 'screen reader', 'search engine', 'maintainability', 'div'],
            [
                ['Explains that semantic elements express meaning', 1, ['semantic', 'meaning']],
                ['Identifies meaningful structural elements', 1, ['header', 'nav', 'main', 'article', 'footer']],
                ['Connects semantics to accessibility', 1, ['accessibility', 'screen reader']],
                ['Connects semantics to search indexing', 1, ['search engine', 'SEO']],
                ['Explains organization or maintenance benefits over generic elements', 1, ['structure', 'maintainability', 'div']]
            ]
        ),
        'What is the difference between CSS Flexbox and CSS Grid?': createRubric(
            'Flexbox is primarily a one-dimensional layout system for arranging and aligning items along a row or column. CSS Grid is a two-dimensional system that controls rows and columns together. Flexbox is often convenient for component-level alignment, while Grid is useful for page or section layouts with explicit tracks and areas.',
            ['Flexbox', 'Grid', 'one dimensional', 'two dimensional', 'row', 'column', 'rows', 'columns', 'alignment', 'layout', 'tracks', 'areas'],
            [
                ['Describes Flexbox as mainly one-dimensional', 1, ['Flexbox', 'one dimensional']],
                ['Describes Grid as two-dimensional', 1, ['Grid', 'two dimensional']],
                ['Explains Flexbox alignment along a row or column', 1, ['row', 'column', 'alignment']],
                ['Explains Grid rows, columns, tracks, or areas', 1, ['rows', 'columns', 'tracks', 'areas']],
                ['Gives a reasonable distinction in layout use', 1, ['component', 'page', 'layout']]
            ]
        ),
        'What are the main HTTP methods used in REST APIs?': createRubric(
            'Common REST API methods include GET to retrieve a resource, POST to create a resource or trigger processing, PUT to replace a resource, PATCH to partially update it, and DELETE to remove it. The exact method should match the intended operation.',
            ['GET', 'retrieve', 'POST', 'create', 'PUT', 'replace', 'PATCH', 'partial update', 'DELETE', 'remove', 'resource'],
            [
                ['Identifies GET as retrieval', 1, ['GET', 'retrieve']],
                ['Identifies POST as creation or submission', 1, ['POST', 'create', 'submit']],
                ['Identifies PUT as replacement or full update', 1, ['PUT', 'replace', 'full update']],
                ['Identifies PATCH as a partial update', 1, ['PATCH', 'partial update']],
                ['Identifies DELETE as removal', 1, ['DELETE', 'remove']]
            ]
        ),
        'What is the purpose of async/await in Node.js?': createRubric(
            'In JavaScript, an async function returns a Promise, and await pauses that function until a Promise settles. This lets asynchronous work be written in a readable, sequential style without blocking the Node.js event loop. Errors can be handled with try/catch.',
            ['async', 'await', 'Promise', 'asynchronous', 'event loop', 'non blocking', 'settles', 'try catch', 'error'],
            [
                ['Explains that async functions return Promises', 1, ['async', 'Promise']],
                ['Explains that await waits for a Promise to settle', 1, ['await', 'settles', 'Promise']],
                ['Connects the syntax to readable asynchronous flow', 1, ['asynchronous', 'sequential', 'readable']],
                ['States that the event loop is not blocked', 1, ['event loop', 'non blocking']],
                ['Explains asynchronous error handling', 1, ['try catch', 'error']]
            ]
        ),
        'What is a Promise in JavaScript?': createRubric(
            'A Promise represents the eventual result of an asynchronous operation. It begins pending and later becomes fulfilled with a value or rejected with a reason. Consumers can use then and catch, or await inside an async function, to handle the result and errors.',
            ['Promise', 'asynchronous', 'eventual result', 'pending', 'fulfilled', 'rejected', 'then', 'catch', 'await', 'error'],
            [
                ['Defines a Promise as an eventual asynchronous result', 1, ['Promise', 'eventual result', 'asynchronous']],
                ['Identifies the pending state', 1, ['pending']],
                ['Identifies fulfillment with a value', 1, ['fulfilled', 'value']],
                ['Identifies rejection with a reason or error', 1, ['rejected', 'reason', 'error']],
                ['Names a way to consume or handle a Promise', 1, ['then', 'catch', 'await']]
            ]
        ),
        'What is the main difference between SQL and NoSQL databases?': createRubric(
            'SQL databases commonly organize structured data in related tables with a defined schema and use SQL for queries and joins. NoSQL databases use models such as documents or key-value records and may allow more flexible schemas. The best choice depends on data relationships, query patterns, consistency, and scaling needs.',
            ['SQL', 'NoSQL', 'relational', 'tables', 'schema', 'query', 'joins', 'document', 'key value', 'flexible', 'consistency', 'scaling'],
            [
                ['Describes SQL as relational and table-oriented', 1, ['SQL', 'relational', 'tables']],
                ['Explains schemas and SQL querying or joins', 1, ['schema', 'query', 'joins']],
                ['Names a NoSQL data model', 1, ['NoSQL', 'document', 'key value']],
                ['Explains schema flexibility or a scaling distinction', 1, ['flexible', 'scaling']],
                ['Bases the choice on data or application needs', 1, ['relationships', 'query patterns', 'consistency', 'needs']]
            ]
        )
    },
    python: {
        'What is the difference between a list and a tuple in Python?': createRubric(
            'A Python list is mutable and is commonly written with square brackets. A tuple is immutable after creation and is commonly written with parentheses. Both can hold ordered values; lists suit collections that change, while tuples suit fixed records or values that should remain unchanged.',
            ['list', 'tuple', 'mutable', 'immutable', 'square brackets', 'parentheses', 'ordered', 'change', 'fixed'],
            [
                ['Identifies list mutability', 1, ['list', 'mutable', 'change']],
                ['Identifies tuple immutability', 1, ['tuple', 'immutable', 'fixed']],
                ['Recognizes common list syntax', 1, ['square brackets']],
                ['Recognizes common tuple syntax', 1, ['parentheses']],
                ['Explains a suitable use or shared ordered behavior', 1, ['ordered', 'collection', 'record', 'values']]
            ]
        ),
        'What are decorators used for in Python?': createRubric(
            'A decorator is a callable that wraps or modifies a function or class without changing its original body. It is commonly applied with the @ syntax to add reusable behavior such as logging, access checks, caching, or timing.',
            ['decorator', 'wraps', 'function', 'class', 'modify', '@', 'reusable', 'logging', 'caching', 'behavior'],
            [
                ['Explains that a decorator wraps or modifies a callable', 1, ['decorator', 'wraps', 'modify']],
                ['Identifies functions or classes as targets', 1, ['function', 'class']],
                ['Recognizes the @ application syntax', 1, ['@']],
                ['Explains reusable added behavior', 1, ['reusable', 'behavior']],
                ['Gives a valid use such as logging, checks, or caching', 1, ['logging', 'access', 'caching', 'timing']]
            ]
        ),
        'What is the Global Interpreter Lock (GIL) in Python?': createRubric(
            'In the standard CPython implementation, the Global Interpreter Lock (GIL) allows only one thread at a time to execute Python bytecode in a process. It can limit CPU-bound threading, while threads can still help with I/O-bound work. Multiprocessing is one option for CPU parallelism.',
            ['GIL', 'Global Interpreter Lock', 'CPython', 'thread', 'bytecode', 'CPU bound', 'IO bound', 'multiprocessing', 'parallel'],
            [
                ['Names the GIL and its CPython context', 1, ['GIL', 'Global Interpreter Lock', 'CPython']],
                ['Explains one thread executing Python bytecode at a time', 1, ['one thread', 'bytecode', 'thread']],
                ['Describes the effect on CPU-bound threading', 1, ['CPU bound', 'CPU', 'threading']],
                ['Distinguishes I/O-bound work', 1, ['IO bound', 'I/O', 'input output']],
                ['Names multiprocessing or another suitable parallelism option', 1, ['multiprocessing', 'parallel']]
            ]
        ),
        'Write an example of list comprehension in Python.': createRubric(
            'A list comprehension creates a new list using an expression and an iterable, for example [x * x for x in numbers]. It may include a condition such as [x for x in numbers if x > 0]. The expression comes before the for clause.',
            ['list comprehension', 'square brackets', 'expression', 'for', 'iterable', 'condition', 'filter', 'new list'],
            [
                ['Uses bracketed list-comprehension syntax', 1, ['list comprehension', 'square brackets']],
                ['Includes an expression before the loop clause', 1, ['expression', 'x * x']],
                ['Iterates over an iterable using for', 1, ['iterable', 'for']],
                ['Provides a valid illustrative example', 1, ['numbers', 'range', 'values']],
                ['Explains or demonstrates an optional filter condition', 1, ['condition', 'filter', 'if']]
            ]
        ),
        'How do you perform exception handling in Python?': createRubric(
            'Python exception handling uses try around code that may fail and except to handle selected exceptions. else can run when no exception occurs, and finally runs for cleanup. Catching specific exception types is preferable to swallowing every error.',
            ['try', 'except', 'exception', 'specific', 'else', 'finally', 'cleanup', 'raise'],
            [
                ['Uses try for potentially failing code', 1, ['try']],
                ['Uses except to handle an exception', 1, ['except', 'exception']],
                ['Mentions handling specific exception types', 1, ['specific', 'type']],
                ['Explains else or finally behavior', 1, ['else', 'finally']],
                ['Mentions cleanup, propagation, or raising errors appropriately', 1, ['cleanup', 'raise', 'propagate']]
            ]
        ),
        'What is a lambda function in Python?': createRubric(
            'A lambda is a small anonymous function written with the lambda keyword. It can take arguments and contains one expression whose value is returned. Lambdas are useful for short callbacks or sort keys; a named def is clearer for complex logic.',
            ['lambda', 'anonymous', 'function', 'argument', 'expression', 'return', 'callback', 'sort key', 'def'],
            [
                ['Identifies lambda as an anonymous function', 1, ['lambda', 'anonymous', 'function']],
                ['Explains that it can accept arguments', 1, ['argument', 'parameter']],
                ['Explains its single-expression form', 1, ['expression', 'single']],
                ['States that the expression value is returned', 1, ['return', 'value']],
                ['Gives an appropriate short-use case or limitation', 1, ['callback', 'sort key', 'def', 'short']]
            ]
        ),
        'What is the difference between Django and Flask?': createRubric(
            'Django is a full-featured web framework that includes components such as an ORM, URL routing, templates, and an admin interface. Flask is a lightweight microframework with a smaller core and extensions selected as needed. The choice depends on project scope, preferences, and required components.',
            ['Django', 'Flask', 'full featured', 'microframework', 'ORM', 'routing', 'templates', 'admin', 'lightweight', 'extensions'],
            [
                ['Describes Django as full-featured or batteries-included', 1, ['Django', 'full featured', 'batteries']],
                ['Names Django-provided components', 1, ['ORM', 'routing', 'templates', 'admin']],
                ['Describes Flask as lightweight or a microframework', 1, ['Flask', 'lightweight', 'microframework']],
                ['Explains Flask extensions or smaller core', 1, ['extensions', 'smaller core']],
                ['Relates framework choice to project needs', 1, ['project', 'scope', 'needs', 'requirements']]
            ]
        )
    },
    'data science': {
        'What is overfitting in Machine Learning?': createRubric(
            'Overfitting occurs when a model fits training data too closely, including noise or incidental patterns, and performs poorly on unseen data. It is detected by comparing training and validation performance. Regularization, simpler models, more data, and cross-validation can help reduce it.',
            ['overfitting', 'training data', 'noise', 'unseen data', 'generalize', 'validation', 'regularization', 'simpler model', 'cross validation'],
            [
                ['Defines excessive fit to training data', 1, ['overfitting', 'training data']],
                ['Mentions noise or memorized incidental patterns', 1, ['noise', 'memorize', 'incidental']],
                ['Explains poor performance on unseen data', 1, ['unseen data', 'generalize']],
                ['Uses a training-versus-validation comparison to detect it', 1, ['validation', 'training']],
                ['Names a reasonable mitigation', 1, ['regularization', 'simpler model', 'more data', 'cross validation']]
            ]
        ),
        'What is the difference between Supervised and Unsupervised learning?': createRubric(
            'Supervised learning uses labeled examples with target values to learn a mapping, commonly for classification or regression. Unsupervised learning uses data without target labels to find structure, such as clusters or lower-dimensional representations.',
            ['supervised', 'unsupervised', 'labeled', 'labels', 'target', 'classification', 'regression', 'clusters', 'structure'],
            [
                ['Explains that supervised data has labels or targets', 1, ['supervised', 'labeled', 'labels', 'target']],
                ['Names a supervised task', 1, ['classification', 'regression']],
                ['Explains that unsupervised data lacks target labels', 1, ['unsupervised', 'without labels', 'no labels']],
                ['Names an unsupervised goal such as clustering', 1, ['clusters', 'clustering', 'structure']],
                ['Clearly contrasts the learning objectives', 1, ['difference', 'contrast', 'mapping', 'patterns']]
            ]
        ),
        'What is the role of activation functions in Neural Networks?': createRubric(
            'Activation functions transform a neuron’s weighted input and introduce nonlinearity. Without nonlinear activations, stacked layers would behave like a linear transformation. Functions such as ReLU, sigmoid, and tanh have different properties and influence learning and output behavior.',
            ['activation function', 'weighted input', 'nonlinearity', 'nonlinear', 'linear', 'ReLU', 'sigmoid', 'tanh', 'layers'],
            [
                ['Explains how an activation transforms a neuron input', 1, ['activation function', 'weighted input', 'transform']],
                ['States that activations introduce nonlinearity', 1, ['nonlinearity', 'nonlinear']],
                ['Explains why stacked linear layers alone are limited', 1, ['linear', 'layers']],
                ['Names a valid activation function', 1, ['ReLU', 'sigmoid', 'tanh']],
                ['Connects activation choice to learning or output behavior', 1, ['learning', 'output', 'gradient']]
            ]
        ),
        'How do you handle null values during data cleaning?': createRubric(
            'First inspect the amount and pattern of missingness. Depending on the data and task, remove rows or columns, impute values with a suitable statistic or model, or represent missingness explicitly. Fit imputation using training data only to avoid leakage, then validate the choice.',
            ['null', 'missing', 'inspect', 'remove', 'drop', 'impute', 'median', 'mean', 'missingness', 'training data', 'leakage', 'validate'],
            [
                ['Inspects the amount or pattern of missing values', 1, ['inspect', 'pattern', 'missingness']],
                ['Considers removing rows or columns when appropriate', 1, ['remove', 'drop', 'rows', 'columns']],
                ['Names a suitable imputation method', 1, ['impute', 'median', 'mean', 'model']],
                ['Avoids leakage by fitting on training data', 1, ['training data', 'leakage', 'train']],
                ['Validates the strategy against the task or data', 1, ['validate', 'task', 'data']]
            ]
        ),
        'What is a Confusion Matrix?': createRubric(
            'A confusion matrix compares actual classes with predicted classes. In binary classification it summarizes true positives, false positives, true negatives, and false negatives. These counts help calculate measures such as precision, recall, and accuracy and reveal types of classification errors.',
            ['confusion matrix', 'actual', 'predicted', 'true positive', 'false positive', 'true negative', 'false negative', 'precision', 'recall', 'accuracy'],
            [
                ['Describes comparison of actual and predicted labels', 1, ['actual', 'predicted']],
                ['Identifies true positives and true negatives', 1, ['true positive', 'true negative']],
                ['Identifies false positives and false negatives', 1, ['false positive', 'false negative']],
                ['Connects counts to classification metrics', 1, ['precision', 'recall', 'accuracy']],
                ['Explains its use in diagnosing errors', 1, ['error', 'classification', 'performance']]
            ]
        ),
        'What is the Random Forest algorithm?': createRubric(
            'Random Forest is an ensemble of decision trees. Trees are trained on bootstrap samples and commonly use random subsets of features, reducing correlation between trees. Their predictions are combined by voting for classification or averaging for regression, often improving robustness over a single tree.',
            ['Random Forest', 'ensemble', 'decision tree', 'bootstrap', 'sample', 'random features', 'voting', 'average', 'classification', 'regression'],
            [
                ['Identifies an ensemble of decision trees', 1, ['ensemble', 'decision tree']],
                ['Explains bootstrap sampling', 1, ['bootstrap', 'sample']],
                ['Explains random feature subsets', 1, ['random features', 'features']],
                ['Explains voting or averaging predictions', 1, ['voting', 'average', 'predictions']],
                ['Names classification/regression or robustness benefit', 1, ['classification', 'regression', 'robustness']]
            ]
        ),
        'Why is feature scaling important?': createRubric(
            'Feature scaling puts numeric features on comparable ranges, which can help distance-based and gradient-based algorithms avoid domination by large-magnitude features. Standardization and min-max scaling are common methods. Scaling parameters should be fitted on training data and then applied to validation or test data.',
            ['feature scaling', 'comparable range', 'standardization', 'min max', 'distance', 'gradient', 'magnitude', 'training data', 'fit'],
            [
                ['Explains comparable feature ranges or magnitudes', 1, ['comparable range', 'magnitude', 'range']],
                ['Names a scaling method', 1, ['standardization', 'min max', 'normalization']],
                ['Connects scaling to distance-based methods', 1, ['distance', 'nearest']],
                ['Connects scaling to gradient-based methods', 1, ['gradient', 'optimization']],
                ['Fits scaling on training data to prevent leakage', 1, ['training data', 'fit', 'leakage']]
            ]
        )
    },
    'graphic design': {
        'What is the difference between RGB and CMYK color models?': createRubric(
            'RGB is an additive color model based on red, green, and blue light and is commonly used for screens. CMYK is a subtractive model based on cyan, magenta, yellow, and black inks and is commonly used for print. Color gamut and output conditions can make the same design look different across media.',
            ['RGB', 'red', 'green', 'blue', 'additive', 'screen', 'CMYK', 'cyan', 'magenta', 'yellow', 'black', 'subtractive', 'print', 'gamut'],
            [
                ['Identifies RGB channels and additive light', 1, ['RGB', 'red', 'green', 'blue', 'additive']],
                ['Connects RGB to screen display', 1, ['screen', 'display']],
                ['Identifies CMYK channels including black', 1, ['CMYK', 'cyan', 'magenta', 'yellow', 'black']],
                ['Explains subtractive ink mixing and print use', 1, ['subtractive', 'ink', 'print']],
                ['Notes gamut or output differences', 1, ['gamut', 'output', 'media']]
            ]
        ),
        'What is the difference between Vector and Raster graphics?': createRubric(
            'Vector graphics represent shapes with paths and mathematical descriptions, so they can be resized without pixelation. Raster graphics represent an image as a grid of pixels and depend on resolution. Vectors suit logos and illustrations; raster images suit photographs and detailed pixel-based artwork.',
            ['vector', 'paths', 'mathematical', 'scale', 'raster', 'pixels', 'resolution', 'pixelation', 'logo', 'photograph'],
            [
                ['Describes vector paths or mathematical shapes', 1, ['vector', 'paths', 'mathematical']],
                ['Explains resolution-independent scaling', 1, ['scale', 'pixelation', 'resize']],
                ['Describes raster pixels and resolution dependence', 1, ['raster', 'pixels', 'resolution']],
                ['Gives a suitable vector use', 1, ['logo', 'illustration']],
                ['Gives a suitable raster use', 1, ['photograph', 'photo', 'pixel']]
            ]
        ),
        'What is the difference between serif and sans-serif fonts?': createRubric(
            'Serif typefaces have small finishing strokes at the ends of letter strokes; sans-serif typefaces do not. Each style can suit different visual tones and contexts. Readability depends on type size, spacing, contrast, medium, and audience rather than the category alone.',
            ['serif', 'sans serif', 'finishing strokes', 'letter', 'typeface', 'readability', 'size', 'spacing', 'contrast', 'context'],
            [
                ['Defines the characteristic serif strokes', 1, ['serif', 'finishing strokes']],
                ['Explains that sans-serif lacks those strokes', 1, ['sans serif', 'without strokes']],
                ['Recognizes both as typeface categories', 1, ['typeface', 'font']],
                ['Discusses context or visual tone', 1, ['context', 'tone', 'style']],
                ['Relates readability to design conditions', 1, ['readability', 'size', 'spacing', 'contrast']]
            ]
        ),
        'What principles are followed in logo design?': createRubric(
            'Effective logo design is typically simple, memorable, distinctive, appropriate for the brand, and versatile across sizes and media. Strong work considers the audience, legibility, color use, and reproduction in monochrome, then tests the mark in real contexts.',
            ['simple', 'memorable', 'distinctive', 'appropriate', 'brand', 'versatile', 'scale', 'legible', 'audience', 'monochrome'],
            [
                ['Mentions simplicity and memorability', 1, ['simple', 'memorable']],
                ['Explains distinctiveness or brand fit', 1, ['distinctive', 'brand', 'appropriate']],
                ['Considers versatility and scaling', 1, ['versatile', 'scale', 'size']],
                ['Considers audience and legibility', 1, ['audience', 'legible', 'readable']],
                ['Mentions testing across media or monochrome', 1, ['media', 'monochrome', 'test']]
            ]
        ),
        'Why is color psychology important in design?': createRubric(
            'Color choices can influence associations, hierarchy, and perceived tone, but meanings vary across cultures, audiences, and contexts. Designers should align a palette with the brand and purpose, check contrast and accessibility, and validate choices with the intended audience rather than treating color meanings as universal.',
            ['color', 'association', 'tone', 'culture', 'audience', 'brand', 'purpose', 'contrast', 'accessibility', 'context'],
            [
                ['Explains that colors can create associations or tone', 1, ['association', 'tone', 'perception']],
                ['Recognizes cultural and contextual variation', 1, ['culture', 'context', 'audience']],
                ['Connects palette to brand and purpose', 1, ['brand', 'purpose', 'palette']],
                ['Mentions contrast or accessibility', 1, ['contrast', 'accessibility']],
                ['Recommends validation rather than universal assumptions', 1, ['validate', 'test', 'universal']]
            ]
        ),
        'What is the difference between UI and UX design?': createRubric(
            'UI design concerns the interface elements and their visual and interactive presentation, such as controls, layout, and typography. UX design concerns the broader experience across a user’s journey, including usefulness, usability, accessibility, and satisfaction. UI is part of the overall experience, but the terms are not interchangeable.',
            ['UI', 'user interface', 'controls', 'layout', 'visual', 'UX', 'user experience', 'journey', 'usability', 'accessibility', 'satisfaction'],
            [
                ['Defines UI as interface elements and presentation', 1, ['UI', 'user interface', 'controls']],
                ['Names visual or interactive UI concerns', 1, ['layout', 'visual', 'interaction']],
                ['Defines UX as the broader user experience or journey', 1, ['UX', 'user experience', 'journey']],
                ['Names UX qualities such as usability or accessibility', 1, ['usability', 'accessibility', 'satisfaction']],
                ['Explains how UI relates to but differs from UX', 1, ['part', 'broader', 'difference']]
            ]
        ),
        'Why is white space important in design?': createRubric(
            'White space, or negative space, is the unoccupied space around and between elements. It can improve readability, create hierarchy, group related content, and provide visual balance. It does not have to be white, and its amount should support the content and medium.',
            ['white space', 'negative space', 'readability', 'hierarchy', 'group', 'balance', 'content', 'layout', 'not white'],
            [
                ['Defines white space as unoccupied or negative space', 1, ['white space', 'negative space', 'unoccupied']],
                ['Explains a readability or hierarchy benefit', 1, ['readability', 'hierarchy']],
                ['Explains grouping or separation of content', 1, ['group', 'separation', 'related']],
                ['Mentions balance or focus', 1, ['balance', 'focus']],
                ['Recognizes that it is not necessarily white and should fit context', 1, ['not white', 'content', 'medium', 'context']]
            ]
        )
    },
    'mobile development': {
        'What is the difference between Android and iOS development?': createRubric(
            'Android development commonly targets the Android platform and uses Kotlin or Java with Android tooling. iOS development targets Apple devices and commonly uses Swift with Xcode. The platforms differ in SDKs, distribution, device ecosystems, and design conventions; cross-platform frameworks are another option.',
            ['Android', 'iOS', 'Kotlin', 'Java', 'Swift', 'Xcode', 'SDK', 'platform', 'distribution', 'cross platform'],
            [
                ['Identifies Android and its common languages', 1, ['Android', 'Kotlin', 'Java']],
                ['Identifies iOS and its common language or tooling', 1, ['iOS', 'Swift', 'Xcode']],
                ['Mentions platform SDKs or ecosystem differences', 1, ['SDK', 'ecosystem', 'device']],
                ['Mentions distribution or design conventions', 1, ['distribution', 'design', 'conventions']],
                ['Recognizes cross-platform development as an alternative', 1, ['cross platform', 'framework']]
            ]
        ),
        'What is a widget in Flutter?': createRubric(
            'A Flutter widget is an immutable description of part of the user interface. Widgets are composed into a tree to build layout and behavior. StatelessWidget represents UI without mutable local state, while StatefulWidget works with state that can change over time.',
            ['widget', 'Flutter', 'immutable', 'interface', 'UI', 'tree', 'StatelessWidget', 'StatefulWidget', 'state', 'compose'],
            [
                ['Defines a widget as an immutable UI description', 1, ['widget', 'immutable', 'UI']],
                ['Explains composition or the widget tree', 1, ['compose', 'tree']],
                ['Describes StatelessWidget', 1, ['StatelessWidget', 'stateless']],
                ['Describes StatefulWidget and changing state', 1, ['StatefulWidget', 'state']],
                ['Connects widgets to building layout or behavior', 1, ['layout', 'interface', 'behavior']]
            ]
        ),
        'How do you integrate APIs in a mobile app?': createRubric(
            'A mobile app typically sends HTTP requests through a client, authenticates securely when required, parses responses such as JSON, and maps data into the UI. Robust integration handles loading, errors, timeouts, and offline conditions, and avoids exposing secrets in the app.',
            ['API', 'HTTP', 'request', 'client', 'authentication', 'JSON', 'response', 'loading', 'error', 'timeout', 'offline', 'secure'],
            [
                ['Explains making HTTP requests through a client', 1, ['HTTP', 'request', 'client']],
                ['Mentions authentication or secure credential handling', 1, ['authentication', 'secure', 'token']],
                ['Explains parsing responses or JSON', 1, ['response', 'JSON', 'parse']],
                ['Handles loading, errors, or timeouts', 1, ['loading', 'error', 'timeout']],
                ['Connects returned data to UI and offline behavior', 1, ['UI', 'display', 'offline']]
            ]
        ),
        'How do push notifications work?': createRubric(
            'A mobile app requests notification permission where required and registers for a device token. The app backend associates the token with the user and sends a notification through a push provider. The app handles foreground/background delivery and user actions while protecting tokens and personal data.',
            ['push notification', 'permission', 'device token', 'backend', 'provider', 'payload', 'foreground', 'background', 'user action', 'privacy'],
            [
                ['Mentions permission and device registration', 1, ['permission', 'register', 'device']],
                ['Explains a device token', 1, ['token', 'device token']],
                ['Explains backend delivery through a push provider', 1, ['backend', 'provider', 'send']],
                ['Mentions payload handling or foreground/background behavior', 1, ['payload', 'foreground', 'background']],
                ['Considers privacy, token protection, or user action', 1, ['privacy', 'protect', 'user action']]
            ]
        ),
        'How do you add offline functionality in a mobile app?': createRubric(
            'Offline functionality can cache or persist appropriate data locally, detect connectivity changes, and let the user continue supported tasks. When connectivity returns, queued changes can synchronize with the server, with conflicts and failures handled explicitly. Sensitive local data must be protected.',
            ['offline', 'local storage', 'cache', 'connectivity', 'queue', 'synchronize', 'sync', 'conflict', 'retry', 'secure'],
            [
                ['Identifies local storage or caching', 1, ['local storage', 'cache', 'persist']],
                ['Explains detecting connectivity or supporting offline tasks', 1, ['connectivity', 'offline', 'continue']],
                ['Explains synchronization after reconnection', 1, ['synchronize', 'sync', 'server']],
                ['Mentions conflict or retry/error handling', 1, ['conflict', 'retry', 'failure']],
                ['Considers security of locally stored data', 1, ['secure', 'sensitive', 'protect']]
            ]
        ),
        'What are the steps to publish an app on App Store and Play Store?': createRubric(
            'Publishing generally involves preparing a release build, signing it, testing it, and creating store listings with screenshots and metadata. Developers configure privacy and compliance details, submit the app for review, address feedback, release it, and monitor crashes and user feedback. Exact steps differ between stores.',
            ['release build', 'signing', 'test', 'store listing', 'metadata', 'privacy', 'compliance', 'review', 'release', 'monitor'],
            [
                ['Prepares and signs a release build', 1, ['release build', 'signing']],
                ['Tests the release candidate', 1, ['test', 'testing']],
                ['Creates store listing and metadata', 1, ['store listing', 'metadata', 'screenshots']],
                ['Addresses privacy/compliance and store review', 1, ['privacy', 'compliance', 'review']],
                ['Releases and monitors the app', 1, ['release', 'monitor', 'crashes']]
            ]
        ),
        'What tools are commonly used for mobile app testing?': createRubric(
            'Mobile testing can use unit tests for logic, widget or UI tests for presentation, and integration tests for workflows. Emulators and simulators provide broad device coverage, while real devices reveal hardware and platform differences. Automation and CI help repeat tests across configurations.',
            ['unit test', 'widget test', 'UI test', 'integration test', 'emulator', 'simulator', 'real device', 'automation', 'CI', 'platform'],
            [
                ['Names unit tests for logic', 1, ['unit test', 'unit']],
                ['Names widget, UI, or integration testing', 1, ['widget test', 'UI test', 'integration test']],
                ['Mentions emulators or simulators', 1, ['emulator', 'simulator']],
                ['Explains value of real-device testing', 1, ['real device', 'hardware', 'device']],
                ['Mentions automation or CI', 1, ['automation', 'CI', 'pipeline']]
            ]
        )
    },
    default: {
        'Where do you see yourself in 5 years in your field?': createBehaviorRubric(
            'career goals and development over the next five years',
            ['goal', 'career', 'field', 'skill', 'learn', 'contribute', 'growth']
        ),
        'Tell us about your experience working in a team.': createBehaviorRubric(
            'teamwork experience',
            ['team', 'collaborate', 'role', 'communicate', 'contribute', 'resolve']
        ),
        'What is your biggest professional achievement so far?': createBehaviorRubric(
            'a professional achievement',
            ['achievement', 'goal', 'project', 'contribution', 'result', 'impact']
        ),
        'What is your approach to problem solving?': createBehaviorRubric(
            'problem-solving approach',
            ['problem', 'understand', 'analyze', 'option', 'test', 'solution', 'result']
        ),
        'How do you learn new technologies or skills?': createBehaviorRubric(
            'learning a new technology or skill',
            ['learn', 'practice', 'documentation', 'course', 'project', 'feedback', 'apply']
        ),
        'Tell us about your communication skills.': createBehaviorRubric(
            'communication skills',
            ['communicate', 'listen', 'audience', 'explain', 'feedback', 'clear', 'confirm']
        ),
        'How do you handle difficult coworkers?': createBehaviorRubric(
            'handling a difficult coworker',
            ['coworker', 'colleague', 'listen', 'respect', 'discuss', 'resolve', 'escalate']
        )
    }
};
