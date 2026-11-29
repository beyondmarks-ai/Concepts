# Four parallel company workers

Started 2026-11-29T11:00:54.8335478Z at revision 6b34730 in D:\Concepts. There were 58 existing changed or untracked paths. Starting a scale-only deployment of the live package, keeping existing lessons and identity.

Observed: initial ARM patch was rejected because the CLI returned a read-only imageType field. Resubmitted with writable container fields from the live template. Azure accepted revision --0000004, preserving the existing package and assigning each container its own lane. Set the normal deployment default to four in automation/deploy.ps1 and updated automation/README.md.

Verified live with Azure CLI: --0000004 became the ready revision; Healthy and RunningAtMaxScale. All four containers were Ready, with zero restarts and distinct LESSON_LANE values 0, 1, 2 and 3 of 4. Each requests 1 vCPU and 2 GiB. Four-worker publication throughput was not measured.
