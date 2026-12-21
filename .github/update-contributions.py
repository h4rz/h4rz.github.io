import json
import subprocess
from pathlib import Path

# Practice repositories and older projects without updates since 2021.
excluded = {
    "firstcontributions/first-contributions",
    "rahulsain/hackerrank_30daysofcode",
    "manojvarmarudraraju/splitfriendsui",
    "pgreze/android-reactions",
}

query = """
query($endCursor: String) {
  user(login: "h4rz") {
    pullRequests(first: 100, states: MERGED, after: $endCursor) {
      pageInfo { hasNextPage endCursor }
      nodes {
        number title mergedAt
        repository {
          nameWithOwner isFork isArchived visibility
          owner { login avatarUrl(size: 80) }
        }
      }
    }
  }
}
"""
pages = json.loads(subprocess.check_output([
    "gh", "api", "graphql", "--paginate", "--slurp", "-f", "query=" + query
]))
groups = {}
for page in pages:
    for pr in page["data"]["user"]["pullRequests"]["nodes"]:
        repo = pr.pop("repository")
        if not repo or repo["visibility"] != "PUBLIC" or repo["isFork"]:
            continue
        if repo["owner"]["login"].lower() == "h4rz":
            continue
        name = repo["nameWithOwner"]
        if repo["isArchived"] or name.lower() in excluded:
            continue
        group = groups.setdefault(name, {
            "name": name, "avatar": repo["owner"]["avatarUrl"], "pulls": []
        })
        group["pulls"].append(pr)

for group in groups.values():
    group["pulls"].sort(key=lambda pr: pr["mergedAt"], reverse=True)
    group["count"] = len(group["pulls"])
    group["pulls"] = group["pulls"][:3]
repos = sorted(groups.values(), key=lambda repo: repo["pulls"][0]["mergedAt"], reverse=True)
Path("redesign/contributions.json").write_text(json.dumps(repos, indent=2) + "\n")
