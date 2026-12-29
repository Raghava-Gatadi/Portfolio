"use strict";
window.PORTFOLIO_CONTENT = {
  "pages": [
    {
      "title": "Selected work",
      "category": "Home",
      "url": "index.html#work",
      "description": "AppSec Assistant, automation, and gittuf."
    },
    {
      "title": "Authorization playground",
      "category": "Interactive",
      "url": "index.html#playground",
      "description": "Try the missing owner-check demo."
    },
    {
      "title": "Experience & background",
      "category": "About",
      "url": "index.html#about",
      "description": "CypherEdge, NYU Secure Systems Lab, and UMD."
    },
    {
      "title": "Application Security Engineer",
      "category": "Page",
      "url": "index.html",
      "description": "Raghava Gatadi — application security engineer, OSWE, source-review tooling, and open-source security work. Explore projects, field notes, and an interactive security playground."
    },
    {
      "title": "Credentials",
      "category": "Page",
      "url": "pages/certifications.html",
      "description": "Completed OSWE and CCSK v5 certifications, Google and Cisco credentials, and cybersecurity education."
    },
    {
      "title": "Contact",
      "category": "Page",
      "url": "pages/contact.html",
      "description": "Contact Raghava Gatadi for application security opportunities and open-source collaboration."
    },
    {
      "title": "Projects",
      "category": "Page",
      "url": "pages/projects.html",
      "description": "Explore source-review tooling, security automation, collaborative gittuf contributions, and cloud-security labs."
    },
    {
      "title": "Research",
      "category": "Page",
      "url": "pages/research.html",
      "description": "Undergraduate research into IoT intrusion detection and lightweight authentication."
    },
    {
      "title": "Field Notes",
      "category": "Page",
      "url": "pages/writing.html",
      "description": "Security field notes by Raghava Gatadi: application security, cloud labs, software supply-chain work, and research."
    },
    {
      "title": "Access control: beyond the login screen",
      "category": "Notes",
      "url": "posts/access-control-vulnerabilities.html",
      "description": "Lab notes on IDOR, horizontal and vertical privilege escalation, and testing authorization at the server."
    },
    {
      "title": "Where authentication breaks",
      "category": "Notes",
      "url": "posts/authentication-vulnerabilities.html",
      "description": "Enumeration, password resets, session handling, and multi-factor logic explored through web security labs."
    },
    {
      "title": "AWS Breach Investigation: Reconstructing a 48-Minute Attack",
      "category": "Notes",
      "url": "posts/aws-breach-timeline.html",
      "description": "Forensic reconstruction of a simulated AWS breach using CloudTrail logs, tracing attacker movement from compromised credentials to S3 data exfiltration."
    },
    {
      "title": "Detecting an AWS attack with CloudTrail",
      "category": "Notes",
      "url": "posts/aws-security-monitoring.html",
      "description": "Six Splunk detections and a reconstructed attack timeline using the Invictus IR red-team dataset."
    },
    {
      "title": "When an application bug reaches the cloud",
      "category": "Notes",
      "url": "posts/ec2-ssrf-imds.html",
      "description": "A CloudGoat lab tracing SSRF through EC2 metadata, IAM credentials, S3, and Lambda, followed by log-based investigation."
    },
    {
      "title": "Breaking Gandalf: Solving Lakera's Prompt Injection Challenge",
      "category": "Notes",
      "url": "posts/gandalf-prompt-injection.html",
      "description": "A walkthrough of solving all 8 levels of Lakera's Gandalf challenge, exploring escalating LLM defenses and creative bypass techniques for prompt injection attacks."
    },
    {
      "title": "Contributing to trust in Git workflows",
      "category": "Notes",
      "url": "posts/gittuf-research-project.html",
      "description": "Verified collaborative contributions to gittuf: Go command compatibility, signed-commit tests, and a Windows display-test fix."
    },
    {
      "title": "Reviewing cloud infrastructure for risk",
      "category": "Notes",
      "url": "posts/hipaa-compliance-audit.html",
      "description": "A course audit of AWS infrastructure templates, with HIPAA and CIS control gaps and remediation recommendations."
    },
    {
      "title": "Securing IoT Networks with Federated Learning & Autoencoders",
      "category": "Notes",
      "url": "posts/iot-federated-learning.html",
      "description": "Research combining autoencoder-based anomaly detection with federated learning for privacy-preserving IoT intrusion detection, including adversarial robustness analysis."
    },
    {
      "title": "Operation Broken Bridge",
      "category": "Notes",
      "url": "posts/operation-broken-bridge.html",
      "description": "A multi-cloud exercise in connectivity troubleshooting, IAM review, and a proposed zero-trust redesign."
    },
    {
      "title": "PUF-Based Lightweight Authentication for IoT WiFi Networks",
      "category": "Notes",
      "url": "posts/puf-iot-authentication.html",
      "description": "Designing a lightweight authentication protocol using Physically Unclonable Functions (PUFs) to secure resource-constrained IoT devices against MAC spoofing and replay attacks."
    },
    {
      "title": "SQL injection: from input to query",
      "category": "Notes",
      "url": "posts/sql-injection-vulnerabilities.html",
      "description": "UNION, Boolean and time-based techniques, database enumeration, and the defenses that separate data from query structure."
    },
    {
      "title": "AppSec Assistant",
      "category": "Project",
      "url": "projects/appsec-assistant.html",
      "description": "An offline Python source-security review tool: bounded same-file call-flow analysis, prioritized review queues, and evidence-rich reports."
    }
  ],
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
