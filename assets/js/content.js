"use strict";
window.PORTFOLIO_CONTENT = {
  "projects": [
    {
      "id": "appsec",
      "category": "Source review tooling",
      "title": "AppSec Assistant",
      "description": "A better starting point for manual code review. Follow request input through Python helpers, keep the evidence, and decide where to look next.",
      "cover": "source-review",
      "alt": "Illustrated Python source file connected to an evidence-based review queue.",
      "tags": [
        "Python AST",
        "Static analysis",
        "SARIF"
      ],
      "url": "projects/appsec-assistant.html",
      "link": "Explore the case study",
      "source": "https://github.com/Raghava-Gatadi/appsec-assistant",
      "highlights": [
        "Bounded, same-file Python helper-call analysis.",
        "Prioritized review queues with source-to-operation evidence.",
        "Self-contained HTML, JSON, and SARIF reports."
      ],
      "scope": "An analyst-assisted first pass. Findings still require manual validation."
    },
    {
      "id": "automation",
      "category": "Practical security automation",
      "title": "Small tools. Useful answers.",
      "description": "A growing Python toolkit for HTTP/TLS configuration, secret patterns, dependency advisories, DNS records, and exposure triage.",
      "cover": "automation-kit",
      "alt": "Illustrated command-line security toolkit with HTTP, secret-pattern, and dependency checks.",
      "tags": [
        "Python",
        "HTTP / TLS",
        "OSV"
      ],
      "url": "https://github.com/Raghava-Gatadi/automation-scripts",
      "link": "Open the toolkit",
      "source": null,
      "highlights": [
        "Standard-library Python utilities for repeatable first-pass checks.",
        "Structured reporting for configuration and exposure candidates.",
        "Exact-version dependency advisory queries using OSV."
      ],
      "scope": "Heuristic checks support review. They do not establish exploitability or validate credentials."
    },
    {
      "id": "gittuf",
      "category": "Collaborative open-source work",
      "title": "Trust, built into the workflow.",
      "description": "Contributions to gittuf: familiar Git commands, security policy metadata, signed-commit testing, and a focused Windows test fix.",
      "cover": "git-trust",
      "alt": "Illustrated Git branch graph linked to security policy metadata and the Reference State Log.",
      "tags": [
        "Go",
        "Git",
        "Software supply chain"
      ],
      "url": "posts/gittuf-research-project.html",
      "link": "Read the contribution notes",
      "source": null,
      "highlights": [
        "Co-developed clone, push, pull, and fetch command routing.",
        "Integrated existing gittuf APIs for RSL recording and metadata synchronization.",
        "Contributed merged signed-commit testing and a Windows display-test fix."
      ],
      "scope": "Collaborative internship and later upstream work; the case study links the merged contributions."
    }
  ]
};
