window.LOVI_REPLAY = {
  "id": "CVE-2024-3586",
  "mode": "DEMO",
  "original": {
    "total": 500,
    "unconfirmed": 500
  },
  "stages": [
    {
      "name": "Initial scan",
      "evidence": [
        1,
        2,
        3,
        4
      ],
      "updates": [
        1,
        2,
        3
      ],
      "pending": [
        1
      ],
      "approved": [],
      "runs": [
        1
      ]
    },
    {
      "name": "Advisory approved",
      "evidence": [
        1,
        2,
        3,
        4
      ],
      "updates": [
        1,
        2,
        3,
        4
      ],
      "pending": [],
      "approved": [
        1
      ],
      "runs": [
        1
      ]
    },
    {
      "name": "Revised release",
      "evidence": [
        1,
        2,
        3,
        4,
        5,
        6
      ],
      "updates": [
        1,
        2,
        3,
        4,
        5
      ],
      "pending": [
        2
      ],
      "approved": [
        1
      ],
      "runs": [
        1,
        2
      ]
    },
    {
      "name": "Withdrawal approved",
      "evidence": [
        1,
        2,
        3,
        4,
        5,
        6
      ],
      "updates": [
        1,
        2,
        3,
        4,
        5,
        6
      ],
      "pending": [],
      "approved": [
        1,
        2
      ],
      "runs": [
        1,
        2
      ]
    },
    {
      "name": "Repeat scan",
      "evidence": [
        1,
        2,
        3,
        4,
        5,
        6
      ],
      "updates": [
        1,
        2,
        3,
        4,
        5,
        6
      ],
      "pending": [],
      "approved": [
        1,
        2
      ],
      "runs": [
        1,
        2,
        3
      ]
    }
  ],
  "evidence": [
    {
      "id": 1,
      "run_id": 1,
      "mode": "DEMO",
      "kind": "PATCH_AVAILABLE",
      "source": "DEMO fixture",
      "url": "https://demo.invalid/CVE-2024-3586/patch",
      "published": "2024-01-01",
      "revised": null,
      "detected": "2026-12-27T15:13:44.613068+00:00",
      "summary": "DEMO \u2022 simulated patch bulletin",
      "confidence": "HIGH",
      "decision": "CONFIRMED",
      "reason": "Explicit structured evidence and matching verified CPE",
      "change": "PATCH_AVAILABLE",
      "versions": [],
      "instructions": null
    },
    {
      "id": 2,
      "run_id": 1,
      "mode": "DEMO",
      "kind": "WORKAROUND_AVAILABLE",
      "source": "DEMO fixture",
      "url": "https://demo.invalid/CVE-2024-3586/workaround",
      "published": "2024-01-01",
      "revised": null,
      "detected": "2026-12-27T15:13:44.624986+00:00",
      "summary": "DEMO \u2022 simulated workaround",
      "confidence": "HIGH",
      "decision": "CONFIRMED",
      "reason": "Explicit structured evidence and matching verified CPE",
      "change": "WORKAROUND_AVAILABLE",
      "versions": [],
      "instructions": "DEMO only. Disable the fictional example feature in the sandbox."
    },
    {
      "id": 3,
      "run_id": 1,
      "mode": "DEMO",
      "kind": "FIX_RELEASED",
      "source": "DEMO fixture",
      "url": "https://demo.invalid/CVE-2024-3586/fix",
      "published": "2024-01-01",
      "revised": null,
      "detected": "2026-12-27T15:13:44.626986+00:00",
      "summary": "DEMO \u2022 fictional release",
      "confidence": "HIGH",
      "decision": "CONFIRMED",
      "reason": "Explicit structured evidence and matching verified CPE",
      "change": "FIX_RELEASED",
      "versions": [
        "demo-1.0"
      ],
      "instructions": null
    },
    {
      "id": 4,
      "run_id": 1,
      "mode": "DEMO",
      "kind": "ADVISORY_UPDATED",
      "source": "DEMO fixture",
      "url": "https://demo.invalid/CVE-2024-3586/notice",
      "published": "2024-01-01",
      "revised": null,
      "detected": "2026-12-27T15:13:44.629990+00:00",
      "summary": "DEMO \u2022 unverified update for researcher review",
      "confidence": "MEDIUM",
      "decision": "NEEDS_REVIEW",
      "reason": "No explicit statement from a vetted authority",
      "change": "ADVISORY_UPDATED",
      "versions": [],
      "instructions": null
    },
    {
      "id": 5,
      "run_id": 2,
      "mode": "DEMO",
      "kind": "FIX_RELEASED",
      "source": "DEMO fixture",
      "url": "https://demo.invalid/CVE-2024-3586/fix",
      "published": "2024-01-01",
      "revised": "2024-02-01",
      "detected": "2026-12-27T15:13:44.758599+00:00",
      "summary": "DEMO \u2022 revised fictional release",
      "confidence": "HIGH",
      "decision": "CONFIRMED",
      "reason": "Explicit structured evidence and matching verified CPE",
      "change": "FIXED_VERSION_CHANGED",
      "versions": [
        "demo-1.1"
      ],
      "instructions": null
    },
    {
      "id": 6,
      "run_id": 2,
      "mode": "DEMO",
      "kind": "PATCH_WITHDRAWN",
      "source": "DEMO fixture",
      "url": "https://demo.invalid/CVE-2024-3586/patch",
      "published": "2024-01-01",
      "revised": "2024-02-01",
      "detected": "2026-12-27T15:13:44.764604+00:00",
      "summary": "DEMO \u2022 suspected withdrawal",
      "confidence": "MEDIUM",
      "decision": "NEEDS_REVIEW",
      "reason": "Withdrawal requires sign-off",
      "change": "PATCH_WITHDRAWN",
      "versions": [],
      "instructions": null
    }
  ],
  "decisions": [
    {
      "id": 1,
      "evidence_id": 4,
      "status": "APPROVED",
      "opened": "2026-12-27T15:13:44.646786+00:00",
      "closed": "2026-12-27T15:13:44.690334+00:00",
      "revision": 3,
      "reviewer": "Demo reviewer",
      "rationale": "Checked the fictional bulletin against the demo case. Append a note only. No remediation flag changes."
    },
    {
      "id": 2,
      "evidence_id": 6,
      "status": "APPROVED",
      "opened": "2026-12-27T15:13:44.770607+00:00",
      "closed": "2026-12-27T15:13:44.802128+00:00",
      "revision": 5,
      "reviewer": "Demo reviewer",
      "rationale": "The demo bulletin withdraws the patch. Clear patch availability and retain the separate fix and workaround."
    }
  ],
  "updates": [
    {
      "id": 1,
      "evidence_id": 1,
      "created": "2026-12-27T15:13:44.638662+00:00",
      "actor": "auto",
      "before": {
        "Patch Fix Researcher Notes": []
      },
      "after": {
        "Is Patch Available": true,
        "Patch Bulletin Advisory": [
          "https://demo.invalid/CVE-2024-3586/patch"
        ],
        "Patch Fix Researcher Notes": [
          "DEMO \u2022 simulated patch bulletin"
        ]
      }
    },
    {
      "id": 2,
      "evidence_id": 2,
      "created": "2026-12-27T15:13:44.641794+00:00",
      "actor": "auto",
      "before": {
        "Is Patch Available": true,
        "Patch Bulletin Advisory": [
          "https://demo.invalid/CVE-2024-3586/patch"
        ],
        "Patch Fix Researcher Notes": [
          "DEMO \u2022 simulated patch bulletin"
        ]
      },
      "after": {
        "Is Patch Available": true,
        "Patch Bulletin Advisory": [
          "https://demo.invalid/CVE-2024-3586/patch"
        ],
        "Is Work Around Available": true,
        "Work Around URLs": [
          "https://demo.invalid/CVE-2024-3586/workaround"
        ],
        "Work Around Information": [
          "DEMO only. Disable the fictional example feature in the sandbox."
        ],
        "Patch Fix Researcher Notes": [
          "DEMO \u2022 simulated patch bulletin",
          "DEMO \u2022 simulated workaround"
        ]
      }
    },
    {
      "id": 3,
      "evidence_id": 3,
      "created": "2026-12-27T15:13:44.644794+00:00",
      "actor": "auto",
      "before": {
        "Is Patch Available": true,
        "Patch Bulletin Advisory": [
          "https://demo.invalid/CVE-2024-3586/patch"
        ],
        "Is Work Around Available": true,
        "Work Around URLs": [
          "https://demo.invalid/CVE-2024-3586/workaround"
        ],
        "Work Around Information": [
          "DEMO only. Disable the fictional example feature in the sandbox."
        ],
        "Patch Fix Researcher Notes": [
          "DEMO \u2022 simulated patch bulletin",
          "DEMO \u2022 simulated workaround"
        ]
      },
      "after": {
        "Is Patch Available": true,
        "Patch Bulletin Advisory": [
          "https://demo.invalid/CVE-2024-3586/patch"
        ],
        "Is Work Around Available": true,
        "Work Around URLs": [
          "https://demo.invalid/CVE-2024-3586/workaround"
        ],
        "Work Around Information": [
          "DEMO only. Disable the fictional example feature in the sandbox."
        ],
        "Is Fix Released": true,
        "Fixed Versions": [
          "demo-1.0"
        ],
        "Patch Fix Researcher Notes": [
          "DEMO \u2022 simulated patch bulletin",
          "DEMO \u2022 simulated workaround",
          "DEMO \u2022 fictional release"
        ]
      }
    },
    {
      "id": 4,
      "evidence_id": 4,
      "created": "2026-12-27T15:13:44.698335+00:00",
      "actor": "Demo reviewer",
      "before": {
        "Is Patch Available": true,
        "Patch Bulletin Advisory": [
          "https://demo.invalid/CVE-2024-3586/patch"
        ],
        "Is Work Around Available": true,
        "Work Around URLs": [
          "https://demo.invalid/CVE-2024-3586/workaround"
        ],
        "Work Around Information": [
          "DEMO only. Disable the fictional example feature in the sandbox."
        ],
        "Is Fix Released": true,
        "Fixed Versions": [
          "demo-1.0"
        ],
        "Patch Fix Researcher Notes": [
          "DEMO \u2022 simulated patch bulletin",
          "DEMO \u2022 simulated workaround",
          "DEMO \u2022 fictional release"
        ]
      },
      "after": {
        "Is Patch Available": true,
        "Patch Bulletin Advisory": [
          "https://demo.invalid/CVE-2024-3586/patch"
        ],
        "Is Work Around Available": true,
        "Work Around URLs": [
          "https://demo.invalid/CVE-2024-3586/workaround"
        ],
        "Work Around Information": [
          "DEMO only. Disable the fictional example feature in the sandbox."
        ],
        "Is Fix Released": true,
        "Fixed Versions": [
          "demo-1.0"
        ],
        "Patch Fix Researcher Notes": [
          "DEMO \u2022 simulated patch bulletin",
          "DEMO \u2022 simulated workaround",
          "DEMO \u2022 fictional release",
          "DEMO \u2022 unverified update for researcher review"
        ]
      }
    },
    {
      "id": 5,
      "evidence_id": 5,
      "created": "2026-12-27T15:13:44.768607+00:00",
      "actor": "auto",
      "before": {
        "Is Patch Available": true,
        "Patch Bulletin Advisory": [
          "https://demo.invalid/CVE-2024-3586/patch"
        ],
        "Is Work Around Available": true,
        "Work Around URLs": [
          "https://demo.invalid/CVE-2024-3586/workaround"
        ],
        "Work Around Information": [
          "DEMO only. Disable the fictional example feature in the sandbox."
        ],
        "Is Fix Released": true,
        "Fixed Versions": [
          "demo-1.0"
        ],
        "Patch Fix Researcher Notes": [
          "DEMO \u2022 simulated patch bulletin",
          "DEMO \u2022 simulated workaround",
          "DEMO \u2022 fictional release",
          "DEMO \u2022 unverified update for researcher review"
        ]
      },
      "after": {
        "Is Patch Available": true,
        "Patch Bulletin Advisory": [
          "https://demo.invalid/CVE-2024-3586/patch"
        ],
        "Is Work Around Available": true,
        "Work Around URLs": [
          "https://demo.invalid/CVE-2024-3586/workaround"
        ],
        "Work Around Information": [
          "DEMO only. Disable the fictional example feature in the sandbox."
        ],
        "Is Fix Released": true,
        "Fixed Versions": [
          "demo-1.1"
        ],
        "Patch Fix Researcher Notes": [
          "DEMO \u2022 simulated patch bulletin",
          "DEMO \u2022 simulated workaround",
          "DEMO \u2022 fictional release",
          "DEMO \u2022 unverified update for researcher review",
          "DEMO \u2022 revised fictional release"
        ]
      }
    },
    {
      "id": 6,
      "evidence_id": 6,
      "created": "2026-12-27T15:13:44.808017+00:00",
      "actor": "Demo reviewer",
      "before": {
        "Is Patch Available": true,
        "Patch Bulletin Advisory": [
          "https://demo.invalid/CVE-2024-3586/patch"
        ],
        "Is Work Around Available": true,
        "Work Around URLs": [
          "https://demo.invalid/CVE-2024-3586/workaround"
        ],
        "Work Around Information": [
          "DEMO only. Disable the fictional example feature in the sandbox."
        ],
        "Is Fix Released": true,
        "Fixed Versions": [
          "demo-1.1"
        ],
        "Patch Fix Researcher Notes": [
          "DEMO \u2022 simulated patch bulletin",
          "DEMO \u2022 simulated workaround",
          "DEMO \u2022 fictional release",
          "DEMO \u2022 unverified update for researcher review",
          "DEMO \u2022 revised fictional release"
        ]
      },
      "after": {
        "Is Patch Available": false,
        "Patch Bulletin Advisory": [
          "https://demo.invalid/CVE-2024-3586/patch"
        ],
        "Is Work Around Available": true,
        "Work Around URLs": [
          "https://demo.invalid/CVE-2024-3586/workaround"
        ],
        "Work Around Information": [
          "DEMO only. Disable the fictional example feature in the sandbox."
        ],
        "Is Fix Released": true,
        "Fixed Versions": [
          "demo-1.1"
        ],
        "Patch Fix Researcher Notes": [
          "DEMO \u2022 simulated patch bulletin",
          "DEMO \u2022 simulated workaround",
          "DEMO \u2022 fictional release",
          "DEMO \u2022 unverified update for researcher review",
          "DEMO \u2022 revised fictional release",
          "DEMO \u2022 suspected withdrawal"
        ]
      }
    }
  ],
  "runs": [
    {
      "id": 1,
      "mode": "DEMO",
      "started": "2026-12-27T15:13:44.392663+00:00",
      "finished": "2026-12-27T15:13:44.656208+00:00",
      "status": "COMPLETE",
      "scanned": 1,
      "findings": 4
    },
    {
      "id": 2,
      "mode": "DEMO",
      "started": "2026-12-27T15:13:44.712706+00:00",
      "finished": "2026-12-27T15:13:44.778033+00:00",
      "status": "COMPLETE",
      "scanned": 1,
      "findings": 2
    },
    {
      "id": 3,
      "mode": "DEMO",
      "started": "2026-12-27T15:13:44.823143+00:00",
      "finished": "2026-12-27T15:13:44.880567+00:00",
      "status": "COMPLETE",
      "scanned": 1,
      "findings": 0
    }
  ]
};
