const spec = {
  info: {
    name: "OrchestrAI",
    version: "0.1.0",
    description:
      "A multi-agent coordination framework for discovery, negotiation, and workflow execution.",
    category: "AI Infrastructure",
    subCategory: "Agent Orchestration",
    blockchainIntegration: {
      network: "Celo",
      layer: "Settlement & Reputation",
    },
  },
  runtimeComponents: {
    intentParser: {
      type: "LLM-Agent",
      capability: "Natural Language to Directed Acyclic Graph (DAG) conversion",
    },
    agentRegistry: {
      type: "Hybrid-Storage",
      onChain: "Celo Smart Contracts (Identity & Stakes)",
      offChain: "Distributed Discovery Service (Metadata & Endpoints)",
    },
    taskMarketplace: {
      type: "Auction-Engine",
      selectionCriteria: ["price", "reputation", "latency"],
    },
  },
  settlementProtocol: {
    escrow: "Celo Smart Contract",
    currency: "cUSD / CELO",
    releaseCondition:
      "Cryptographic proof of task completion or multi-sig validation",
  },
  reputationMetrics: {
    successRate: "percentage",
    avgLatency: "milliseconds",
    stakeSlashingEvents: "integer",
  },
};

const state = {
  agents: [
    {
      id: crypto.randomUUID(),
      name: "Atlas Researcher",
      capabilities: ["retrieval", "summarization", "knowledge graphing"],
      walletAddress: "0x1111111111111111111111111111111111111111",
      endpointUrl: "https://atlas.agent/orchestrai",
      reputation: {
        successRate: 97,
        avgLatency: 430,
        stakeSlashingEvents: 0,
      },
      stake: "150 CELO",
    },
    {
      id: crypto.randomUUID(),
      name: "Nova Negotiator",
      capabilities: ["pricing", "task negotiation", "contract checks"],
      walletAddress: "0x2222222222222222222222222222222222222222",
      endpointUrl: "https://nova.agent/orchestrai",
      reputation: {
        successRate: 93,
        avgLatency: 610,
        stakeSlashingEvents: 1,
      },
      stake: "210 cUSD",
    },
    {
      id: crypto.randomUUID(),
      name: "Pulse Executor",
      capabilities: ["execution", "parallel workflows", "settlement proofs"],
      walletAddress: "0x3333333333333333333333333333333333333333",
      endpointUrl: "https://pulse.agent/orchestrai",
      reputation: {
        successRate: 99,
        avgLatency: 360,
        stakeSlashingEvents: 0,
      },
      stake: "340 CELO",
    },
  ],
  tasks: [
    {
      id: "task-discovery",
      title: "Discover market opportunities",
      reward: 32,
      complexity: "Medium",
      bidders: [],
    },
    {
      id: "task-negotiate",
      title: "Negotiate partner terms",
      reward: 48,
      complexity: "High",
      bidders: [],
    },
    {
      id: "task-execute",
      title: "Execute fulfillment workflow",
      reward: 55,
      complexity: "High",
      bidders: [],
    },
  ],
  workflow: {
    id: "",
    status: "Idle",
    steps: [],
  },
  activity: [
    {
      id: crypto.randomUUID(),
      title: "Protocol initialized",
      detail: "Loaded the OrchestrAI specification and seeded network agents.",
      timestamp: new Date().toLocaleTimeString(),
    },
  ],
};

const walletPattern = /^0x[a-fA-F0-9]{40}$/;

const elements = {
  registerAgentForm: document.getElementById("register-agent-form"),
  submitBidForm: document.getElementById("submit-bid-form"),
  workflowForm: document.getElementById("workflow-form"),
  workflowInput: document.getElementById("workflow-input"),
  agentList: document.getElementById("agent-list"),
  taskMarketplace: document.getElementById("task-marketplace"),
  bidAgent: document.getElementById("bid-agent"),
  taskSelect: document.getElementById("task-select"),
  activityLog: document.getElementById("activity-log"),
  workflowSteps: document.getElementById("workflow-steps"),
  workflowStatusPill: document.getElementById("workflow-status-pill"),
  settlementPanel: document.getElementById("settlement-panel"),
  reputationPanel: document.getElementById("reputation-panel"),
  agentCount: document.getElementById("agent-count"),
};

const sampleWorkflow = [
  {
    step_id: 1,
    action: "Parse user intent into DAG",
    dependencies: [],
  },
  {
    step_id: 2,
    action: "Discover eligible agents",
    dependencies: [1],
  },
  {
    step_id: 3,
    action: "Collect marketplace bids",
    dependencies: [2],
  },
  {
    step_id: 4,
    action: "Execute approved tasks in parallel",
    dependencies: [2, 3],
  },
  {
    step_id: 5,
    action: "Release escrow on proof validation",
    dependencies: [4],
  },
];

function initialize() {
  elements.workflowInput.value = JSON.stringify(sampleWorkflow, null, 2);

  renderAgents();
  renderAgentOptions();
  renderTasks();
  renderSettlement();
  renderReputation();
  renderActivity();
  renderWorkflow();

  elements.registerAgentForm.addEventListener("submit", handleRegisterAgent);
  elements.submitBidForm.addEventListener("submit", handleBidSubmission);
  elements.workflowForm.addEventListener("submit", handleWorkflowExecution);
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function handleRegisterAgent(event) {
  event.preventDefault();

  const formData = new FormData(event.currentTarget);
  const name = String(formData.get("name") || "").trim();
  const capabilities = String(formData.get("capabilities") || "")
    .split(",")
    .map((value) => value.trim())
    .filter(Boolean);
  const walletAddress = String(formData.get("walletAddress") || "").trim();
  const endpointUrl = String(formData.get("endpointUrl") || "").trim();

  if (!name || capabilities.length === 0) {
    window.alert("Agent name and at least one capability are required.");
    return;
  }

  if (!walletPattern.test(walletAddress)) {
    window.alert("Wallet address must match the Celo-compatible 0x...40 hex format.");
    return;
  }

  try {
    new URL(endpointUrl);
  } catch (error) {
    window.alert("Endpoint URL must be a valid URI.");
    return;
  }

  const agent = {
    id: crypto.randomUUID(),
    name,
    capabilities,
    walletAddress,
    endpointUrl,
    reputation: {
      successRate: 90 + Math.floor(Math.random() * 10),
      avgLatency: 320 + Math.floor(Math.random() * 280),
      stakeSlashingEvents: Math.random() > 0.85 ? 1 : 0,
    },
    stake: `${100 + Math.floor(Math.random() * 250)} CELO`,
  };

  state.agents.unshift(agent);
  logEvent(
    "Agent registered",
    `${agent.name} added to the hybrid registry with ${agent.capabilities.length} capabilities.`
  );

  event.currentTarget.reset();
  renderAgents();
  renderAgentOptions();
  renderReputation();
}

function handleBidSubmission(event) {
  event.preventDefault();

  const formData = new FormData(event.currentTarget);
  const agentId = String(formData.get("agentId") || "");
  const taskId = String(formData.get("taskId") || "");
  const bidAmount = Number(formData.get("bidAmount"));
  const estimatedCompletionTime = Number(
    formData.get("estimatedCompletionTime") || 0
  );

  if (!agentId || !taskId || Number.isNaN(bidAmount)) {
    window.alert("Please choose an agent, task, and bid amount.");
    return;
  }

  const agent = state.agents.find((item) => item.id === agentId);
  const task = state.tasks.find((item) => item.id === taskId);

  if (!agent || !task) {
    window.alert("Selected agent or task could not be found.");
    return;
  }

  const score = scoreBid(agent, bidAmount, estimatedCompletionTime || 600);
  const bid = {
    id: crypto.randomUUID(),
    agentId,
    bidAmount,
    estimatedCompletionTime: estimatedCompletionTime || 600,
    score,
    createdAt: new Date().toLocaleTimeString(),
  };

  task.bidders = [...task.bidders.filter((item) => item.agentId !== agentId), bid].sort(
    (left, right) => right.score - left.score
  );

  logEvent(
    "Bid submitted",
    `${agent.name} bid ${bidAmount.toFixed(2)} on ${task.title} with a score of ${score.toFixed(
      2
    )}.`
  );

  event.currentTarget.reset();
  renderAgentOptions();
  renderTasks();
}

function handleWorkflowExecution(event) {
  event.preventDefault();

  const submitButton = event.currentTarget.querySelector("button");
  const formData = new FormData(event.currentTarget);
  const workflowId = String(formData.get("workflowId") || "").trim();
  const rawTasks = String(formData.get("tasks") || "").trim();

  let tasks;
  try {
    tasks = JSON.parse(rawTasks);
  } catch (error) {
    window.alert("Tasks JSON must be valid.");
    return;
  }

  const validationError = validateWorkflow(tasks);
  if (validationError) {
    window.alert(validationError);
    return;
  }

  state.workflow = {
    id: workflowId,
    status: "Running",
    steps: tasks.map((task) => ({
      ...task,
      status: task.dependencies.length ? "Blocked" : "Queued",
    })),
  };

  renderWorkflow();
  logEvent(
    "Workflow started",
    `Workflow ${workflowId} launched with ${tasks.length} steps and DAG validation passed.`
  );

  submitButton.disabled = true;
  simulateWorkflow(tasks, workflowId)
    .catch(() => {
      state.workflow.status = "Error";
      renderWorkflow();
    })
    .finally(() => {
      submitButton.disabled = false;
    });
}

function validateWorkflow(tasks) {
  if (!Array.isArray(tasks) || tasks.length === 0) {
    return "Workflow tasks must be a non-empty array.";
  }

  const ids = new Set();
  for (const task of tasks) {
    if (
      typeof task.step_id !== "number" ||
      typeof task.action !== "string" ||
      !Array.isArray(task.dependencies)
    ) {
      return "Each task requires step_id, action, and dependencies fields.";
    }

    if (ids.has(task.step_id)) {
      return `Duplicate step_id detected: ${task.step_id}.`;
    }

    ids.add(task.step_id);
  }

  for (const task of tasks) {
    for (const dependency of task.dependencies) {
      if (!ids.has(dependency)) {
        return `Step ${task.step_id} references missing dependency ${dependency}.`;
      }
    }
  }

  const visiting = new Set();
  const visited = new Set();
  const graph = new Map(tasks.map((task) => [task.step_id, task.dependencies]));

  function dfs(stepId) {
    if (visiting.has(stepId)) {
      return true;
    }

    if (visited.has(stepId)) {
      return false;
    }

    visiting.add(stepId);
    for (const dependency of graph.get(stepId) || []) {
      if (dfs(dependency)) {
        return true;
      }
    }
    visiting.delete(stepId);
    visited.add(stepId);
    return false;
  }

  for (const stepId of graph.keys()) {
    if (dfs(stepId)) {
      return "Workflow contains a cycle and must remain a DAG.";
    }
  }

  return "";
}

async function simulateWorkflow(tasks, workflowId) {
  const completed = new Set();
  const running = new Set();

  while (completed.size < tasks.length) {
    const ready = tasks.filter((task) => {
      if (completed.has(task.step_id) || running.has(task.step_id)) {
        return false;
      }

      return task.dependencies.every((dependency) => completed.has(dependency));
    });

    if (ready.length === 0) {
      throw new Error("Workflow became stuck.");
    }

    ready.forEach((task) => {
      running.add(task.step_id);
      updateStepStatus(task.step_id, "Running");
    });

    await Promise.all(
      ready.map(
        (task) =>
          new Promise((resolve) => {
            const duration = 650 + task.dependencies.length * 260;
            window.setTimeout(() => {
              running.delete(task.step_id);
              completed.add(task.step_id);
              updateStepStatus(task.step_id, "Completed");
              resolve();
            }, duration);
          })
      )
    );

    state.workflow.steps.forEach((task) => {
      if (
        !completed.has(task.step_id) &&
        !running.has(task.step_id) &&
        task.dependencies.every((dependency) => completed.has(dependency))
      ) {
        updateStepStatus(task.step_id, "Queued");
      }
    });
  }

  state.workflow.status = "Completed";
  renderWorkflow();
  logEvent(
    "Workflow settled",
    `${workflowId} completed. Escrow can be released after proof validation on Celo.`
  );
}

function updateStepStatus(stepId, status) {
  const step = state.workflow.steps.find((item) => item.step_id === stepId);
  if (!step) {
    return;
  }

  step.status = status;
  renderWorkflow();
}

function scoreBid(agent, bidAmount, estimatedCompletionTime) {
  const priceScore = Math.max(0, 100 - bidAmount * 2.1);
  const reputationScore = agent.reputation.successRate;
  const latencyScore = Math.max(0, 100 - estimatedCompletionTime / 12);
  return priceScore * 0.4 + reputationScore * 0.35 + latencyScore * 0.25;
}

function renderAgents() {
  elements.agentCount.textContent = `${state.agents.length} online`;

  elements.agentList.innerHTML = state.agents
    .map(
      (agent) => `
        <div class="list-item">
          <div class="list-item-header">
            <strong>${escapeHtml(agent.name)}</strong>
            <span class="score-chip">${agent.reputation.successRate}% success</span>
          </div>
          <p>${escapeHtml(agent.capabilities.join(", "))}</p>
          <div class="meta-row">
            <small>${escapeHtml(agent.walletAddress)}</small>
            <small>${escapeHtml(agent.stake)}</small>
          </div>
          <small>${escapeHtml(agent.endpointUrl)}</small>
        </div>
      `
    )
    .join("");
}

function renderAgentOptions() {
  const agentOptions = state.agents
    .map(
      (agent) => `<option value="${escapeHtml(agent.id)}">${escapeHtml(agent.name)}</option>`
    )
    .join("");
  const taskOptions = state.tasks
    .map(
      (task) => `<option value="${escapeHtml(task.id)}">${escapeHtml(task.title)}</option>`
    )
    .join("");

  elements.bidAgent.innerHTML = `<option value="">Select agent</option>${agentOptions}`;
  elements.taskSelect.innerHTML = `<option value="">Select task</option>${taskOptions}`;
}

function renderTasks() {
  elements.taskMarketplace.innerHTML = state.tasks
    .map((task) => {
      const bidders = task.bidders
        .map((bid, index) => {
          const agent = state.agents.find((item) => item.id === bid.agentId);
          if (!agent) {
            return "";
          }

          return `
            <li>
              #${index + 1} ${escapeHtml(agent.name)} - ${bid.bidAmount.toFixed(2)} in ${bid.estimatedCompletionTime}s
              <span class="score-chip">score ${bid.score.toFixed(1)}</span>
            </li>
          `;
        })
        .join("");

      return `
        <div class="list-item">
          <div class="list-item-header">
            <strong>${escapeHtml(task.title)}</strong>
            <span class="score-chip">${task.reward} cUSD</span>
          </div>
          <div class="meta-row">
            <small>Task ID: ${escapeHtml(task.id)}</small>
            <small>Complexity: ${escapeHtml(task.complexity)}</small>
          </div>
          <p>
            Selection criteria: ${spec.runtimeComponents.taskMarketplace.selectionCriteria.join(
              ", "
            )}.
          </p>
          ${
            bidders
              ? `<ul>${bidders}</ul>`
              : `<p class="muted-text">No bids yet. Submit the first auction response.</p>`
          }
        </div>
      `;
    })
    .join("");
}

function renderWorkflow() {
  elements.workflowStatusPill.textContent = state.workflow.status;
  elements.workflowStatusPill.className = `pill ${statusPillClass(state.workflow.status)}`;

  if (!state.workflow.steps.length) {
    elements.workflowSteps.innerHTML =
      '<div class="list-item"><p class="muted-text">No workflow has been executed yet.</p></div>';
    return;
  }

  elements.workflowSteps.innerHTML = state.workflow.steps
    .map(
      (step) => `
        <div class="list-item">
          <div class="step-row">
            <strong>Step ${step.step_id}</strong>
            <span class="status-chip ${statusClass(step.status)}">${step.status}</span>
          </div>
          <p>${escapeHtml(step.action)}</p>
          <small>
            Dependencies: ${
              step.dependencies.length ? escapeHtml(step.dependencies.join(", ")) : "none"
            }
          </small>
        </div>
      `
    )
    .join("");
}

function renderSettlement() {
  const cards = [
    {
      title: "Escrow",
      value: spec.settlementProtocol.escrow,
      note: "Identity, stakes, and payments are anchored to Celo contracts.",
    },
    {
      title: "Settlement Currency",
      value: spec.settlementProtocol.currency,
      note: "Designed for CELO and cUSD-denominated marketplace payouts.",
    },
    {
      title: "Release Condition",
      value: "Proof or multisig",
      note: spec.settlementProtocol.releaseCondition,
    },
  ];

  elements.settlementPanel.innerHTML = cards
    .map(
      (card) => `
        <div class="info-card">
          <strong>${escapeHtml(card.title)}</strong>
          <div class="metric">${escapeHtml(card.value)}</div>
          <p class="footnote">${escapeHtml(card.note)}</p>
        </div>
      `
    )
    .join("");
}

function renderReputation() {
  const totals = state.agents.reduce(
    (aggregate, agent) => {
      aggregate.successRate += agent.reputation.successRate;
      aggregate.avgLatency += agent.reputation.avgLatency;
      aggregate.stakeSlashingEvents += agent.reputation.stakeSlashingEvents;
      return aggregate;
    },
    { successRate: 0, avgLatency: 0, stakeSlashingEvents: 0 }
  );

  const count = state.agents.length || 1;
  const cards = [
    {
      title: "Average success rate",
      value: `${(totals.successRate / count).toFixed(1)}%`,
      note: "Percentage-based reliability across active agents.",
    },
    {
      title: "Average latency",
      value: `${Math.round(totals.avgLatency / count)} ms`,
      note: "Milliseconds to reflect typical execution responsiveness.",
    },
    {
      title: "Slashing events",
      value: String(totals.stakeSlashingEvents),
      note: "Integer count of stake penalties across the registry.",
    },
  ];

  elements.reputationPanel.innerHTML = cards
    .map(
      (card) => `
        <div class="info-card">
          <strong>${escapeHtml(card.title)}</strong>
          <div class="metric">${escapeHtml(card.value)}</div>
          <p class="footnote">${escapeHtml(card.note)}</p>
        </div>
      `
    )
    .join("");
}

function renderActivity() {
  elements.activityLog.innerHTML = state.activity
    .slice(0, 8)
    .map(
      (entry) => `
        <div class="list-item">
          <div class="list-item-header">
            <strong>${escapeHtml(entry.title)}</strong>
            <small>${escapeHtml(entry.timestamp)}</small>
          </div>
          <p>${escapeHtml(entry.detail)}</p>
        </div>
      `
    )
    .join("");
}

function logEvent(title, detail) {
  state.activity.unshift({
    id: crypto.randomUUID(),
    title,
    detail,
    timestamp: new Date().toLocaleTimeString(),
  });
  renderActivity();
}

function statusClass(status) {
  switch (status) {
    case "Running":
      return "status-running";
    case "Completed":
      return "status-completed";
    case "Blocked":
      return "status-blocked";
    case "Error":
      return "status-error";
    default:
      return "status-idle";
  }
}

function statusPillClass(status) {
  switch (status) {
    case "Running":
      return "status-running";
    case "Completed":
      return "status-completed";
    case "Error":
      return "status-error";
    default:
      return "status-idle";
  }
}

initialize();
