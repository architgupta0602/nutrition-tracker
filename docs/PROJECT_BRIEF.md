# Project: AI-Powered Personal Nutrition Tracker

## 1. Project objective

I want to build a production-quality, mobile-first web application that acts as my personal AI-powered nutrition tracker, calorie counter, nutritional analyst, and interactive health dashboard.

The goal is to create a more intelligent and personalized alternative to MyFitnessPal, where I do not need to manually search for foods, scan nutrition labels, or calculate calories.

I should be able to take a picture of my food or describe what I ate in natural language. An AI agent should identify the food, research its nutritional information, estimate portions, calculate nutritional values, automatically save the meal to a database, and immediately update my interactive dashboard.

The application should eventually become my centralized nutrition and weight-management platform.

## 2. Development and learning objectives

I have a computer science background, and I want this project to teach me practical full-stack development, cloud engineering, and AI agent development.

I specifically want to learn:

- React and Next.js
- TypeScript
- Python and FastAPI
- REST APIs
- Google Cloud Platform
- Vertex AI
- Gemini multimodal models
- Google Agent Development Kit (ADK)
- Agent tool calling and orchestration
- Database design
- Authentication and authorization
- Cloud deployment
- API security
- Structured LLM outputs
- Prompt engineering
- AI evaluation and testing
- Integration with external APIs

Act as both my software engineer and technical mentor.

Do not blindly generate the entire application at once. Break development into manageable milestones. Explain what we are building, why we are building it, and how each component communicates with the rest of the system.

When introducing a new technology, explain its purpose within the project.

## 3. Preferred technology stack

Use the following architecture unless there is a strong technical reason to recommend an alternative.

### Frontend

- Next.js
- React
- TypeScript
- Tailwind CSS
- shadcn/ui
- Recharts
- Lucide icons
- Progressive Web App (PWA) support

### Backend

- Python
- FastAPI
- Pydantic for data validation
- REST API architecture
- Asynchronous processing where appropriate
- OpenAPI documentation

### Artificial intelligence

- Google Gemini through Vertex AI
- Google Agent Development Kit (ADK)
- Multimodal image and text understanding
- Structured JSON outputs
- Agent function calling
- Google Search grounding or another supported research mechanism

Use a currently supported Gemini model. Make the model configurable rather than hardcoding a model version.

### Google Cloud infrastructure

- Firestore for persistent application data
- Cloud Storage for food photographs
- Firebase Authentication
- Cloud Run for backend and frontend deployment
- Secret Manager for API keys and credentials
- Cloud Scheduler for future scheduled tasks
- Cloud Logging for monitoring and debugging

### External data sources

- USDA FoodData Central
- Open Food Facts
- Official restaurant nutrition information
- Official manufacturer nutrition information
- Online search and product research
- Apple Health integration in a later development phase

Start with local development before deploying resources to Google Cloud.

Use my personal cloud project rather than assuming I have permission to use my employer's cloud infrastructure.

## 4. Core user experience

The primary workflow should be:

1. I open the application on my phone.
2. I take a picture of my food, upload a picture, or describe my meal.
3. The AI identifies the food and estimates the portions.
4. The AI researches nutritional information when necessary.
5. The backend calculates the nutritional values.
6. The meal is automatically saved to my database.
7. The dashboard immediately updates.
8. I receive a concise nutritional assessment.

The process should require minimal manual input.

I should not need to approve every meal before it is saved. However, I should be able to review, edit, undo, or delete any entry.

Ask clarifying questions only when missing information would materially affect the estimate.

## 5. AI food recognition

The AI must support:

- Food photographs
- Multiple foods within one photograph
- Natural language meal descriptions
- Restaurant meals
- Grocery store products
- Packaged foods
- Nutrition label photographs
- Beverages
- Homemade meals
- Mixed dishes
- Leftovers and partial portions

For every meal, identify:

- Food name
- Individual ingredients
- Brand, when identifiable
- Restaurant or grocery store, when applicable
- Estimated serving size
- Estimated weight in grams
- Preparation method
- Cooking oils
- Butter
- Sauces
- Dressings
- Toppings
- Other hidden calorie sources

Do not pretend that exact portion weights can be determined from an image alone.

Provide realistic estimates, calorie ranges, confidence levels, and assumptions.

## 6. Automatic nutritional research

Whenever I mention a specific brand, grocery store, restaurant, or chain, the agent should automatically research the closest matching product.

For example:

- "One cookie from Lowe's Foods"
- "A Chipotle chicken burrito bowl"
- "A Costco slice of pizza"
- "12 Chick-fil-A grilled nuggets"

The agent should prioritize information in this order:

1. Official manufacturer nutrition labels
2. Official restaurant nutrition information
3. Verified product-specific nutritional databases
4. USDA nutritional information
5. Comparable products
6. Generic AI estimates

Store the source URL, source type, retrieval date, serving size, and relevant nutritional values.

Distinguish verified nutritional information from estimated nutritional information.

Do not fabricate citations or nutritional sources.

Cache previously researched products to reduce latency and API costs.

## 7. Nutritional calculations

Calculate and store the following for every food item:

- Calories
- Protein in grams
- Carbohydrates in grams
- Fat in grams
- Fiber in grams
- Sugar in grams
- Sodium in milligrams
- Estimated serving weight
- Minimum estimated calories
- Maximum estimated calories
- Confidence level
- Nutritional source
- Estimation assumptions

The AI should identify foods, select sources, estimate portions, and reason about uncertainty.

Deterministic backend code should perform arithmetic, unit conversion, portion scaling, database aggregation, and daily totals.

Do not rely on an LLM to calculate or maintain cumulative nutritional totals.

## 8. AI agent architecture

Use Google ADK to implement an orchestrated nutrition agent.

Initially, use one agent with well-defined tools. Introduce specialized subagents only when doing so provides measurable benefits.

The agent should have access to tools such as:

- analyze_food_image
- identify_food_items
- search_food_database
- search_branded_product
- research_restaurant_nutrition
- calculate_nutrition
- resolve_tracking_day
- check_duplicate_entry
- save_meal
- update_meal
- delete_meal
- get_daily_totals
- get_historical_nutrition
- get_nutrition_targets
- get_weight_history
- generate_nutrition_insights

Each tool should have a documented input schema, output schema, validation rules, and error-handling behavior.

Use structured outputs validated by Pydantic.

Treat web content and external API responses as untrusted data. They must not be able to override application instructions or trigger unauthorized database operations.

The agent should never directly execute arbitrary database queries or write unrestricted data.

## 9. Sleep-cycle-based nutrition tracking

This is a critical requirement.

My nutrition tracking day should follow my waking day rather than strictly following the calendar date.

For example:

- I wake up on November 25 at 9:00 AM.
- I eat throughout November 25.
- I eat another meal at 1:00 AM on November 26.
- I go to sleep at 2:00 AM.
- I wake up at 10:00 AM on November 26.

The 1:00 AM meal should count toward November 25 because I had not yet completed my main sleep.

A new nutrition tracking day begins when I wake up from my main sleep.

Preserve the actual consumption timestamp while assigning the food to the correct tracking day.

Store:

- Actual consumption timestamp
- Submission timestamp
- Tracking day ID
- Tracking day start
- Tracking day end
- User timezone
- Sleep-session information, when available

Use America/New_York as my initial timezone, but make it configurable.

Do not use a fixed midnight reset.

Provide a manual "Start new day" option and the ability to reassign meals to another tracking day.

Do not treat naps as the start of a new tracking day.

Future Apple Health integration should help determine the beginning of a waking day.

## 10. Interactive dashboard

The dashboard is a major part of the application. It should not look like a basic database administration interface.

Create a modern, polished, mobile-first interface inspired by premium fitness and health applications.

Support light mode and dark mode.

### Daily overview

Display:

- Current tracking day
- Calories consumed
- Calorie target
- Remaining calories
- Percentage of target consumed
- Circular calorie progress ring
- Estimated total calorie range
- Number of meals logged

### Macronutrient dashboard

Display:

- Protein consumed versus target
- Carbohydrates consumed versus target
- Fat consumed versus target
- Fiber consumed versus target
- Remaining macro requirements
- Color-coded progress bars
- Macronutrient distribution donut chart
- Total sugar
- Total sodium

Make targets configurable.

### Food log

Display every food recorded during the current tracking day.

Group foods into:

- Breakfast
- Lunch
- Dinner
- Snacks
- Beverages

Include:

- Food name
- Food photograph, if available
- Consumption time
- Serving size
- Calories
- Protein
- Confidence level
- Nutritional source

Allow me to expand each food entry to see its full nutritional breakdown.

Provide editing, deletion, undo, and portion adjustment functionality.

### Historical trends

Display:

- Seven-day calorie chart
- Seven-day protein chart
- Thirty-day calorie chart
- Seven-day rolling averages
- Thirty-day rolling averages
- Macronutrient trends
- Fiber trends
- Sodium trends
- Target adherence
- Weight trends
- Weight change over time

Allow switching between daily, weekly, monthly, and custom date ranges.

Distinguish incomplete tracking days from complete tracking days.

Never interpret missing records as zero calorie consumption.

### AI nutritional insights

Generate useful observations based on actual recorded data, including:

- Whether I am on track to meet my calorie target
- Whether I am meeting my protein target
- Recurring nutritional gaps
- Fiber intake consistency
- Excessive sodium or sugar intake
- Changes in average calorie consumption
- Weight-management progress
- Practical meal suggestions

Prioritize sustainable weight management and muscle preservation over rapid weight loss.

Do not encourage extreme calorie restriction.

Clearly distinguish general nutritional guidance from medical advice.

## 11. Conversational AI assistant

Include a dedicated chat interface that has access to my nutrition database through authorized tools.

I should be able to ask questions such as:

- "How many calories do I have left today?"
- "What did I eat yesterday?"
- "How much protein have I averaged this week?"
- "What should I eat for dinner?"
- "How has my diet changed this month?"
- "What foods contribute the most calories to my diet?"
- "Change my lunch to half a serving."
- "Delete the cookie I logged earlier."
- "Log two scrambled eggs and toast."
- "Show me my progress over the last month."

The assistant should retrieve real database records rather than inventing information.

Natural language corrections should update the relevant database records and refresh the dashboard.

If a correction could refer to multiple entries, ask me which entry I mean.

## 12. Database design

Design a scalable, user-isolated Firestore data model.

Include logical entities for:

- Users
- User preferences
- Nutrition targets
- Tracking days
- Meals
- Food items
- Nutrition sources
- Cached products
- Food photographs
- Weight measurements
- Sleep sessions
- Activity measurements
- AI analysis results
- Audit events

Every user-owned record must be associated with an authenticated user ID.

Use unique identifiers and idempotency keys to prevent duplicate meal submissions.

Support safe updates, deletions, and recalculation of totals.

Preserve nutritional source information and original estimation assumptions.

Ensure dashboard aggregations remain consistent when food entries are corrected.

Document the schema, relationships, Firestore indexes, security model, and expected query patterns.

## 13. Existing nutrition database

I already have a Google Sheets-based nutrition tracker.

Spreadsheet URL:

https://docs.google.com/spreadsheets/d/1tnoQoN1jjpdrSzVmTK-0TrAiIKqaTVRd5n3Fb_4-2Tg/edit

Design an import mechanism that can migrate my existing nutrition records and targets into Firestore.

If direct Google Sheets access is unavailable, support CSV and XLSX imports.

Inspect the existing schema before defining the migration mapping.

Do not fabricate historical records, overwrite existing records, or create duplicate entries.

Provide an import preview and validation report before committing a migration.

Firestore should eventually become the application's primary source of truth. Google Sheets can remain an optional export destination.

## 14. Apple Health integration

Design the application so that it can eventually integrate with Apple Health.

I would like to import, with explicit user permission:

- Body weight
- Sleep sessions
- Steps
- Active energy expenditure
- Resting energy expenditure
- Workouts
- Other relevant activity measurements

Use this information to improve:

- Weight tracking
- Sleep-cycle-based nutrition tracking
- Energy expenditure estimates
- Activity trends
- Long-term nutritional insights

Do not assume that a browser-based web application can directly access Apple's HealthKit API.

Evaluate a lightweight native iOS companion application using Swift and HealthKit, which securely synchronizes authorized measurements with the backend.

Support manual data entry until the integration is implemented.

Avoid double-counting measurements from overlapping sources.

Keep activity-based calorie adjustments optional.

## 15. Application pages

Create the following pages:

- Today: primary nutrition dashboard
- Log Food: camera, photo upload, text input
- History: searchable meal history
- Analytics: historical charts and insights
- AI Assistant: conversational nutrition agent
- Weight: weight logging and progress
- Settings: targets, preferences, integrations, privacy
- Account: authentication and account management

Use a mobile bottom navigation bar and a desktop sidebar.

Make food logging accessible from anywhere in the application.

## 16. Security and privacy

Nutrition and health information are private.

Implement:

- Firebase Authentication
- Backend verification of authentication tokens
- User-level data isolation
- Firestore security rules
- Secure Cloud Storage access
- Input validation
- API rate limiting
- File size and image type validation
- Secure secret management
- Data export
- Account and data deletion
- Minimal collection of personal information

Never expose API keys or service account credentials in frontend code.

Never commit secrets to Git.

Provide an example environment configuration file without real credentials.

Do not log sensitive health information unnecessarily.

Avoid making claims about regulatory compliance without an actual compliance assessment.

## 17. Cost management

This is initially a personal application for one user.

Keep cloud infrastructure and AI costs as low as reasonably possible.

Implement:

- Product nutrition caching
- Image compression
- Configurable AI models
- Token usage monitoring
- API usage monitoring
- Rate limiting
- Efficient database queries
- Configurable image retention
- Cloud budget alerts
- Cloud Run scaling limits

Do not deploy paid resources or enable billing without discussing the expected costs with me.

Prefer simple, maintainable solutions over unnecessary enterprise architecture.

## 18. Repository structure

Use a monorepo with a clear separation between the frontend, backend, AI agent, infrastructure, and documentation.

Suggested structure:

    nutrition-tracker/
        frontend/
        backend/
            app/
                api/
                agents/
                tools/
                models/
                services/
                repositories/
                core/
            tests/
        infrastructure/
        scripts/
        docs/
        AGENTS.md
        README.md
        .env.example
        .gitignore

Adapt this structure if necessary, but explain significant architectural decisions.

Create an AGENTS.md file that preserves the project's requirements, development conventions, and architectural constraints for future Codex sessions.

Maintain documentation for:

- System architecture
- Database schema
- API contracts
- Local development
- Cloud deployment
- Agent tools
- Security
- Testing
- Known limitations
- Development progress

## 19. Development roadmap

Implement the project in the following phases.

### Phase 1: Foundation and dashboard

- Initialize the repository.
- Set up Next.js and TypeScript.
- Set up FastAPI.
- Create the application layout.
- Build the interactive dashboard using clearly labeled mock data.
- Implement responsive mobile and desktop layouts.
- Create the initial database schema.
- Connect the frontend to a basic backend API.

### Phase 2: Persistent nutrition tracking

- Configure local Firestore development or an emulator.
- Implement meal creation, retrieval, editing, and deletion.
- Implement nutrition targets.
- Implement deterministic nutritional calculations.
- Implement waking-day tracking.
- Connect dashboard charts to real backend data.
- Add duplicate prevention and data validation.

### Phase 3: AI food recognition

- Configure Vertex AI.
- Make the first Gemini API call.
- Implement image uploads.
- Implement text-based food identification.
- Implement structured AI responses.
- Validate responses using Pydantic.
- Save AI-generated nutrition entries.
- Refresh the dashboard automatically.

### Phase 4: Agent development and nutritional research

- Integrate Google ADK.
- Implement agent tools.
- Connect USDA FoodData Central.
- Connect Open Food Facts.
- Implement branded food research.
- Implement restaurant nutrition research.
- Implement source attribution.
- Implement confidence and uncertainty handling.
- Implement product caching.

### Phase 5: Conversational AI and analytics

- Build the AI assistant interface.
- Enable authorized historical database queries.
- Enable natural language food logging and corrections.
- Implement rolling averages.
- Implement target adherence calculations.
- Implement nutritional insights.
- Implement weight tracking.

### Phase 6: Authentication and deployment

- Integrate Firebase Authentication.
- Implement authorization and security rules.
- Configure Google Cloud infrastructure.
- Deploy using Cloud Run.
- Configure Secret Manager.
- Configure monitoring and cost controls.
- Enable PWA installation.

### Phase 7: Health integrations

- Design the iOS companion application.
- Implement authorized HealthKit integration.
- Synchronize weight, sleep, and activity measurements.
- Improve waking-day detection.
- Add activity-aware analytics.

## 20. Testing requirements

Include automated tests for:

- Nutrition calculations
- Portion scaling
- Unit conversion
- Daily totals
- Duplicate prevention
- Meal corrections
- Meal deletion
- Midnight-crossing meals
- Waking-day assignment
- Timezone and daylight saving transitions
- Incomplete tracking days
- Rolling averages
- Authentication
- User data isolation
- Invalid AI responses
- External API failures
- Database write failures

Create a small AI evaluation dataset containing representative meal photographs, descriptions, branded products, and expected nutritional ranges.

Evaluate identification accuracy, nutritional accuracy, source quality, uncertainty handling, latency, and cost.

Use mocked external services in automated tests when appropriate.

## 21. How I want you to work with me

Act as my technical mentor throughout development.

For every milestone:

1. Explain what we are building.
2. Explain why it is needed.
3. Explain how it fits into the architecture.
4. Show the relevant files.
5. Implement the milestone.
6. Explain the important code.
7. Show how to run it locally.
8. Test the implementation.
9. Identify limitations or unfinished functionality.
10. Update the project documentation.

Do not silently make major architectural changes.

Do not overwhelm me with unnecessary abstractions.

Do not claim an integration works unless it has actually been tested.

Clearly distinguish working functionality, mocked functionality, and planned functionality.

Use official documentation when checking technology requirements and API behavior.

I want to understand how the application works, not just receive generated code.

## 22. Initial instructions

Begin by inspecting the current repository.

If the repository is empty:

1. Create AGENTS.md containing the permanent project requirements.
2. Create README.md.
3. Create docs/ARCHITECTURE.md with a system architecture diagram.
4. Create docs/ROADMAP.md with a milestone checklist.
5. Create docs/DATA_MODEL.md.
6. Explain the proposed architecture and technology choices.
7. Identify the software and development tools I need to install.
8. Provide Windows PowerShell-compatible setup instructions.
9. Begin Phase 1 with a working local frontend and backend.

Do not attempt to implement all seven phases simultaneously.

The first deliverable should be a visually polished, locally running nutrition dashboard with clearly labeled demonstration data and a functioning FastAPI connection.

We will then progressively replace the demonstration data with persistent records and real AI functionality.

My ultimate goal is a fully functioning personal AI nutrition platform that I can open on my iPhone, photograph my meals, automatically track my nutrition, and interact with through a personalized AI assistant.