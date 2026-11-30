# First Gemini call: Windows, Google Cloud, and ADK

Prepared November 26, 2026 from the official sources linked below. This is a small connectivity milestone requested before the dashboard work. It does not implement food recognition, persistence, or the production backend.

## Current setup decision and blockers

The user has confirmed authorization to use the employer-managed `archit-sandbox` project for initial development and Gemini calls. Use that project ID for this milestone; the personal-project selection instructions below describe the original baseline and future migration path.

Latest checks: Python is still missing (`py --list-paths`). Cloud access checks could not complete because the CLI requires reauthentication. Billing status and whether `aiplatform.googleapis.com` is enabled remain unverified. No cloud resources or billing settings have been changed.

First, in the user's PowerShell, authenticate using the authorized employer account:

```powershell
gcloud auth login
gcloud projects describe archit-sandbox --format="value(projectId,lifecycleState)"
gcloud billing projects describe archit-sandbox --format="value(billingEnabled)"
gcloud services list --enabled --project=archit-sandbox --filter="config.name:aiplatform.googleapis.com" --format="value(config.name)"
```

These checks explicitly target `archit-sandbox` without changing the default project. Continue with a dedicated CLI configuration for setup, substituting `archit-sandbox` and the authorized employer account for personal-project instructions. Do not link a billing account or grant organization roles as a troubleshooting shortcut.

## What runs where

```mermaid
flowchart LR
    Local[Your laptop: Python script or ADK agent] --> SDK[Google Gen AI SDK]
    SDK --> API[Google Cloud: Vertex AI API]
    API --> Gemini[Google-hosted Gemini model]
    ADC[Local Application Default Credentials] -. authenticate .-> SDK
    Project[Personal Cloud project: IAM and billing] -. authorize and charge .-> API
```

A Cloud project groups permissions, APIs, and billing. Vertex AI provides managed model inference. Gemini is the model. The Gen AI SDK is our Python client. ADK adds agent instructions, sessions, and tool orchestration on top of model calls.

For this milestone, the program runs on your laptop. No Compute Engine VM, GPU, model deployment, Cloud Run service, database, or hosted agent runtime is needed.

Google's current documentation calls the platform Gemini Enterprise Agent Platform; older Vertex AI URLs redirect there. The service identifier remains `aiplatform.googleapis.com`. The ADK docs say `GOOGLE_GENAI_USE_ENTERPRISE` and `GOOGLE_GENAI_USE_VERTEXAI` are equivalent. We use the latter for compatibility with our Vertex AI architecture.

## Current machine findings

- Google Cloud SDK 594.0.1 is installed.
- Git, Node, and npm commands are present; their functionality was not validated in this milestone.
- `py --list-paths` reports no installed Python. The `python` command resolves to an unusable WindowsApps alias in this session.
- `gcloud` currently selects another project. Its ownership/purpose has not been verified. Do not assume it is the personal project for this application.
- No packages were installed, cloud configuration changed, billing enabled, or model requests sent while preparing this guide. The connection script is not yet runtime-tested.

## 1. Install Python

Use the [official Windows Python downloads](https://www.python.org/downloads/windows/) to install Python 3.13, then reopen PowerShell. ADK's documented minimum is Python 3.10. We select 3.13 as a conservative modern starting point; package installation will verify dependency compatibility.

```powershell
py -3.13 --version
Set-Location 'C:\Users\Archit.Gupta\Documents\AI-nutrition-tracker'
py -3.13 -m venv .venv
.\.venv\Scripts\python.exe -m pip install --upgrade pip
.\.venv\Scripts\python.exe -m pip install google-genai google-adk
.\.venv\Scripts\python.exe -m pip check
```

The virtual environment isolates this project's Python packages. Calling its executables directly avoids needing to activate a PowerShell script. Versions are intentionally not guessed here; record and lock the successfully installed versions after this first environment works.

## 2. Select a personal Cloud project and review cost

In the [Google Cloud Console](https://console.cloud.google.com/), sign in with your personal Google account. Create a dedicated project, such as `nutrition-tracker-dev`, or select an existing personal project. Copy its **project ID**, which may differ from its display name. Check the account and organization carefully on this work computer.

Standard Vertex AI access requires a project with billing enabled. Linking billing needs your explicit decision. The prepared commands below do not link a billing account. Review pricing first.

For the connection check, we select `gemini-3.8-flash`, currently listed as stable and used in Google's quickstart. Its global standard introductory pricing through December 31, 2026 is $0.75 per million input tokens and $3.75 per million output tokens. At those rates, 1,000 input tokens and 128 total billed output tokens cost approximately $0.00123. This is an illustrative calculation, not a fixed price per request; reasoning tokens and actual usage affect the bill. Published rates rise January 1, 2027, so recheck pricing then.

A proposed starting budget is $5/month with alerts at 50%, 90%, and 100%. An alerts-only budget does not cap spend. Review any available spend-cap option separately. Start with a handful of short text requests; search grounding and images can have different usage costs. We are not approving or enabling any paid resources through this guide.

## 3. Keep CLI project selection separate

Run these in your own PowerShell after selecting the personal project. Replace the placeholder first. The named configuration keeps account/project settings separate from your existing default configuration. ADC is a separate credential store and is shared across CLI configurations; signing into ADC can affect other local Google applications using default credentials.

```powershell
$nutritionProjectId = 'YOUR_PERSONAL_PROJECT_ID'
gcloud config configurations create nutrition-tracker --no-activate
gcloud --configuration=nutrition-tracker auth login
gcloud --configuration=nutrition-tracker config set project $nutritionProjectId
gcloud --configuration=nutrition-tracker config list
```

If the configuration already exists, skip its creation. Confirm the displayed account is personal and the project ID is correct before continuing. Browser authentication stays on your machine; do not paste tokens or credential JSON into chat.

## 4. Enable the API and establish application credentials

After billing/cost review and personal-project verification:

```powershell
gcloud --configuration=nutrition-tracker services enable aiplatform.googleapis.com --project=$nutritionProjectId
gcloud --configuration=nutrition-tracker auth application-default login
gcloud --configuration=nutrition-tracker auth application-default set-quota-project $nutritionProjectId
```

`gcloud auth login` authorizes CLI operations. `gcloud auth application-default login` provides Application Default Credentials (ADC) to local Python libraries. These are distinct. No downloaded service-account key is needed.

The calling identity needs model-invocation permissions, normally `roles/aiplatform.user`. API enablement requires `serviceusage.services.enable`; setting an ADC quota project requires `serviceusage.services.use`, commonly supplied by `roles/serviceusage.serviceUsageConsumer`. An owner of a newly created personal project may already have these permissions. Do not grant additional roles unnecessarily.

## 5. Run one direct SDK call

In the same PowerShell window:

```powershell
$env:GOOGLE_GENAI_USE_VERTEXAI = 'true'
$env:GOOGLE_CLOUD_PROJECT = $nutritionProjectId
$env:GOOGLE_CLOUD_LOCATION = 'global'
$env:GEMINI_MODEL = 'gemini-3.8-flash'
.\.venv\Scripts\python.exe .\scripts\gemini_smoke_test.py
```

The model is configurable through `GEMINI_MODEL`. `global` is a model API location, not your timezone or a VM region; it does not promise processing in a particular region. Check regional availability before introducing location requirements.

The script explicitly selects Vertex AI and sends one short, non-health prompt. It prints the returned text and token metadata, with no automatic retry loop. A real response establishes this path: Python environment, credentials, permissions, enabled API, project billing, and model access.

If a `GOOGLE_APPLICATION_CREDENTIALS` variable already points to a work credential, or API-key variables are set, review those locally before testing. Do not clear shared settings blindly. The script does not load `.env` files; it uses the PowerShell environment above.

## 6. Add ADK after the SDK call works

Keep the same environment variables. From the repository root:

```powershell
New-Item -ItemType Directory -Path backend\app\agents -Force
Set-Location backend\app\agents
& ..\..\..\.venv\Scripts\adk.exe create nutrition_agent
```

If prompted for the model backend, select the Google Cloud/Vertex AI option and the personal project. Check generated `.env` settings match the variables above. Do not choose the AI Studio API-key route for this project.

Replace generated `nutrition_agent/agent.py` with this small agent:

```python
import os
from google.adk.agents import LlmAgent

root_agent = LlmAgent(
    name="nutrition_agent",
    model=os.environ["GEMINI_MODEL"],
    instruction=(
        "You are a nutrition tracking prototype. Explain capabilities briefly. "
        "You have no food research or database tools yet. "
        "Do not claim to save meals or verify nutrition sources."
    ),
)
```

Then, still inside `backend/app/agents`, run:

```powershell
& ..\..\..\.venv\Scripts\adk.exe run nutrition_agent
```

Enter a short test message, such as `What can this prototype do?`. Each agent turn can invoke the paid model. For the optional local browser development UI, stop the CLI session and run `adk web` using the same executable path. Use the localhost URL printed by ADK; the development UI is not the production app.

## Troubleshooting and completion

| Symptom | Check |
| --- | --- |
| Python not found | Install Python, reopen PowerShell, run `py -3.13 --version`. |
| Default credentials missing / 401 | Complete ADC login in the correct personal account. |
| 403 | Project ID, billing, enabled API, calling identity, IAM, and quota-project permissions. |
| 404 / model not found | Current model lifecycle, exact model ID, endpoint location, and project access. |
| 429 | Quota or temporary capacity; inspect the error before a limited retry. |
| Cloud CLI log permission warning inside Codex | Our sandbox cannot write the normal user-profile log path; do not change Windows permissions to fix that. User-run terminal or an approved command may be needed. |

Complete this milestone when the direct script returns text, ADK returns a response, and actual token usage is inspected. Until then, connectivity is unverified. Next we can add one deterministic tool and structured Pydantic validation, then connect the agent through FastAPI.

## Official references

- [Google Cloud Gemini quickstart](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/start)
- [ADK Python quickstart](https://adk.dev/get-started/python/)
- [ADK Google Cloud authentication](https://adk.dev/get-started/google-cloud/)
- [ADK Gemini configuration](https://adk.dev/agents/models/google-gemini/)
- [Google Gen AI Python SDK](https://github.com/googleapis/python-genai)
- [Model lifecycle](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/model-versions)
- [Model pricing](https://cloud.google.com/model-garden/pricing)
- [Budget alerts](https://docs.cloud.google.com/billing/docs/how-to/budgets)
