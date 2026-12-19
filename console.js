
(async () => {
  const expiryDate = "2126-05-08T08:00:00Z";
  const keyName = "api";

  try {
    console.log("%c[NVIDIA] Fetching user context...", "color:#76b900;font-weight:bold");

    // 1. Get NVIDIA account context
    const contextResponse = await fetch(
      "https://api.ngc.nvidia.com/user-context",
      {
        method: "GET",
        credentials: "include"
      }
    );

    if (!contextResponse.ok) {
      throw new Error(`User context failed: HTTP ${contextResponse.status}`);
    }

    const d = await contextResponse.json();

    if (!d.orgName) {
      throw new Error("Organization name not found in user context.");
    }

    const orgName = d.orgName;

    console.log("[NVIDIA] Organization:", orgName);

    // 2. Build API key request
    const url =
      `https://api.ngc.nvidia.com/v3/orgs/${encodeURIComponent(orgName)}` +
      "/keys/type/AI_PLAYGROUNDS_KEY";

    const payload = {
      expiryDate,
      name: keyName,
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

    console.log("[NVIDIA] Creating API key...");

    // 3. Create API key
    const response = await fetch(url, {
      method: "POST",
      credentials: "include",
      headers: {
        "content-type": "application/json"
      },
      body: JSON.stringify(payload)
    });

    const responseText = await response.text();

    let result;

    try {
      result = JSON.parse(responseText);
    } catch {
      result = { rawResponse: responseText };
    }

    if (!response.ok) {
      throw new Error(
        `NVIDIA key creation failed: HTTP ${response.status}. ` +
        responseText
      );
    }

    // 4. Extract API key
    const apiKey = result?.apiKey?.value;

    if (!apiKey) {
      console.log("[NVIDIA] Response:", result);
      throw new Error("API key not found in response.");
    }

    console.log(
      "%c[NVIDIA] API KEY CREATED SUCCESSFULLY",
      "color:#76b900;font-size:16px;font-weight:bold"
    );

    console.log("Organization:", orgName);
    console.log("API Key:", apiKey);

    // 5. Save response as TXT
    const output = [
      "NVIDIA API KEY",
      "========================",
      `Organization: ${orgName}`,
      `Created: ${new Date().toISOString()}`,
      `API Key: ${apiKey}`,
      "",
      "Full API Response:",
      JSON.stringify(result, null, 2)
    ].join("\n");

    const blob = new Blob([output], {
      type: "text/plain;charset=utf-8"
    });

    const downloadUrl = URL.createObjectURL(blob);
    const a = document.createElement("a");

    a.href = downloadUrl;
    a.download = "nvidia-api-key.txt";
    a.click();

    URL.revokeObjectURL(downloadUrl);

    console.log("[NVIDIA] Saved nvidia-api-key.txt");

    return result;

  } catch (error) {
    console.error(
      "%c[NVIDIA ERROR]",
      "color:red;font-weight:bold",
      error
    );

    throw error;
  }
})();
