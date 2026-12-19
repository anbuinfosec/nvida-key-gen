
const API_BASE = "https://api.ngc.nvidia.com";
const FIXED_KEY_NAME = "AnbuSoft";

const organizationInput = document.getElementById("organization");
const expiryInput = document.getElementById("expiry");
const generateButton = document.getElementById("generate");
const refreshButton = document.getElementById("refreshOrg");
const sessionStatus = document.getElementById("sessionStatus");
const message = document.getElementById("message");
const resultSection = document.getElementById("resultSection");
const apiKeyOutput = document.getElementById("apiKey");
const copyButton = document.getElementById("copyKey");

function setMessage(text, type = "") {
  message.textContent = text;
  message.className = `message ${type}`;
}

function setDefaultExpiry() {
  const date = new Date();
  date.setFullYear(date.getFullYear() + 1);

  const localDate = new Date(
    date.getTime() - date.getTimezoneOffset() * 60000
  );

  expiryInput.value = localDate.toISOString().slice(0, 10);
}

function getExpiryISO() {
  if (!expiryInput.value) return null;

  // Use end-of-day UTC for the selected date.
  return `${expiryInput.value}T23:59:59Z`;
}

async function detectOrganization() {
  sessionStatus.textContent = "Checking NVIDIA login...";
  refreshButton.disabled = true;

  try {
    const response = await fetch(`${API_BASE}/user-context`, {
      method: "GET",
      credentials: "include",
      headers: {
        Accept: "application/json"
      }
    });

    if (!response.ok) {
      throw new Error(`Organization lookup failed: HTTP ${response.status}`);
    }

    const data = await response.json();

    const org =
      data.orgName ||
      data.organizationName ||
      data.org?.name ||
      data.organization?.name ||
      data.currentOrg?.name;

    if (!org) {
      throw new Error("No organization was returned by NVIDIA.");
    }

    organizationInput.value = org;
    sessionStatus.textContent = `Organization detected: ${org}`;
    setMessage("NVIDIA organization detected.", "success");
  } catch (error) {
    sessionStatus.textContent = "Automatic detection unavailable.";
    setMessage(
      `${error.message} Sign in to NVIDIA NGC, then try Refresh. You can also enter your organization manually.`,
      "error"
    );
  } finally {
    refreshButton.disabled = false;
  }
}

async function generateApiKey() {
  const org = organizationInput.value.trim();
  const expiryDate = getExpiryISO();

  if (!org) {
    setMessage("Enter your NVIDIA organization name or ID.", "error");
    organizationInput.focus();
    return;
  }

  if (!expiryDate) {
    setMessage("Select an expiration date.", "error");
    return;
  }

  generateButton.disabled = true;
  generateButton.textContent = "Generating...";
  resultSection.hidden = true;
  apiKeyOutput.value = "";
  setMessage("Sending request to NVIDIA NGC...");

  try {
    const endpoint =
      `${API_BASE}/v3/orgs/${encodeURIComponent(org)}` +
      "/keys/type/AI_PLAYGROUNDS_KEY";

    const payload = {
      expiryDate,
      name: FIXED_KEY_NAME,
      type: "AI_PLAYGROUNDS_KEY",
      policies: [
        {
          product: "nv-cloud-functions",
          scopes: ["invoke_function"],
          resources: [
            {
              id: "*",
              type: "account-functions"
            }
          ]
        }
      ]
    };

    const response = await fetch(endpoint, {
      method: "POST",
      credentials: "include",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json"
      },
      body: JSON.stringify(payload)
    });

    const responseText = await response.text();

    let data;
    try {
      data = responseText ? JSON.parse(responseText) : {};
    } catch {
      data = { rawResponse: responseText };
    }

    if (!response.ok) {
      const detail =
        data?.message ||
        data?.error ||
        data?.detail ||
        data?.rawResponse ||
        response.statusText;

      throw new Error(`NVIDIA API error (${response.status}): ${detail}`);
    }

    const generatedKey =
      data?.result?.apiKey?.value ||
      data?.apiKey?.value ||
      data?.result?.key ||
      data?.key;

    if (!generatedKey) {
      throw new Error(
        "NVIDIA responded, but the API key was not found in the response. Check the response format."
      );
    }

    apiKeyOutput.value = generatedKey;
    resultSection.hidden = false;
    setMessage("API key generated successfully.", "success");
  } catch (error) {
    setMessage(error.message, "error");
  } finally {
    generateButton.disabled = false;
    generateButton.textContent = "Generate API Key";
  }
}

async function copyApiKey() {
  const key = apiKeyOutput.value;

  if (!key) return;

  try {
    await navigator.clipboard.writeText(key);
    setMessage("API key copied to clipboard.", "success");
  } catch {
    apiKeyOutput.focus();
    apiKeyOutput.select();
    const copied = document.execCommand("copy");
    setMessage(
      copied ? "API key copied." : "Could not copy. Select and copy it manually.",
      copied ? "success" : "error"
    );
  }
}

refreshButton.addEventListener("click", detectOrganization);
generateButton.addEventListener("click", generateApiKey);
copyButton.addEventListener("click", copyApiKey);

setDefaultExpiry();
detectOrganization();
